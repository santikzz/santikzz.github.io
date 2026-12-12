export type ProjectLink = {
    label: string;
    href: string;
};

// client and product are Nebula Solutions work, personal is my own
export type ProjectType = "client" | "product" | "personal";

export type Project = {
    slug: string;
    title: string;
    type: ProjectType;
    /** the client is under NDA: no client name, no logo and no client asset on the site */
    nda?: boolean;
    year?: string;
    country: string;
    summary: string;
    /** one measured outcome, shown beside the row. source: the case study on nebulasolutions.com.ar */
    result?: string;
    description: string;
    stack: string[];
    image: string;
    /** css object-position for the home plate, when the default crop cuts the subject */
    imagePosition?: string;
    images?: string[];
    video?: string;
    youtube?: string;
    /** repositories only. most of the client sites are down, so they get no link */
    links?: ProjectLink[];
};

// first 6 show on the home page, array order is display order
export const projects: Project[] = [
    {
        slug: "epsilon",
        title: "Epsilon",
        type: "client",
        year: "2025",
        country: "fr",
        summary: "Anime and manga reader with 100,000+ chapters and DRM.",
        result: "50K daily readers, 200K at peak",
        description:
            "High-concurrency reader platform with +600k monthly users, end-to-end encryption DRM, Performance-tuned to serve heavy concurrent traffic without degrading the read experience.",
        stack: ["React", "Inertia", "Laravel", "PostgreSQL", "Redis", "Docker", "Caddy"],
        image: "/assets/screenshots/epsilon_1.jpg",
        images: [
            "/assets/screenshots/epsilon_2.jpg",
            "/assets/screenshots/epsilon_3.jpg",
            "/assets/screenshots/epsilon_4.jpg",
        ],
    },
    {
        slug: "anda",
        title: "Andá",
        type: "product",
        year: "2026",
        country: "ar",
        summary: "Walk-to-earn app: steps become rewards at local shops.",
        result: "54 businesses, 2,110 redemptions",
        description:
            "The first own product of Nebula Solutions. Every 1,000 steps earn points that people redeem for prizes and discounts at local businesses in Tandil. We built it in one month: an Expo and React Native app for iOS and Android on top of a Laravel API, a rewards marketplace, and dashboards for businesses and admins. PostgreSQL and Redis back the activity tracking and the leaderboards. On December 11, 2026 it had 54 businesses, 106 rewards and 2,110 redemptions.",
        stack: ["Expo", "Laravel", "PostgreSQL", "Redis", "React Native"],
        image: "/assets/screenshots/anda_1.jpg",
        images: ["/assets/screenshots/anda_2.jpg", "/assets/screenshots/anda_3.jpg"],
    },
    {
        slug: "figure-platform",
        title: "3D figure platform",
        type: "client",
        nda: true,
        year: "2026",
        country: "es",
        summary: "One photo becomes a 3D model and a painted figure.",
        description:
            "A platform that turns one uploaded image into a 3D model with AI. The customer reviews the model in the browser, then orders it as a printed and painted figure, or keeps the digital file. Producers who print and paint figures apply through an onboarding flow and receive paid orders. Built with Laravel, Inertia and React, with a Three.js viewer and Stripe payments. The client name is withheld under NDA.",
        stack: ["Laravel", "Inertia", "React", "Three.js", "PostgreSQL", "Stripe"],
        image: "/assets/screenshots/figure3d_1.jpg",
        images: ["/assets/screenshots/figure3d_2.jpg"],
    },
    {
        slug: "jobu",
        title: "Jobu",
        type: "client",
        year: "2024",
        country: "co",
        summary: "AI-powered recruiting platform that matches candidates to roles.",
        result: "100K+ CVs analyzed, 15 countries",
        description:
            "Web product that streamlines recruiting with LLM-driven candidate matching, ranking and recruiter workflows. I worked on backend services and the integration with the AI layer.",
        stack: ["React", "Laravel", "Python", "OpenAI API", "MySQL"],
        image: "/assets/screenshots/jobu_1.png",
    },
    {
        slug: "whatsapp-agent",
        title: "WhatsApp AI agent",
        type: "product",
        year: "2026",
        country: "ar",
        summary: "Customer service agent on WhatsApp with handoff to a person.",
        description:
            "Customer service agent for WhatsApp: one codebase, reused for every client. Messages arrive through Twilio and a self-hosted Chatwoot inbox. The agent answers text, voice notes and photos, reads prices and stock from the Google Sheet of the client, and sends timed follow-ups. When a person is necessary, it opens the conversation, assigns it to a team member and leaves a private summary. Each client runs as its own instance, with its own prompt, FAQs and tools.",
        stack: ["Python", "FastAPI", "Pydantic AI", "Chatwoot", "Twilio", "Docker"],
        image: "/assets/screenshots/whatsapp_1.jpg",
    },
    {
        slug: "nexo",
        title: "Nexo",
        type: "personal",
        year: "2026",
        country: "ar",
        summary: "Task manager with time tracking, tickets, invoicing and a secrets vault.",
        description:
            "My own all-in-one work hub: task and ticket management, time tracking, calendar, invoicing and a .env secrets vault. Built with Laravel, React and PostgreSQL, with Meilisearch for instant search and API integrations with Google Calendar, AFIP for electronic invoicing, and GitHub Actions.",
        stack: ["Laravel", "React", "PostgreSQL", "Meilisearch"],
        image: "/assets/screenshots/nexo_0.jpg",
        images: [
            "/assets/screenshots/nexo_1.jpg",
            "/assets/screenshots/nexo_2.jpg",
            "/assets/screenshots/nexo_3.jpg",
            "/assets/screenshots/nexo_4.jpg",
        ],
        links: [{ label: "github.com/santikzz/nexo", href: "https://github.com/santikzz/nexo" }],
    },
    {
        slug: "matchemos",
        title: "Matchemos",
        type: "client",
        year: "2026",
        country: "ar",
        summary: "Real estate portal with offers in cash, installments and goods.",
        description:
            "Real estate platform for Argentina, in development. A buyer builds one offer that combines cash, a down payment, installments and goods such as a vehicle, and a licensed broker manages it. One Laravel app has four surfaces: the public portal, the buyer account, the agency panel and the platform admin. Agencies register with their license, pass a document review, choose a plan and publish properties. Places and addresses come from georef-api, my self-hosted mirror of the address API of Argentina. Built with Laravel 13, Inertia and React 19 on PostgreSQL and Valkey, with Octane and FrankenPHP.",
        stack: ["Laravel", "Inertia", "React", "PostgreSQL", "Valkey", "FrankenPHP"],
        image: "/assets/screenshots/matchemos_1.jpg",
        images: [
            "/assets/screenshots/matchemos_2.jpg",
            "/assets/screenshots/matchemos_3.jpg",
            "/assets/screenshots/matchemos_4.jpg",
        ],
    },
    {
        slug: "my-office-taxes",
        title: "My Office Taxes",
        type: "client",
        year: "2024",
        country: "us",
        summary: "E-signature and document workflow with Stripe & Square billing.",
        result: "4 tools replaced by 1 platform",
        description:
            "Platform for digital signatures and document management. Real-time chat, automated staff workflows and Stripe & Square integration for invoicing and subscriptions.",
        stack: ["React", "Laravel", "MySQL", "Stripe", "Square"],
        image: "/assets/screenshots/officetaxes_1.jpg",
        imagePosition: "left top",
    },
    {
        slug: "coaching-platform",
        title: "Fitness coaching platform",
        type: "client",
        nda: true,
        year: "2025",
        country: "es",
        summary: "Coach dashboard and client PWA with an AI assistant.",
        description:
            "Platform for a fitness training team. Coaches plan routines, meals and supplements, review weekly check-ins and videos, and follow the progress of each client. Clients log their work in a PWA. An AI assistant in the dashboard reads the app data with tools, accepts images and PDF files, and makes PDF reports. The coach approves each data change. Coaches pay a subscription through Stripe. The client name is withheld under NDA.",
        stack: ["Laravel", "Inertia", "React", "PostgreSQL", "Redis", "Stripe", "PWA"],
        image: "/assets/screenshots/coaching_1.jpg",
        imagePosition: "left top",
    },
    {
        slug: "sense-patagonia",
        title: "Sense Patagonia",
        type: "client",
        country: "ar",
        summary: "Booking platform for adventure tours in Patagonia.",
        result: "3 languages, live in 4 months",
        description:
            "Tourism booking platform for an adventure tourism company in Patagonia: excursion management, seat availability, a shopping cart and an admin panel. It takes bank transfer, Mercado Pago and PayPal, in ARS and USD, and runs in Spanish, English and Portuguese. It went to production in four months.",
        stack: ["Laravel", "Inertia", "MySQL", "Tailwind"],
        image: "/assets/screenshots/sensepatagonia_1.jpg",
        imagePosition: "center",
    },
    {
        slug: "tourly",
        title: "Tourly",
        type: "product",
        country: "ar",
        summary: "Multi-tenant booking SaaS for tour operators.",
        description:
            "Tourism booking SaaS for agencies and operators that still take bookings over WhatsApp, email and spreadsheets. Each operator gets its own brand, catalog and prices on one shared base, with real-time availability, AI recommendations and an admin panel for many operators.",
        stack: ["Next.js", "TypeScript", "React", "Tailwind", "OpenAI API"],
        image: "/assets/screenshots/tourly_1.jpg",
    },
    {
        slug: "blucenter",
        title: "Blucenter",
        type: "client",
        year: "2025",
        country: "ar",
        summary: "E-commerce with a fully editable admin panel.",
        description:
            "Landing page and e-commerce fully editable from an intuitive admin panel. Complete product catalog, inventory and sales management for a growing retail operation.",
        stack: ["Laravel", "React", "MySQL", "Tailwind"],
        image: "https://nebulasolutions.com.ar/assets/blucenter.webp",
    },
    {
        slug: "epic-bariloche",
        title: "Epic Bariloche",
        type: "client",
        year: "2024",
        country: "ar",
        summary: "High-performance landing for a Patagonian ski school.",
        result: "Page one for 15+ search terms",
        description:
            "Marketing site with editorial typography and motion. Focused on conversion and clarity for a niche ski and snowboard tourism audience.",
        stack: ["Next.js", "Tailwind", "Framer Motion"],
        image: "/assets/screenshots/epicbariloche_1.png",
    },
    {
        slug: "landing-pages",
        title: "Landing pages",
        type: "client",
        country: "ar",
        summary: "Marketing sites for the clients of Nebula Solutions.",
        result: "20+ sites shipped",
        description:
            "More than 20 landing pages for businesses and professionals. One example is the site of Clínica del Cerro in Tandil: 28 professionals with a filter by specialty, online booking through the portal of the clinic, WhatsApp contact and a FAQ. Built with Next.js.",
        stack: ["Next.js", "React"],
        image: "/assets/screenshots/landings_1.jpg",
    },
    {
        slug: "modul8",
        title: "Modul8",
        type: "personal",
        year: "2026",
        country: "ar",
        summary: "Open source guitar effects desktop app with Lua scripted pedals.",
        description:
            "Real-time guitar effects host for Windows. You load pedals onto a virtual board, wire the signal chain with cable routing and save presets, with adjustable buffer sizes to trade latency for stability. Every effect is a Lua script running on LuaJIT and hot-reloads without restarting the app, so writing your own pedal is just editing a file. Built in C++ with an ImGui interface and a documented scripting API.",
        stack: ["C++", "Lua", "LuaJIT", "ImGui"],
        image: "/assets/screenshots/modul8_1.jpg",
        links: [{ label: "github.com/santikzz/modul8", href: "https://github.com/santikzz/modul8" }],
    },
    {
        slug: "vaquita",
        title: "Vaquita",
        type: "personal",
        year: "2026",
        country: "ar",
        summary: "Mobile-first PWA to split shared expenses with friends.",
        description:
            "Tricount-style PWA for splitting expenses in a group. Persistent groups with shareable invite links, quick groups for guests without an account, and events to scope expenses to the people who were actually there. Splits work equally, by exact amounts or by portions, and balances are settled with the minimum number of transfers, showing each person's MercadoPago alias to pay directly. Built with Laravel 12, React 19 and Inertia.",
        stack: ["Laravel", "React", "Inertia", "TypeScript", "Tailwind", "shadcn/ui"],
        image: "/assets/screenshots/vaquita_1.jpg",
        images: ["/assets/screenshots/vaquita_2.jpg"],
        links: [{ label: "github.com/santikzz/vaquita", href: "https://github.com/santikzz/vaquita" }],
    },
];
