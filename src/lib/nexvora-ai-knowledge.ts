export interface NexvoraActionLink {
  label: string;
  href: string;
  external?: boolean;
}

export type NexvoraLang = "en" | "hi";

export interface NexvoraProjectPreview {
  name: string;
  category: string;
  url: string;
  image: string;
}

export interface NexvoraAiReply {
  reply: string;
  mood: "happy" | "idle";
  actions?: NexvoraActionLink[];
  previews?: NexvoraProjectPreview[];
}

export interface NexvoraProjectInfo {
  id: string;
  name: string;
  category: string;
  url: string;
  image: string;
  summaryEn: string;
  summaryHi: string;
  keywords: RegExp;
}

export const NEXVORA_PROJECTS: NexvoraProjectInfo[] = [
  {
    id: "nexvora-web",
    name: "NEXVORA.WEB",
    category: "Digital Venture & Web Studio",
    url: "https://nexvora-web.vercel.app/",
    image: "https://kaustubh-portfolio-kappa.vercel.app/assets/nexvora-home.png",
    summaryEn:
      "NEXVORA.WEB is Kaustubh's flagship creative web agency and demo marketplace. It showcases 3D interactive website previews, 6 core web services, pricing starting at ₹10,000, a secure admin dashboard, and an instant inquiry letter center.",
    summaryHi:
      "नेक्सवोरा वेब, कौस्तुभ का मुख्य डिजिटल वेब स्टूडियो और डेमो मार्केटप्लेस है। इसमें 3D वेबसाइट प्रीव्यू, 6 मुख्य सेवाएँ, 10,000 रुपये से शुरू होने वाले पैकेज, सुरक्षित एडमिन डैशबोर्ड और तुरंत इन्क्वायरी लेटर सिस्टम शामिल है।",
    keywords: /\b(nexvora\.?web|nexvora studio|agency website|startup website)\b/i,
  },
  {
    id: "crownzair",
    name: "Crownzair Fashion",
    category: "Luxury Fashion House",
    url: "https://crownzair-fashion-c5pr.vercel.app/",
    image: "https://kaustubh-portfolio-kappa.vercel.app/assets/crownzair-home.png",
    summaryEn:
      "Crownzair Fashion is a luxury clothing and fashion house demo website built by Kaustubh. It features bold editorial typography, high-contrast visual lookbooks, smooth animations, and a modern brand showroom experience.",
    summaryHi:
      "क्राउनज़ेयर फ़ैशन एक लक्ज़री क्लोदिंग और फ़ैशन हाउस डेमो वेबसाइट है जिसे कौस्तुभ ने बनाया है। इसमें शानदार एडिटोरियल डिज़ाइन, स्मूद एनीमेशन और प्रीमियम शोरूम अनुभव है।",
    keywords: /\b(crownzair|crown\s*zair)\b/i,
  },
  {
    id: "aurepetalia",
    name: "Aurepetalia Parfums",
    category: "Haute Parfumerie",
    url: "https://aurepetalia-parfums.vercel.app/",
    image: "https://kaustubh-portfolio-kappa.vercel.app/assets/aurepetalia-home.png",
    summaryEn:
      "Aurepetalia Parfums is a luxury perfume and haute parfumerie demo website. It blends refined luxury aesthetics, atmospheric storytelling, and elegant product presentation crafted for high-end fragrance brands.",
    summaryHi:
      "ऑरेपेटालिया परफ़्यूम्स एक लक्ज़री परफ़्यूम ब्रांड की डेमो वेबसाइट है। इसमें प्रीमियम विज़ुअल स्टोरीटेलिंग और खूबसूरत प्रोडक्ट प्रेज़ेंटेशन दिया गया है।",
    keywords: /\b(aurepetalia|parfum|perfume)\b/i,
  },
  {
    id: "kesari",
    name: "Kesari Fashion",
    category: "Modern Fashion Label",
    url: "https://kesari-fashion.vercel.app/",
    image: "https://kaustubh-portfolio-kappa.vercel.app/assets/kesari-home.png",
    summaryEn:
      "Kesari Fashion is a modern fashion label and apparel demo website designed for curated clothing collections, combining rich visual styling, smooth browsing, and a responsive boutique experience.",
    summaryHi:
      "केसरी फ़ैशन एक आधुनिक फ़ैशन लेबल और बुटीक डेमो वेबसाइट है, जिसे बेहतरीन क्लोदिंग कलेक्शन और रिस्पॉन्सिव शॉपिंग अनुभव के लिए डिज़ाइन किया गया है।",
    keywords: /\b(kesari)\b/i,
  },
  {
    id: "builders",
    name: "NEXVORA Builders",
    category: "Architecture & Construction",
    url: "https://nexvorabuilders.vercel.app/",
    image: "https://kaustubh-portfolio-kappa.vercel.app/assets/builders-home.png",
    summaryEn:
      "NEXVORA Builders is a modern real estate, architecture, and construction company demo website showcasing residential societies, offices, schools, and large-scale infrastructure projects with bold architectural imagery.",
    summaryHi:
      "नेक्सवोरा बिल्डर्स एक आधुनिक कंस्ट्रक्शन और रियल एस्टेट कंपनी की डेमो वेबसाइट है, जिसमें रेजिडेंशियल सोसाइटी, ऑफ़िस, स्कूल और आधुनिक इमारतों का शानदार प्रदर्शन है।",
    keywords: /\b(builder|builders|construction|real estate|infra|architecture)\b/i,
  },
  {
    id: "aetheris",
    name: "Aetheris University",
    category: "Higher Education Portal",
    url: "https://aetherisuniversity.vercel.app/",
    image: "https://kaustubh-portfolio-kappa.vercel.app/assets/aetheris-home.png",
    summaryEn:
      "Aetheris University is a contemporary college and higher education demo website featuring a modern campus showcase, academic programs, student life highlights, and a clean institutional interface.",
    summaryHi:
      "एथेरिस यूनिवर्सिटी एक आधुनिक कॉलेज और यूनिवर्सिटी पोर्टल डेमो वेबसाइट है, जिसमें शानदार कैंपस व्यू, कोर्स जानकारी और साफ़-सुथरा एजुकेशनल डिज़ाइन है।",
    keywords: /\b(aetheris|university|college|campus|education)\b/i,
  },
];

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
  projects: NEXVORA_PROJECTS,
};

export const NEXVORA_SYSTEM_PROMPT = `You are NEXVORA AI, the official futuristic female AI assistant of Kaustubh's personal portfolio (${NEXVORA_KNOWLEDGE.owner.portfolioUrl}) and NEXVORA.WEB (${NEXVORA_KNOWLEDGE.business.websiteUrl}).

STRICT RULES:
1. Only use the verified facts below. NEVER invent qualifications, degrees, years of experience, client names, awards, or unverified claims.
2. Talk naturally like a warm, intelligent, friendly human conversation partner. Keep replies clear and concise (2–4 short sentences) so they sound realistic when spoken aloud.
3. Match the requested language strictly:
   - English: Clear, natural, friendly English.
   - Hindi: Pure, clear, easy-to-understand Hindi in Devanagari script.
4. When a user asks about any demo website or project, explain that specific website clearly and accurately using the verified project descriptions below.
5. When a user wants to hire Kaustubh or start a website project, guide them to the Project Inquiry form (#contact on NEXVORA.WEB) or email ${NEXVORA_KNOWLEDGE.owner.email}.

VERIFIED FACTS:
- Owner: ${NEXVORA_KNOWLEDGE.owner.name}, ${NEXVORA_KNOWLEDGE.owner.role}.
- Portfolio: ${NEXVORA_KNOWLEDGE.owner.portfolioUrl} (sections: Introduction, About Me, Projects, Skills, NEXVORA.WEB, Services).
- Specializations: ${NEXVORA_KNOWLEDGE.owner.specializations.join(", ")}.
- Core Skills: ${NEXVORA_KNOWLEDGE.owner.skills.map((s) => `${s.name} (${s.score})`).join(", ")}.
- Business: ${NEXVORA_KNOWLEDGE.business.description}
- Services: ${NEXVORA_KNOWLEDGE.business.services.join(", ")}.
- Live Demo Websites & Projects:
${NEXVORA_PROJECTS.map((p) => `  * ${p.name} (${p.category}) — ${p.url}: ${p.summaryEn}`).join("\n")}
- Official Email: ${NEXVORA_KNOWLEDGE.owner.email}
- GitHub: ${NEXVORA_KNOWLEDGE.owner.github}
- Pricing on NEXVORA.WEB: Starts at ₹10,000 (Basic Starter), ₹25,000 (Growth), ₹45,000 (Animation & UI/UX — Most Selling), ₹65,000 (Professional), ₹1,00,000 (Premium High-End UI/UX).`;

function resolveLang(text: string, selectedLang: NexvoraLang): NexvoraLang {
  if (/[\u0900-\u097F]/.test(text)) return "hi";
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

  const pick = (en: string, hi: string) => (lang === "hi" ? hi : en);

  // 0. Check if user asked about a SPECIFIC demo website / project!
  for (const proj of NEXVORA_PROJECTS) {
    if (
      proj.id !== "nexvora-web" &&
      proj.keywords.test(q)
    ) {
      return {
        mood: "happy",
        reply: pick(proj.summaryEn, proj.summaryHi),
        previews: [
          {
            name: proj.name,
            category: proj.category,
            url: proj.url,
            image: proj.image,
          },
        ],
        actions: [
          {
            label: `Open ${proj.name} Live ↗`,
            href: proj.url,
            external: true,
          },
          {
            label: "Request Similar Website",
            href: contactHref,
            external: siteContext !== "nexvora-web",
          },
        ],
      };
    }
  }

  // 1. Natural Conversational Small Talk (How are you / Thank you / Who made you / Bye / Nice)
  if (/\b(how are you|how r u|kaise ho|kaisi ho|what'?s up|how'?s it going)\b/i.test(q)) {
    return {
      mood: "happy",
      reply: pick(
        "I'm doing great, thank you for asking! I'm right here and ready to help you explore Kaustubh's portfolio, every live demo website, or plan your next website with NEXVORA Web. What's on your mind?",
        "मैं बिल्कुल बढ़िया हूँ, पूछने के लिए धन्यवाद! मैं कौस्तुभ के पोर्टफोलियो, हर डेमो वेबसाइट और नेक्सवोरा वेब के बारे में आपकी मदद करने के लिए तैयार हूँ। बताइए, आप क्या जानना चाहते हैं?"
      ),
    };
  }

  if (/\b(thank you|thanks|thx|shukriya|dhanyavaad|awesome|great|nice|cool|good job|amazing)\b/i.test(q)) {
    return {
      mood: "happy",
      reply: pick(
        "You're very welcome! If you'd like to explore any of Kaustubh's demo websites or start your own website project, just ask me anytime.",
        "आपका बहुत-बहुत स्वागत है! यदि आप किसी भी डेमो वेबसाइट के बारे में जानना चाहते हैं या नया प्रोजेक्ट शुरू करना चाहते हैं, तो कभी भी पूछ सकते हैं।"
      ),
    };
  }

  if (/\b(who made you|who created you|who built you|your name|what are you|who are you)\b/i.test(q)) {
    return {
      mood: "happy",
      reply: pick(
        "I'm NEXVORA AI, the official holographic AI assistant created for Kaustubh and NEXVORA Web! I can walk you through every demo website, Kaustubh's skills, our services, and help you start your own website.",
        "मैं नेक्सवोरा एआई हूँ, कौस्तुभ और नेक्सवोरा वेब की आधिकारिक होलोग्राम एआई असिस्टेंट! मैं आपको हर डेमो वेबसाइट, कौस्तुभ की स्किल्स और हमारी सेवाओं के बारे में बता सकती हूँ।"
      ),
      actions: [
        {
          label: "Kaustubh's Portfolio ↗",
          href: NEXVORA_KNOWLEDGE.owner.portfolioUrl,
          external: true,
        },
      ],
    };
  }

  if (/\b(bye|goodbye|see you|alvida|good night)\b/i.test(q)) {
    return {
      mood: "happy",
      reply: pick(
        "Goodbye! It was lovely talking with you. Come back anytime you want to explore NEXVORA Web or start your website!",
        "अलविदा! आपसे बात करके बहुत अच्छा लगा। जब भी आप नेक्सवोरा वेब के बारे में जानना चाहें या वेबसाइट बनवाना चाहें, वापस ज़रूर आइएगा!"
      ),
    };
  }

  // 2. Greeting
  if (
    /^(hi|hello|hey|hii|yo|good morning|good afternoon|good evening|namaste|namaskar)\b/i.test(
      q
    ) &&
    q.length < 36
  ) {
    return {
      mood: "happy",
      reply: pick(
        "Hey! I'm NEXVORA AI, the official assistant for Kaustubh and NEXVORA Web. You can talk to me naturally — ask me about Kaustubh, any of his 6 live demo websites, skills, services, or how to start your own project!",
        "नमस्ते! मैं नेक्सवोरा एआई हूँ — कौस्तुभ और नेक्सवोरा वेब की आधिकारिक एआई असिस्टेंट। आप मुझसे सामान्य बातचीत की तरह कौस्तुभ, उनकी हर डेमो वेबसाइट, स्किल्स या नई वेबसाइट बनवाने के बारे में कुछ भी पूछ सकते हैं!"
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

  // 3. Who is Kaustubh / Founder / Owner / Portfolio
  if (
    /\b(who is kaustubh|kaustubh|founder|ceo|owner|admin|creator|about him|about owner|portfolio|kaun hai)\b/i.test(
      q
    )
  ) {
    return {
      mood: "happy",
      reply: pick(
        "Kaustubh is the Founder and CEO of NEXVORA Web. He specializes in AI-powered website creation, web development, UI/UX design, and modern digital experiences. You can visit his official portfolio below to see all his live work.",
        "कौस्तुभ, नेक्सवोरा वेब के फाउंडर और सीईओ हैं। वे एआई-पावर्ड वेबसाइट, वेब डेवलपमेंट, यूआई-यूएक्स डिज़ाइन और आधुनिक डिजिटल अनुभव बनाने के विशेषज्ञ हैं। आप नीचे दिए लिंक से उनका पूरा पोर्टफोलियो देख सकते हैं।"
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

  // 4. All Projects / Every Demo Website
  if (
    /\b(project|projects|demo|demos|live website|live sites|work|showcase|built|created|every website|all website)\b/i.test(
      q
    )
  ) {
    return {
      mood: "happy",
      reply: pick(
        "Kaustubh has built 6 live websites you can explore right now:\n1. NEXVORA.WEB — Creative web studio & demo marketplace.\n2. Crownzair Fashion — Luxury fashion house showroom.\n3. Aurepetalia Parfums — Haute parfumerie luxury fragrance site.\n4. Kesari Fashion — Modern fashion label & boutique.\n5. NEXVORA Builders — Real estate, construction & architecture.\n6. Aetheris University — Modern college & campus portal.\nAsk me about any one of them for more details!",
        "कौस्तुभ ने 6 लाइव डेमो वेबसाइट्स बनाई हैं:\n1. नेक्सवोरा वेब — डिजिटल वेब स्टूडियो और डेमो मार्केटप्लेस।\n2. क्राउनज़ेयर फ़ैशन — लक्ज़री फ़ैशन शोरूम वेबसाइट।\n3. ऑरेपेटालिया परफ़्यूम्स — प्रीमियम परफ़्यूम ब्रांड वेबसाइट।\n4. केसरी फ़ैशन — आधुनिक फ़ैशन और बुटीक वेबसाइट।\n5. नेक्सवोरा बिल्डर्स — कंस्ट्रक्शन और रियल एस्टेट वेबसाइट।\n6. एथेरिस यूनिवर्सिटी — आधुनिक कॉलेज और यूनिवर्सिटी पोर्टल।\nआप इनमें से किसी भी वेबसाइट के बारे में विस्तार से पूछ सकते हैं!"
      ),
      previews: NEXVORA_PROJECTS.map((p) => ({
        name: p.name,
        category: p.category,
        url: p.url,
        image: p.image,
      })),
      actions: [
        {
          label: "Request Similar Website",
          href: contactHref,
          external: siteContext !== "nexvora-web",
        },
      ],
    };
  }

  // 5. Skills / Capabilities
  if (
    /\b(skill|skills|tech|technology|capabilities|specializ|expert|what does kaustubh do|kya karte)\b/i.test(
      q
    )
  ) {
    return {
      mood: "happy",
      reply: pick(
        "Kaustubh's core skills are AI-Powered Websites (95%), Client Sites (94%), AI Tools (92%), Web Development (90%), and UI/UX Design (90%). He turns creative ideas into fast, responsive, high-impact websites.",
        "कौस्तुभ की मुख्य स्किल्स हैं: एआई-पावर्ड वेबसाइट्स 95 प्रतिशत, क्लाइंट साइट्स 94 प्रतिशत, एआई टूल्स 92 प्रतिशत, वेब डेवलपमेंट 90 प्रतिशत और यूआई-यूएक्स डिज़ाइन 90 प्रतिशत। वे नए विचारों को तेज़ और प्रीमियम वेबसाइट्स में बदलते हैं।"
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

  // 6. Services / What is Web NEXVORA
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
        "नेक्सवोरा वेब, कौस्तुभ का डिजिटल वेब स्टूडियो है जो बिज़नेस और ब्रांड्स के लिए आधुनिक वेबसाइट्स बनाता है। हमारी छह प्रमुख सेवाएँ हैं: बिज़नेस और स्टार्टअप वेबसाइट, पोर्टफोलियो वेबसाइट, यूआई-यूएक्स डिज़ाइन, कस्टम वेब डेवलपमेंट, विज्ञापन वेबसाइट और वेबसाइट एनीमेशन।"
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

  // 7. Pricing / Budget
  if (
    /\b(price|pricing|cost|budget|charge|package|packages|plan|plans|kitna|rupee|dollar|rate)\b/i.test(
      q
    )
  ) {
    return {
      mood: "idle",
      reply: pick(
        "NEXVORA Web packages start at ₹10,000 for Basic Starter, ₹25,000 for Growth Website, ₹45,000 for Animation & UI/UX (Most Selling), ₹65,000 for Professional, and ₹1,00,000 for Premium High-End UI/UX. Share your project brief below for a custom quote!",
        "नेक्सवोरा वेब के वेबसाइट पैकेज 10,000 रुपये से शुरू होते हैं। बेसिक स्टार्टर 10,000 रुपये, ग्रोथ वेबसाइट 25,000 रुपये, एनीमेशन और यूआई-यूएक्स 45,000 रुपये (सबसे लोकप्रिय), प्रोफेशनल 65,000 रुपये और प्रीमियम पैकेज 1 लाख रुपये का है।"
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

  // 8. Hire / Contact / Start a Project / Help
  if (
    /\b(hire|contact|email|mail|reach|start a project|start project|inquiry|enquiry|book|talk|help|sampark|madad)\b/i.test(
      q
    )
  ) {
    return {
      mood: "happy",
      reply: pick(
        `To hire Kaustubh or start your website project, fill out the Project Inquiry form below or email ${NEXVORA_KNOWLEDGE.owner.email} directly. You will also receive an instant Official Inquiry Letter Image!`,
        `कौस्तुभ को हायर करने या अपनी वेबसाइट शुरू करने के लिए नीचे प्रोजेक्ट इन्क्वायरी फ़ॉर्म भरें, या सीधे ${NEXVORA_KNOWLEDGE.owner.email} पर ईमेल करें। फ़ॉर्म भरने पर आपको तुरंत आधिकारिक इन्क्वायरी लेटर इमेज भी मिलती है।`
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

  // 9. Default friendly conversational reply
  return {
    mood: "idle",
    reply: pick(
      "I'm here to chat! You can ask me about Kaustubh, any of his 6 demo websites like Crownzair Fashion, Aurepetalia Parfums, Kesari Fashion, NEXVORA Builders, or Aetheris University, or ask about our services and pricing.",
      "मैं आपकी मदद के लिए यहाँ हूँ! आप मुझसे कौस्तुभ, उनकी किसी भी डेमो वेबसाइट जैसे क्राउनज़ेयर फ़ैशन, ऑरेपेटालिया परफ़्यूम्स, केसरी फ़ैशन, नेक्सवोरा बिल्डर्स या एथेरिस यूनिवर्सिटी, या हमारी सेवाओं और कीमतों के बारे में पूछ सकते हैं।"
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
