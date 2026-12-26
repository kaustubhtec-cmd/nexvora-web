import crypto from "node:crypto";
import {
  createInquiry as createSqliteInquiry,
  deleteInquiry as deleteSqliteInquiry,
  listClientNotificationsByEmail as listSqliteNotifications,
  listInquiries as listSqliteInquiries,
  replyToInquiry as replySqliteInquiry,
  updateInquiryStatus as updateSqliteStatus,
} from "./db";
import type { Inquiry } from "./types";

const REDIS_KEY = "nexvora:inquiries:v1";

function getRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    "";
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    "";
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

export function isCloudInquiryStoreConfigured(): boolean {
  return getRedisConfig() !== null;
}

async function readCloudInquiries(): Promise<Inquiry[] | null> {
  const cfg = getRedisConfig();
  if (!cfg) return null;
  try {
    const res = await fetch(cfg.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["GET", REDIS_KEY]),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: string | null };
    if (!data.result) return [];
    const parsed = JSON.parse(data.result);
    return Array.isArray(parsed) ? (parsed as Inquiry[]) : [];
  } catch (err) {
    console.error("Cloud inquiry read error:", err);
    return null;
  }
}

async function writeCloudInquiries(list: Inquiry[]): Promise<boolean> {
  const cfg = getRedisConfig();
  if (!cfg) return false;
  try {
    const res = await fetch(cfg.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["SET", REDIS_KEY, JSON.stringify(list)]),
      cache: "no-store",
    });
    return res.ok;
  } catch (err) {
    console.error("Cloud inquiry write error:", err);
    return false;
  }
}

export async function listAllInquiries(): Promise<Inquiry[]> {
  const cloud = await readCloudInquiries();
  if (cloud !== null) {
    return cloud.sort((a, b) =>
      String(b.created_at).localeCompare(String(a.created_at))
    );
  }
  return listSqliteInquiries();
}

export async function addInquiry(
  input: Omit<Inquiry, "id" | "status" | "created_at" | "admin_reply" | "replied_at">
): Promise<Inquiry> {
  const cloud = await readCloudInquiries();
  if (cloud !== null) {
    const inquiry: Inquiry = {
      id: crypto.randomUUID(),
      ...input,
      status: "new",
      admin_reply: null,
      replied_at: null,
      created_at: new Date().toISOString(),
    };
    const next = [inquiry, ...cloud].slice(0, 500);
    await writeCloudInquiries(next);
    // Also mirror locally in SQLite for warm-instance consistency
    try {
      createSqliteInquiry(input);
    } catch {}
    return inquiry;
  }
  return createSqliteInquiry(input);
}

export async function updateInquiryStatusById(
  id: string,
  status: Inquiry["status"]
): Promise<boolean> {
  const cloud = await readCloudInquiries();
  if (cloud !== null) {
    const idx = cloud.findIndex((i) => i.id === id);
    if (idx === -1) return false;
    cloud[idx] = { ...cloud[idx], status };
    await writeCloudInquiries(cloud);
    try {
      updateSqliteStatus(id, status);
    } catch {}
    return true;
  }
  return updateSqliteStatus(id, status);
}

export async function deleteInquiryById(id: string): Promise<boolean> {
  const cloud = await readCloudInquiries();
  if (cloud !== null) {
    const next = cloud.filter((i) => i.id !== id);
    if (next.length === cloud.length) return false;
    await writeCloudInquiries(next);
    try {
      deleteSqliteInquiry(id);
    } catch {}
    return true;
  }
  return deleteSqliteInquiry(id);
}

export async function addAdminReplyToInquiry(
  id: string,
  replyMessage: string
): Promise<Inquiry | null> {
  const cloud = await readCloudInquiries();
  if (cloud !== null) {
    const idx = cloud.findIndex((i) => i.id === id);
    if (idx === -1) return null;
    const updated: Inquiry = {
      ...cloud[idx],
      admin_reply: replyMessage,
      replied_at: new Date().toISOString(),
      status: "contacted",
    };
    cloud[idx] = updated;
    await writeCloudInquiries(cloud);
    try {
      replySqliteInquiry(id, replyMessage);
    } catch {}
    return updated;
  }
  return replySqliteInquiry(id, replyMessage);
}

export async function getClientNotifications(email: string): Promise<
  {
    id: string;
    website_type: string;
    admin_reply: string;
    replied_at: string;
  }[]
> {
  const normalized = email.trim().toLowerCase();
  const cloud = await readCloudInquiries();
  if (cloud !== null) {
    return cloud
      .filter(
        (i) =>
          i.email.trim().toLowerCase() === normalized &&
          Boolean(i.admin_reply) &&
          Boolean(i.replied_at)
      )
      .sort((a, b) =>
        String(b.replied_at || "").localeCompare(String(a.replied_at || ""))
      )
      .map((i) => ({
        id: i.id,
        website_type: i.website_type,
        admin_reply: String(i.admin_reply),
        replied_at: String(i.replied_at),
      }));
  }
  return listSqliteNotifications(email);
}
