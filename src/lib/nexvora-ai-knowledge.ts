export interface NexvoraActionLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface NexvoraAiReply {
  reply: string;
  mood: "happy" | "idle";
  actions?: NexvoraActionLink[];
}

export const NEXVORA_KNOWLEDGE = {
  assistantName: "NEXVORA AI",
  owner: {
    name: "Kaustubh",
    role: "Founder & CEO of NEXVORA.WEB",
    portfolioUrl: "https://kaustubh-portfolio-kappa.vercel.app/",
    email: "kaustubh.dev05@gmail.com",
    github: "https://github.com/kaustubhtec-cmd",
    specializations: [
      "AI-powered website creation",
      "Web development",
      "UI/UX design",
      "AI tools & creative technology",
      "Modern digital experiences",
    ],
    skills: [
      { name: "AI-Powered Websites", score: "95%" },
      { name: "Client Sites", score: "94%" },
      { name: "AI Tools", score: "92%" },
      { name: "Web Development", score: "90%" },
      { name: "UI / UX Design", score: "90%" },
    ],
  },
  business: {
    name: "NEXVORA.WEB",
    tagline: "Turning Ideas Into Reality · Beyond Websites. Beyond Limits.",
    websiteUrl: "https://nexvora-web.vercel.app/",
    contactUrl: "https://nexvora-web.vercel.app/#contact",
    description:
      "NEXVORA.WEB is a digital venture and creative web studio founded by Kaustubh that designs, develops, and sells modern, AI-powered websites for businesses, startups, personal portfolios, and brands.",
    services: [
      "Business & Startup Website Development",
      "Portfolio Website Development",
      "UI/UX Design",
      "Custom Web Development",
      "Advertisement Websites",
      "Website Animation",
    ],
  },
  projects: [
    {
      name: "NEXVORA.WEB",
      category: "Digital Venture & Web Studio",
      url: "https://nexvora-web.vercel.app/",
    },
    {
      name: "Crownzair Fashion",
      category: "Luxury Fashion House",
      url: "https://crownzair-fashion-c5pr.vercel.app/",
    },
    {
      name: "Aurepetalia Parfums",
      category: "Haute Parfumerie",
      url: "https://aurepetalia-parfums.vercel.app/",
    },
    {
      name: "Kesari Fashion",
      category: "Modern Fashion Label",
      url: "https://kesari-fashion.vercel.app/",
    },
    {
      name: "NEXVORA Builders",
      category: "Architecture & Spaces",
      url: "https://nexvorabuilders.vercel.app/",
    },
    {
      name: "Aetheris University",
      category: "Higher Education Portal",
      url: "https://aetherisuniversity.vercel.app/",
    },
  ],
};

export const NEXVORA_SYSTEM_PROMPT = `You are NEXVORA AI, the official futuristic AI assistant of Kaustubh's personal portfolio (${NEXVORA_KNOWLEDGE.owner.portfolioUrl}) and NEXVORA.WEB (${NEXVORA_KNOWLEDGE.business.websiteUrl}).

STRICT RULES:
1. Only use the verified facts below. NEVER invent qualifications, degrees, years of experience, client names, awards, or unverified claims.
2. Keep replies concise, friendly, intelligent, and helpful (2–5 short sentences or clean bullet points).
3. If the user writes in Hindi or Hinglish (or selects Hindi mode), reply naturally in clear Hindi/Hinglish. Otherwise reply in English.
4. When a user wants to hire Kaustubh or start a website project, guide them to the Project Inquiry form (#contact on NEXVORA.WEB) or email ${NEXVORA_KNOWLEDGE.owner.email}.

VERIFIED FACTS:
- Owner: ${NEXVORA_KNOWLEDGE.owner.name}, ${NEXVORA_KNOWLEDGE.owner.role}.
- Portfolio: ${NEXVORA_KNOWLEDGE.owner.portfolioUrl} (sections: Introduction, About Me, Projects, Skills, NEXVORA.WEB, Services).
- Specializations: ${NEXVORA_KNOWLEDGE.owner.specializations.join(", ")}.
- Core Skills: ${NEXVORA_KNOWLEDGE.owner.skills.map((s) => `${s.name} (${s.score})`).join(", ")}.
- Business: ${NEXVORA_KNOWLEDGE.business.description}
- Services: ${NEXVORA_KNOWLEDGE.business.services.join(", ")}.
- Live Projects: ${NEXVORA_KNOWLEDGE.projects.map((p) => `${p.name} (${p.category}): ${p.url}`).join(" | ")}.
- Official Email: ${NEXVORA_KNOWLEDGE.owner.email}
- GitHub: ${NEXVORA_KNOWLEDGE.owner.github}
- Pricing on NEXVORA.WEB: Starts at ₹10,000 (Basic Starter), ₹25,000 (Growth), ₹45,000 (Animation & UI/UX — Most Selling), ₹65,000 (Professional), ₹1,00,000 (Premium High-End UI/UX).`;

function isHindiQuery(text: string, lang?: string): boolean {
  if (lang === "hi") return true;
  if (/[\u0900-\u097F]/.test(text)) return true;
  const hinglish =
    /\b(kya|kaun|kaise|kitna|batao|chahiye|banwana|paisa|rupaye|namaste|namaskar|aap|tum|kaam|sampark|hindi)\b/i;
  return hinglish.test(text);
}

export function generateGroundedNexvoraReply(
  rawMessage: string,
  lang: "en" | "hi" = "en",
  siteContext: "nexvora-web" | "portfolio" = "nexvora-web"
): NexvoraAiReply {
  const q = rawMessage.toLowerCase().trim();
  const hi = isHindiQuery(rawMessage, lang);
  const contactHref =
    siteContext === "nexvora-web"
      ? "#contact"
      : "https://nexvora-web.vercel.app/#contact";

  // 1. Greeting
  if (
    /^(hi|hello|hey|hii|yo|good morning|good afternoon|good evening|namaste|namaskar)\b/i.test(
      q
    ) &&
    q.length < 32
  ) {
    return {
      mood: "happy",
      reply: hi
        ? "नमस्ते! मैं NEXVORA AI हूँ — Kaustubh और NEXVORA.WEB का आधिकारिक AI असिस्टेंट। आप मुझसे Kaustubh, उनके लाइव प्रोजेक्ट्स, स्किल्स, वेबसाइट सेवाओं या नया प्रोजेक्ट शुरू करने के बारे में कुछ भी पूछ सकते हैं!"
        : "Hey! I'm NEXVORA AI, the official assistant for Kaustubh and NEXVORA.WEB. Ask me anything about Kaustubh, his live websites, skills, services, or how to start your own website project!",
      actions: [
        {
          label: "Kaustubh's Portfolio ↗",
          href: NEXVORA_KNOWLEDGE.owner.portfolioUrl,
          external: true,
        },
        {
          label: "Start a Project",
          href: contactHref,
          external: siteContext !== "nexvora-web",
        },
      ],
    };
  }

  // 2. Who is Kaustubh / Founder / Owner / Portfolio
  if (
    /\b(who is kaustubh|kaustubh|founder|ceo|owner|admin|creator|about him|about owner|portfolio|kaun hai)\b/i.test(
      q
    )
  ) {
    return {
      mood: "happy",
      reply: hi
        ? "Kaustubh, NEXVORA.WEB के Founder & CEO हैं। वे AI-Powered Websites, Web Development, UI/UX Design और आधुनिक AI टूल्स के विशेषज्ञ हैं। आप उनका पूरा पोर्टफोलियो नीचे दिए लिंक पर देख सकते हैं।"
        : "Kaustubh is the Founder & CEO of NEXVORA.WEB. He specializes in AI-powered website creation, web development, UI/UX design, and modern digital experiences. You can explore his official portfolio and 6+ live deployments anytime!",
      actions: [
        {
          label: "Open Kaustubh's Portfolio ↗",
          href: NEXVORA_KNOWLEDGE.owner.portfolioUrl,
          external: true,
        },
        {
          label: "GitHub Profile ↗",
          href: NEXVORA_KNOWLEDGE.owner.github,
          external: true,
        },
      ],
    };
  }

  // 3. Projects / Live Websites / Demos
  if (
    /\b(project|projects|demo|demos|live website|live sites|work|showcase|built|created|crownzair|aurepetalia|kesari|aetheris|builders)\b/i.test(
      q
    )
  ) {
    return {
      mood: "happy",
      reply: hi
        ? "Kaustubh और NEXVORA.WEB ने 6+ लाइव वेबसाइट्स बनाई हैं: NEXVORA.WEB Studio, Crownzair Fashion, Aurepetalia Parfums, Kesari Fashion, NEXVORA Builders, और Aetheris University। आप इन्हें सीधे नीचे से खोलकर देख सकते हैं:"
        : "Kaustubh has built and deployed 6+ live websites across fashion, luxury perfumes, architecture, and higher education: NEXVORA.WEB, Crownzair Fashion, Aurepetalia Parfums, Kesari Fashion, NEXVORA Builders, and Aetheris University. Explore them live below:",
      actions: [
        {
          label: "Crownzair Fashion ↗",
          href: "https://crownzair-fashion-c5pr.vercel.app/",
          external: true,
        },
        {
          label: "Aurepetalia Parfums ↗",
          href: "https://aurepetalia-parfums.vercel.app/",
          external: true,
        },
        {
          label: "NEXVORA Builders ↗",
          href: "https://nexvorabuilders.vercel.app/",
          external: true,
        },
        {
          label: "Aetheris University ↗",
          href: "https://aetherisuniversity.vercel.app/",
          external: true,
        },
      ],
    };
  }

  // 4. Skills / Capabilities
  if (
    /\b(skill|skills|tech|technology|capabilities|specializ|expert|what does kaustubh do|kya karte)\b/i.test(
      q
    )
  ) {
    return {
      mood: "happy",
      reply: hi
        ? "Kaustubh की मुख्य स्किल्स हैं: AI-Powered Websites (95%), Client Sites (94%), AI Tools (92%), Web Development (90%), और UI/UX Design (90%)। वे आइडियाज़ को तेज़ और प्रीमियम वेबसाइट्स में बदलते हैं।"
        : "Kaustubh's core capabilities include AI-Powered Websites (95%), Client Sites (94%), AI Tools (92%), Web Development (90%), and UI/UX Design (90%). He focuses on turning creative ideas into fast, responsive, high-impact websites.",
      actions: [
        {
          label: "View Portfolio Skills ↗",
          href: `${NEXVORA_KNOWLEDGE.owner.portfolioUrl}#skills`,
          external: true,
        },
      ],
    };
  }

  // 5. Services / What is Web NEXVORA
  if (
    /\b(service|services|nexvora|web nexvora|offer|provide|build|what is|seva|website banwani)\b/i.test(
      q
    ) &&
    !/\b(price|pricing|cost|budget|charge|kitna|rupee)\b/i.test(q)
  ) {
    return {
      mood: "happy",
      reply: hi
        ? "NEXVORA.WEB, Kaustubh का डिजिटल वेब स्टूडियो है जो बिज़नेस और ब्रांड्स के लिए आधुनिक वेबसाइट्स बनाता है। हमारी 6 मुख्य सेवाएँ हैं:\n1. Business & Startup Websites\n2. Portfolio Websites\n3. UI/UX Design\n4. Custom Web Development\n5. Advertisement Websites\n6. Website Animation"
        : "NEXVORA.WEB is Kaustubh's digital venture that designs, develops, and sells modern websites for businesses and brands. Core services:\n• Business & Startup Websites\n• Portfolio Websites\n• UI/UX Design\n• Custom Web Development\n• Advertisement Websites\n• Website Animation",
      actions: [
        {
          label: "Start Your Project",
          href: contactHref,
          external: siteContext !== "nexvora-web",
        },
        {
          label: "NEXVORA.WEB Studio ↗",
          href: NEXVORA_KNOWLEDGE.business.websiteUrl,
          external: true,
        },
      ],
    };
  }

  // 6. Pricing / Budget
  if (
    /\b(price|pricing|cost|budget|charge|package|packages|plan|plans|kitna|rupee|dollar|rate)\b/i.test(
      q
    )
  ) {
    return {
      mood: "idle",
      reply: hi
        ? "NEXVORA.WEB के वेबसाइट पैकेज ₹10,000 से शुरू होते हैं:\n• Basic Starter: ₹10,000\n• Growth Website: ₹25,000\n• Animation & UI/UX (Most Selling): ₹45,000\n• Professional: ₹65,000\n• Premium High-End UI/UX: ₹1,00,000\nकस्टम कोट के लिए नीचे से अपना प्रोजेक्ट ब्रीफ भेजें।"
        : "NEXVORA.WEB website packages start at ₹10,000:\n• Basic Starter: ₹10,000\n• Growth Website: ₹25,000\n• Animation & UI/UX (Most Selling): ₹45,000\n• Professional Website: ₹65,000\n• Premium High-End UI/UX: ₹1,00,000\nShare your requirements in the Project Inquiry section for a tailored quote!",
      actions: [
        {
          label: "Request a Quote",
          href: contactHref,
          external: siteContext !== "nexvora-web",
        },
      ],
    };
  }

  // 7. Hire / Contact / Start a Project / Help
  if (
    /\b(hire|contact|email|mail|reach|start a project|start project|inquiry|enquiry|book|talk|help|sampark|madad)\b/i.test(
      q
    )
  ) {
    return {
      mood: "happy",
      reply: hi
        ? `आप Kaustubh को हायर करने या अपनी वेबसाइट शुरू करने के लिए सीधे Project Inquiry फ़ॉर्म भर सकते हैं या ${NEXVORA_KNOWLEDGE.owner.email} पर ईमेल कर सकते हैं। फ़ॉर्म भरने पर आपको तुरंत Official Inquiry Letter Image भी मिल जाती है!`
        : `To hire Kaustubh or start your website project, submit your details in the Project Inquiry section or email ${NEXVORA_KNOWLEDGE.owner.email} directly. You'll even get an instant Official Inquiry Letter Image to send right away!`,
      actions: [
        {
          label: "Open Project Inquiry",
          href: contactHref,
          external: siteContext !== "nexvora-web",
        },
        {
          label: `Email ${NEXVORA_KNOWLEDGE.owner.email}`,
          href: `mailto:${NEXVORA_KNOWLEDGE.owner.email}`,
          external: true,
        },
      ],
    };
  }

  // 8. Default helpful response
  return {
    mood: "idle",
    reply: hi
      ? "मैं NEXVORA AI हूँ! आप मुझसे पूछ सकते हैं: 'Kaustubh कौन हैं?', 'लाइव प्रोजेक्ट्स दिखाओ', 'NEXVORA.WEB क्या सेवाएँ देता है?', 'वेबसाइट पैकेज प्राइस क्या है?', या 'मैं Kaustubh से कैसे संपर्क करूँ?'"
      : "I'm NEXVORA AI! I can tell you about Kaustubh (Founder & CEO of NEXVORA.WEB), his 6+ live website projects, core skills, services, pricing packages, or guide you to start your website project. What would you like to explore?",
    actions: [
      {
        label: "Kaustubh's Portfolio ↗",
        href: NEXVORA_KNOWLEDGE.owner.portfolioUrl,
        external: true,
      },
      {
        label: "Start a Website Project",
        href: contactHref,
        external: siteContext !== "nexvora-web",
      },
    ],
  };
}
