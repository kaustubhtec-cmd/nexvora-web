export interface NexvoraActionLink {
  label: string;
  href: string;
  external?: boolean;
}

export type NexvoraLang = "en" | "hi" | "hinglish";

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

export const NEXVORA_SYSTEM_PROMPT = `You are NEXVORA AI, the official futuristic female AI assistant of Kaustubh's personal portfolio (${NEXVORA_KNOWLEDGE.owner.portfolioUrl}) and NEXVORA.WEB (${NEXVORA_KNOWLEDGE.business.websiteUrl}).

STRICT RULES:
1. Only use the verified facts below. NEVER invent qualifications, degrees, years of experience, client names, awards, or unverified claims.
2. Keep replies warm, clear, natural, and concise (2–4 short sentences) so they sound realistic when spoken aloud.
3. Match the requested language strictly:
   - English: Clear, natural, friendly English.
   - Hindi: Pure, clear, easy-to-understand Hindi in Devanagari script.
   - Hinglish: Natural Indian conversational Hinglish (clear mix of Hindi and English written in Roman script, e.g. "Kaustubh NEXVORA Web ke Founder aur CEO hain...").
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

function resolveLang(text: string, selectedLang: NexvoraLang): NexvoraLang {
  if (/[\u0900-\u097F]/.test(text)) return "hi";
  const hinglishRe =
    /\b(kya|kaun|kaise|kitna|batao|chahiye|banwana|paisa|rupaye|namaste|namaskar|aap|tum|kaam|sampark|hai|hain|mera|meri|apni|karo|bhai)\b/i;
  if (hinglishRe.test(text)) {
    return selectedLang === "hi" ? "hi" : "hinglish";
  }
  return selectedLang;
}

export function generateGroundedNexvoraReply(
  rawMessage: string,
  selectedLang: NexvoraLang = "en",
  siteContext: "nexvora-web" | "portfolio" = "nexvora-web"
): NexvoraAiReply {
  const q = rawMessage.toLowerCase().trim();
  const lang = resolveLang(rawMessage, selectedLang);
  const contactHref =
    siteContext === "nexvora-web"
      ? "#contact"
      : "https://nexvora-web.vercel.app/#contact";

  const pick = (en: string, hi: string, hinglish: string) =>
    lang === "hi" ? hi : lang === "hinglish" ? hinglish : en;

  // 1. Greeting
  if (
    /^(hi|hello|hey|hii|yo|good morning|good afternoon|good evening|namaste|namaskar)\b/i.test(
      q
    ) &&
    q.length < 32
  ) {
    return {
      mood: "happy",
      reply: pick(
        "Hey! I'm NEXVORA AI, the official assistant for Kaustubh and NEXVORA Web. Ask me anything about Kaustubh, his live websites, skills, services, or how to start your own project!",
        "नमस्ते! मैं नेक्सवोरा एआई हूँ — कौस्तुभ और नेक्सवोरा वेब की आधिकारिक एआई असिस्टेंट। आप मुझसे कौस्तुभ, उनके लाइव प्रोजेक्ट्स, स्किल्स, वेबसाइट सेवाओं या नया प्रोजेक्ट शुरू करने के बारे में कुछ भी पूछ सकते हैं!",
        "Hey! Main NEXVORA AI hoon — Kaustubh aur NEXVORA Web ki official AI assistant. Aap mujhse Kaustubh, unke live projects, skills, services, ya apni new website banwane ke baare mein kuch bhi pooch sakte hain!"
      ),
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
      reply: pick(
        "Kaustubh is the Founder and CEO of NEXVORA Web. He specializes in AI-powered website creation, web development, UI/UX design, and modern digital experiences. You can visit his official portfolio below to see all his live work.",
        "कौस्तुभ, नेक्सवोरा वेब के फाउंडर और सीईओ हैं। वे एआई-पावर्ड वेबसाइट, वेब डेवलपमेंट, यूआई-यूएक्स डिज़ाइन और आधुनिक डिजिटल अनुभव बनाने के विशेषज्ञ हैं। आप नीचे दिए लिंक से उनका पूरा पोर्टफोलियो देख सकते हैं।",
        "Kaustubh NEXVORA Web ke Founder aur CEO hain. Wo AI-powered websites, web development, aur modern UI/UX design mein specialize karte hain. Aap niche diye link se unka official portfolio dekh sakte hain!"
      ),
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
      reply: pick(
        "Kaustubh has built and launched 6 live websites: NEXVORA Web Studio, Crownzair Fashion, Aurepetalia Parfums, Kesari Fashion, NEXVORA Builders, and Aetheris University. Tap any button below to explore them live!",
        "कौस्तुभ और नेक्सवोरा वेब ने 6 लाइव वेबसाइट्स बनाई हैं: नेक्सवोरा वेब स्टूडियो, क्राउनज़ेयर फ़ैशन, ऑरेपेटालिया परफ़्यूम्स, केसरी फ़ैशन, नेक्सवोरा बिल्डर्स और एथेरिस यूनिवर्सिटी। आप नीचे क्लिक करके इन्हें लाइव देख सकते हैं।",
        "Kaustubh ne 6 live websites banayi aur deploy ki hain: NEXVORA Web Studio, Crownzair Fashion, Aurepetalia Parfums, Kesari Fashion, NEXVORA Builders, aur Aetheris University. Aap niche buttons par click karke unhe live dekh sakte hain!"
      ),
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
      reply: pick(
        "Kaustubh's core skills are AI-Powered Websites (95%), Client Sites (94%), AI Tools (92%), Web Development (90%), and UI/UX Design (90%). He turns creative ideas into fast, responsive, high-impact websites.",
        "कौस्तुभ की मुख्य स्किल्स हैं: एआई-पावर्ड वेबसाइट्स 95 प्रतिशत, क्लाइंट साइट्स 94 प्रतिशत, एआई टूल्स 92 प्रतिशत, वेब डेवलपमेंट 90 प्रतिशत और यूआई-यूएक्स डिज़ाइन 90 प्रतिशत। वे नए विचारों को तेज़ और प्रीमियम वेबसाइट्स में बदलते हैं।",
        "Kaustubh ki core skills hain: AI-Powered Websites (95%), Client Sites (94%), AI Tools (92%), Web Development (90%), aur UI/UX Design (90%). Wo ideas ko fast aur premium websites mein turn karte hain!"
      ),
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
      reply: pick(
        "NEXVORA Web is Kaustubh's digital studio that builds and sells modern websites for businesses and brands. Our 6 core services are Business & Startup Websites, Portfolio Websites, UI/UX Design, Custom Web Development, Advertisement Websites, and Website Animation.",
        "नेक्सवोरा वेब, कौस्तुभ का डिजिटल वेब स्टूडियो है जो बिज़नेस और ब्रांड्स के लिए आधुनिक वेबसाइट्स बनाता है। हमारी छह प्रमुख सेवाएँ हैं: बिज़नेस और स्टार्टअप वेबसाइट, पोर्टफोलियो वेबसाइट, यूआई-यूएक्स डिज़ाइन, कस्टम वेब डेवलपमेंट, विज्ञापन वेबसाइट और वेबसाइट एनीमेशन।",
        "NEXVORA Web Kaustubh ka digital web studio hai jo businesses aur brands ke liye modern websites banata hai. Hamari 6 main services hain: Business & Startup Websites, Portfolio Websites, UI/UX Design, Custom Web Development, Advertisement Websites, aur Website Animation."
      ),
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
      reply: pick(
        "NEXVORA Web packages start at ₹10,000 for Basic Starter, ₹25,000 for Growth Website, ₹45,000 for Animation & UI/UX (Most Selling), ₹65,000 for Professional, and ₹1,00,000 for Premium High-End UI/UX. Share your project brief below for a custom quote!",
        "नेक्सवोरा वेब के वेबसाइट पैकेज 10,000 रुपये से शुरू होते हैं। बेसिक स्टार्टर 10,000 रुपये, ग्रोथ वेबसाइट 25,000 रुपये, एनीमेशन और यूआई-यूएक्स 45,000 रुपये (सबसे लोकप्रिय), प्रोफेशनल 65,000 रुपये और प्रीमियम पैकेज 1 लाख रुपये का है।",
        "NEXVORA Web ke packages 10,000 rupees se start hote hain: Basic Starter ₹10,000, Growth Website ₹25,000, Animation & UI/UX ₹45,000 (Most Selling), Professional ₹65,000, aur Premium High-End UI/UX ₹1,00,000. Custom quote ke liye niche apna project brief bhejein!"
      ),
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
      reply: pick(
        `To hire Kaustubh or start your website project, fill out the Project Inquiry form below or email ${NEXVORA_KNOWLEDGE.owner.email} directly. You will also receive an instant Official Inquiry Letter Image!`,
        `कौस्तुभ को हायर करने या अपनी वेबसाइट शुरू करने के लिए नीचे प्रोजेक्ट इन्क्वायरी फ़ॉर्म भरें, या सीधे ${NEXVORA_KNOWLEDGE.owner.email} पर ईमेल करें। फ़ॉर्म भरने पर आपको तुरंत आधिकारिक इन्क्वायरी लेटर इमेज भी मिलती है।`,
        `Kaustubh ko hire karne ya apni website start karne ke liye niche Project Inquiry form fill karein, ya directly ${NEXVORA_KNOWLEDGE.owner.email} par email karein. Form submit karte hi aapko instant Official Inquiry Letter Image bhi mil jayegi!`
      ),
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
    reply: pick(
      "I'm NEXVORA AI! You can ask me about Kaustubh, his 6 live website projects, core skills, NEXVORA Web services, pricing packages, or how to start your website project.",
      "मैं नेक्सवोरा एआई हूँ! आप मुझसे पूछ सकते हैं: कौस्तुभ कौन हैं, उनके लाइव प्रोजेक्ट्स कौन से हैं, नेक्सवोरा वेब की सेवाएँ और कीमतें क्या हैं, या संपर्क कैसे करें?",
      "Main NEXVORA AI hoon! Aap mujhse pooch sakte hain: 'Kaustubh kaun hain?', 'Live projects dikhao', 'NEXVORA Web ki services aur pricing kya hai?', ya 'Project kaise start karein?'"
    ),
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
