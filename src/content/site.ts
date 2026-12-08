/**
 * ============================================================
 *  SITE CONTENT — edit this file to change the website.
 * ============================================================
 *  Every word, number, link and image path on the site lives here.
 *  You never need to touch the components to change text.
 *
 *  How to edit safely:
 *   - Only change text between the quotes: 'like this'
 *   - Keep the commas at the end of lines.
 *   - If a line has an apostrophe inside, use "double quotes" around it,
 *     e.g. "I'm ShahRukh".
 *   - Anything like [NUMBER NEEDED: ...] or [DETAIL NEEDED: ...] is a placeholder (hidden on the site)
 *     still waiting for real information. Never replace it with a made-up number.
 *   - Write for a business owner or an HR manager, not for a marketer.
 *     Plain words, no jargon.
 * ============================================================
 */

export const site = {
  // ---------- Basics ----------
  name: 'ShahRukh Sulehry',
  role: 'Senior Performance Marketing Specialist',
  location: 'Dubai, UAE',
  url: 'https://shahrukhsulehry.com',

  // ---------- Contact (used by every button on the site) ----------
  contact: {
    whatsappNumber: '971507630090', // digits only, no + or spaces
    whatsappMessage: "Hi ShahRukh, I found you through your website.",
    phoneDisplay: '+971 50 763 0090',
    phoneLink: '+971507630090',
    email: 'hello@shahrukhsulehry.com',
    bookingUrl: 'https://cal.com/shahrukh-sulehry-wcaryh/15min', // Cal.com. Leave '' to hide the Book buttons.
    linkedin: 'https://www.linkedin.com/in/shahrukh-sulehry-2900b232b/',
    instagram: 'https://www.instagram.com/i_shahrukhsulehry',
    cvUrl: '/ShahRukh-Sulehry-CV.pdf', // the PDF in the /public folder
  },

  // ---------- Contact form (Web3Forms) ----------
  form: {
    // Web3Forms access key (free at web3forms.com). Messages go to the Gmail on that Web3Forms account.
    web3formsKey: '4b9f3a70-956a-4301-91e2-4d368954e1a2',
    successMessage: "Thanks, I've got it. I'll reply within one working day.",
  },

  // ---------- Tracking ----------
  tracking: {
    gtmId: 'GTM-KBZ8QNFP',
  },

  // ---------- SEO (what Google and LinkedIn/WhatsApp previews show) ----------
  seo: {
    title: 'Performance Marketing Specialist in Dubai | ShahRukh Sulehry',
    description:
      'Performance marketing for Dubai businesses that need real leads. Google, Meta, LinkedIn and TikTok ads, with tracking that shows which leads become sales.',
    ogTitle: 'Performance marketing for Dubai businesses that need real leads',
    ogDescription: 'Ads tracked from first click to sale. Real estate, e-commerce and service businesses. Budgets up to AED 150K a month.',
  },

  // ---------- Top navigation ----------
  nav: [
    { label: 'Services', href: '/#services' },
    { label: 'Work', href: '/#work' },
    { label: 'Real estate', href: '/real-estate' },
    { label: 'Experience', href: '/#experience' },
    { label: 'FAQ', href: '/#faq' },
  ],

  // ---------- 1. Hero ----------
  hero: {
    eyebrow: 'Senior Performance Marketing Specialist · Based in Dubai',
    headline: 'Performance marketing for businesses that need real leads.',
    sub: "Since 2019 I've planned and run Google, Meta, LinkedIn, TikTok and Snapchat campaigns on budgets up to AED 150K a month. Strategy, ads, creative, landing pages and websites, start to finish.",
    ctaWhatsapp: 'WhatsApp me',
    ctaBook: 'Book a 15-min call',
    ctaCv: 'View my CV (PDF)',
    photo: '/images/shahrukh.webp',
    photoAlt: 'ShahRukh Sulehry, performance marketing specialist in Dubai',
    photoChip: 'Every lead tracked, every dirham counted.',
  },

  // ---------- 2. Proof strip under the hero: one result per kind of proof ----------
  // slug = the case study it links to (must match a slug in caseStudies below)
  proof: [
    { figure: 'Under 1% → 25⁠–⁠35%', label: 'qualified leads at a Dubai brokerage, in 2\u00a0months', tag: 'Real estate', slug: 'mgi-prime-lead-quality' },
    { figure: '2.3 → 6.1', label: 'return on ad spend in under 3 months', tag: 'E‑commerce', slug: 'bevita-ecommerce-roas' },
    { figure: '19% lower', label: 'cost per lead, with 40% more qualified leads, within about a month', tag: 'Home services', slug: 'home-maintenance-google-ads' },
  ],
  // One line under the three results: the scale of the work
  proofScope: ['Up to AED 150K a month managed', 'Reported to Chairman and VP', 'Google, Meta, LinkedIn, TikTok, DV360'],

  // ---------- 2b. Big statement (words light up as you scroll) ----------
  statement: {
    text: "Most businesses don't need more clicks. They need more of the right people getting in touch. That's what I set up, measure and grow.",
  },

  // ---------- 2c. About ----------
  about: {
    label: 'About',
    heading: 'About me',
    paragraphs: [
      "I'm a performance marketer based in Dubai. Since 2019 I've planned and run paid ads for real estate, online stores, service companies, an export manufacturer and agencies.",
      "I do the whole job myself: the strategy, the media buying, the ad creative, the landing pages, and the website if you don't have one. I've managed budgets up to AED 150K a month, built a marketing team from zero, and reported to a Chairman and VP.",
      "I judge my work on one thing: did it bring in people who buy. If your budget is too small for the goal, I'll tell you before you spend it.",
    ],
  },

  // ---------- 3. The problem ----------
  problem: {
    label: '01 / The problem',
    heading: 'Sound familiar?',
    items: [
      { title: 'Lots of leads, no buyers.', body: 'Your ads bring in names and numbers. Nobody picks up, or nobody is serious.' },
      { title: "You can't tell what's working.", body: 'Every platform shows a different number. You never know which ad brought the customer.' },
      { title: 'More budget, same results.', body: "You spend more each month. The phone doesn't ring more." },
    ],
    closing: "Most of the time it's not your market. It's how the ads are set up. That's the first thing I fix.",
  },

  // ---------- 3b. Why work with me (between The problem and Services) ----------
  why: {
    label: 'Why work with me',
    heading: 'One person, start to finish',
    items: [
      { title: 'Strategy and execution, one person.', body: 'The person who plans your campaigns is the person who runs them. Nothing gets lost in a hand-off.' },
      { title: 'Direct access.', body: 'You message me on WhatsApp, not an account manager. You get an answer the same day.' },
      { title: 'Straight answers.', body: 'If your budget is too small for the goal, I tell you before you spend it.' },
      { title: 'Websites included.', body: "No website, or one that doesn't bring enquiries? I build it, so your ads have somewhere good to send people." },
    ],
  },

  // ---------- 4. Services: three ways to work together ----------
  services: {
    label: '02 / Services',
    heading: 'Ways to work with me',
    intro: 'Start with an audit, launch new campaigns, hand me the monthly running, or get a website built. The price depends on your platforms and budget. You get a clear quote before anything starts.',
    packages: [
      {
        title: 'Ads audit',
        tags: ['Campaign review', 'Audience check', 'Budget split', 'Fix list'],
        for: "You're spending on ads but can't tell what's working.",
        includes: [
          'A review of your campaigns, ads, audiences, landing pages and budget split',
          'A full check of your tracking and attribution: is every call, form, WhatsApp message and sale counted, and credited to the right ad?',
          'Where money is being wasted, in plain words',
          'A step-by-step plan to fix it, most important first',
        ],
        starts: 'A 15-minute call, then view-only access to your accounts.',
        ask: "Hi ShahRukh, I'd like an audit of my ads.",
      },
      {
        title: 'Campaign launch',
        tags: ['Campaign strategy', 'Audience research', 'Ad creative', 'Landing pages'],
        for: 'You want ads built properly from day one.',
        includes: [
          'A campaign plan: platforms, audiences, budget split',
          'Campaigns built around people ready to buy',
          'Copywriting and creative strategy, with ads ready to test',
          'Tracking and attribution checked end to end, or built from scratch if there is none',
          'Landing pages, with every call, form and WhatsApp counted',
        ],
        starts: 'After the audit or a call. Usually live in 1–2 weeks.',
        ask: "Hi ShahRukh, I'd like help launching new campaigns.",
      },
      {
        title: 'Monthly management',
        tags: ['Budget changes', 'Creative testing', 'Weekly updates', 'Monthly report'],
        for: 'You want someone to run and improve your ads every week.',
        includes: [
          'Weekly changes to budgets, keywords and audiences',
          'New ads tested against the current ones',
          'A simple monthly report: leads, qualified leads and the cost of each',
          'Direct WhatsApp access to me',
        ],
        starts: 'After a launch or an audit. Usually month to month.',
        ask: "Hi ShahRukh, I'd like to talk about monthly management of my ads.",
      },
      {
        title: 'Websites and landing pages',
        tags: ['Business websites', 'Project sites', 'Landing pages', 'Mobile-first'],
        for: "You don't have a website, or yours doesn't turn visitors into enquiries.",
        includes: [
          'A business website or project site, built to get enquiries',
          'Landing pages for each campaign or project',
          'Fast on phones and ready for search',
        ],
        starts: 'A 15-minute call about what you sell and who buys.',
        ask: 'Hi ShahRukh, I need a website or landing page.',
      },
    ],
    // Small card under the packages
    agencies: {
      title: 'For agencies',
      tags: ['White-label', 'Google', 'Meta', 'TikTok'],
      for: 'You need extra paid media hands on client accounts.',
      get: 'Google, Meta, TikTok, LinkedIn and Snapchat campaigns planned, run and reported under your brand.',
      ask: "Hi ShahRukh, I run an agency and I'd like help with paid media on client accounts.",
    },
    askCta: 'Ask about this',
    helpCard: { title: 'Not sure what you need?', body: "Tell me about your business and I'll suggest where to start.", cta: 'Ask me on WhatsApp' },
  },

  // ---------- 4b. How I work (plain words, with the technical name underneath) ----------
  toolkit: {
    label: '03 / How I work',
    heading: 'How I work',
    intro: 'The same six steps on every account, from plan to report.',
    items: [
      { title: 'Audit', body: 'I check your campaigns, ads, landing pages and budget split first, to see where money is being lost.', tech: 'Ad account, GA4 and website review' },
      { title: 'Strategy', body: "Which platforms, which audiences, how the budget splits, and what a good result looks like before a dirham is spent.", tech: 'Market and competitor review · Budget plan · Measurement setup' },
      { title: 'Structure', body: "Campaigns are organised around people ready to buy, with the right searches and audiences, so budget isn't wasted.", tech: 'Google Search · Performance Max · DV360 · Meta · LinkedIn · TikTok' },
      { title: 'Creative and follow-up', body: 'Clear ads and landing pages, tested against each other. Automatic WhatsApp replies, so new leads hear back in minutes.', tech: 'Ad and landing page tests · WhatsApp and email automation · Zapier' },
      { title: 'Optimisation', body: "Every week I move budget to what brings buyers, cut what doesn't, and test new ads, audiences and keywords. Campaigns get better month after month, not just at launch.", tech: 'Budget and bid changes · A/B tests · Search terms and audience reviews' },
      { title: 'Reporting', body: 'Live dashboards that show what each lead cost and how many were qualified. Built for owners and directors.', tech: 'Looker Studio · reported to Chairman and VP level' },
    ],
    first30: {
      heading: 'My first 30 days on your account',
      items: [
        { when: 'Week 1', what: 'Access and audit. I review your campaigns, ads and website, and share what I found.' },
        { when: 'Week 2', what: 'Plan agreed. Platforms, audiences, budget and landing pages set, with every lead counted.' },
        { when: 'Weeks 3–4', what: 'Campaigns rebuilt around serious buyers, with the first ad tests live. Weekly optimisation starts.' },
        { when: 'Day 30', what: 'Your first report. What each lead cost, how many were qualified, and the plan for month two.' },
      ],
    },
  },

  // ---------- 5. Work (case studies) ----------
  // To add a new case study: copy one block in `caseStudies` at the bottom of
  // this file, change the text, and it appears here automatically.
  work: {
    label: '04 / Work',
    heading: 'Selected work',
    intro: 'Real projects, step by step. Agency client names are kept private.',
    cta: 'Read the case study',
    // Filter tabs. Each case study's `sector` must match one of these (tabs with no case study are hidden).
    filters: ['All', 'Real estate', 'E-commerce', 'Services', 'Events'],
  },

  // ---------- 6. Who I help ----------
  sectors: {
    label: '07 / Who I help',
    heading: 'Businesses I work with',
    intro: 'Businesses that spend on ads and need to know what each lead costs. Each card links to real work.',
    // link = a case study slug, a page path like '/real-estate', or 'whatsapp'. Leave '' for no link.
    items: [
      { title: 'Service businesses', body: 'Renovation, maintenance, clinics, business setup and other services. Cost per lead from AED 178 to about AED 144 for a home maintenance company.', link: 'home-maintenance-google-ads' },
      { title: 'Marketing agencies', body: 'Paid media for your client accounts, planned, run and reported under your brand.', link: 'whatsapp', ask: "Hi ShahRukh, I run an agency and I'd like help with paid media on client accounts." },
      { title: 'Online stores', body: "E-commerce brands that want more sales. An online store's return on ad spend went from 2.3 to 6.1.", link: 'bevita-ecommerce-roas' },
      { title: 'Real estate', body: 'My deepest experience. At MGI Prime, qualified leads went from under 1% to 25–35%, and cost per qualified lead from about AED 2,500 to AED 600–900.', link: '/real-estate' },
      { title: 'Events and launches', body: 'Sign-ups across several platforms, including a global event campaign for a major international summit.', link: '' },
      { title: 'B2B and export', body: 'Manufacturers and suppliers looking for wholesale buyers abroad.', link: '' },
    ],
    otherCard: { title: 'Something else?', body: "Tell me what you sell and I'll say honestly whether I can help.", cta: 'Ask me on WhatsApp' },
    linkCta: 'See the work',
    whatsappCta: 'Ask me on WhatsApp',
  },

  // ---------- 7. How we start ----------
  steps: {
    label: '08 / How we start',
    heading: 'Three simple steps',
    items: [
      { title: 'Message me on WhatsApp.', body: "Tell me what you sell and what isn't working. It takes a minute." },
      { title: 'A 15-minute call.', body: 'I ask about your business, your current ads and your goals.' },
      { title: 'A clear plan before you pay.', body: "You see where I'd advertise, how I'd split the budget and what I'd fix first." },
    ],
    cta: 'WhatsApp me',
  },

  // ---------- 8. My promise ----------
  deal: {
    label: '09 / My promise',
    heading: 'My promise to you',
    items: [
      { title: 'Your accounts stay yours.', body: 'Every ad account and report is in your name. Always.' },
      { title: 'Measure first, then spend.', body: "I don't raise a budget until we can see what it brings back." },
      { title: 'Honest numbers.', body: 'Leads, qualified leads and the cost of each. Nothing that looks good but means nothing.' },
    ],
  },

  // ---------- 9. Skills and tools ----------
  // Anything marked [CONFIRM ...] or [TOOL NEEDED] stays hidden until it's confirmed or named.
  // A group whose points are all hidden is hidden too, and the intro falls back to introWithoutAi.
  tools: {
    label: '10 / Skills and tools',
    heading: 'What I work with',
    intro: 'Where the ads run, how I build the pages they send people to, and how I report results.',
    introWithoutAi: 'Where the ads run, how I build the pages they send people to, and how I report results.',
    groups: [
      { title: 'Advertising', body: 'Where the ads run.', items: ['Google Ads', 'Performance Max', 'Meta (Facebook and Instagram)', 'LinkedIn Ads', 'TikTok Ads', 'Snapchat Ads', 'Programmatic (DV360)'], also: ['Full-funnel campaigns', 'A/B creative testing', 'Budget and ROI optimisation'] },
      {
        title: 'AI and automation',
        body: 'AI where it finds better buyers or saves hours.',
        points: [
          'AI campaigns: Google Performance Max and Meta\'s automated campaigns, trained on qualified-lead data so they look for real buyers, not cheap clicks.',
          'AI lead qualification: a WhatsApp assistant built with [TOOL NEEDED] that asks budget and timeline, then sends qualified leads to the CRM.',
          'AI creative: ad copy and creative variations made with [TOOL NEEDED], then tested against each other.',
          'AI automations: [TOOL NEEDED] workflows that move leads, send follow-ups and update reports with no copy-pasting.',
        ],
      },
      { title: 'Lead generation and follow-up', body: 'How a click becomes a conversation.', items: ['Landing page CRO', 'WhatsApp flows', 'Email sequences', 'SMS campaigns', 'CRM integrations', 'Zapier'] },
      { title: 'Tracking and reporting', body: 'How every lead and sale is measured.', items: ['Google Analytics 4', 'Google Tag Manager', 'Meta Conversions API', 'Attribution in GA4', 'Looker Studio live dashboards', 'Weekly reports and KPI reviews'] },
      { title: 'Websites and landing pages', body: "Business websites, project sites and landing pages, for clients who don't have one or whose site doesn't convert. Fast on phones and SEO-ready." },
    ],
  },


  // ---------- 10. Experience (matches the CV exactly) ----------
  experience: {
    label: '05 / Experience',
    heading: 'Experience',
    roles: [
      { company: 'A Bunch of Creatives FZE', place: 'Dubai', title: 'Senior Performance Marketing Specialist', dates: 'Jun 2026 – Present', highlight: 'I run paid campaigns for several business units and clients: real estate, a creative studio, a global event and a consumer brand. I manage AED 100–150K a month in ad spend across these accounts, from planning to reporting.' },
      { company: 'MGI Prime Real Estate', place: 'Dubai', title: 'Performance Marketing Manager', dates: 'May 2025 – Mar 2026', highlight: 'Took qualified leads from under 1% to a steady 25–35%. Managed AED 70–100K a month across Google, Meta, DV360 and LinkedIn. Built Looker Studio dashboards for the Chairman and VP.' },
      { company: 'Qemat Al Ebdaa Real Estate', place: 'Dubai', title: 'Digital Marketing Manager', dates: 'Mar 2023 – May 2025', highlight: 'Built the digital marketing function from zero. Reached Top 5 broker status with Vincitore. Held a 20–30% qualified lead rate and grew website traffic 38% in 4 months.' },
      { company: 'Fighter Group of Companies', place: 'Sialkot', title: 'Digital Marketing Manager, B2B', dates: 'Feb 2022 – Mar 2023', highlight: 'Found wholesale buyers in the UK, Canada and Europe for an export manufacturer, through Google Ads, LinkedIn and email.' },
      { company: 'Capslock Software House', place: 'Lahore', title: 'Digital Marketing Manager, Growth and SEO', dates: 'May 2021 – Feb 2022', highlight: 'Ran Google, LinkedIn and Meta campaigns for SaaS and e-commerce clients. Built landing pages and handled SEO.' },
      { company: 'Intrazix', place: 'Lahore', title: 'Digital Marketing Specialist', dates: 'Dec 2019 – Apr 2021', highlight: 'Managed Google and Meta campaigns and SEO for client websites on WordPress and Shopify.' },
    ],
    certsHeading: 'Certifications',
    certs: [
      'Google Ads Search, Google Skillshop, 2025',
      'Fundamentals of Digital Marketing, Google Skillshop, 2022',
      'Advertising with Meta, Coursera, 2021',
      'Digital Marketing, HubSpot, 2020',
    ],
    education: 'BSc Software Engineering, Superior University, 2016–2020',
    cvLink: 'View my CV (PDF)',
  },

  // ---------- 10b. For employers (after Experience) ----------
  employers: {
    label: 'At a glance',
    heading: 'What I bring to a team',
    intro: 'The short version, for hiring managers.',
    points: [
      { title: "Budgets I've owned", body: 'AED 70–100K a month at MGI Prime. AED 100–150K a month now, across several accounts.' },
      { title: 'Leading and reporting', body: 'Led a team of 4 at Qemat Al Ebdaa. Built Looker Studio dashboards for a Chairman and VP, showing cost per lead and qualified leads.' },
      { title: 'The whole job, not one part', body: 'Strategy, media buying, creative testing, landing pages and websites. I can run a channel or the whole paid mix.' },
      { title: 'Used to working remotely', body: "I've run campaigns for clients and buyers in several countries without being in the same room. Shared dashboards and weekly reports mean you see the numbers without a meeting." },
    ],
    details: 'Based in Dubai, UAE resident',
    cta: 'View my CV (PDF)',
  },

  // ---------- 11. Testimonials ----------
  // The clients' own words. Don't edit the quotes.
  testimonials: {
    label: '06 / Clients',
    heading: 'What clients say',
    // sector = small tag on each card. caseStudy = a case study slug to link to (leave '' if none matches).
    items: [
      { quote: "ShahRukh helped me scale up my real estate leads using Meta Ads for Damac and Danube off-plan projects. I started getting high-quality inquiries from clients not only in India but also from the Indian community in the USA, Canada and the UAE. His strategies are precise, and he's always proactive with optimizations. Highly dependable and results-driven!", name: 'Amit Raj', role: 'Off-Plan Specialist' , sector: 'Real estate', caseStudy: '' },
      { quote: 'ShahRukh managed Meta Ads campaigns for me targeting off-plan properties in Dubai. Thanks to his expertise, I started receiving high-quality leads from Arabic-speaking clients in the UAE, Syria and other Middle Eastern countries. He understands how to connect with our audience and delivers results consistently. Very professional and knowledgeable!', name: 'Fadi Al-Khatib', role: 'Real Estate Broker' , sector: 'Real estate', caseStudy: '' },
      { quote: 'We partnered with ShahRukh to manage our Google Ads campaigns for off-plan projects by Emaar, Damac, Vincitore and Danube. Beyond just ads, he optimized our landing pages and implemented effective CRO strategies, which significantly improved our conversion rates. His expertise in targeting, keyword optimization and user experience helped us attract highly qualified leads from diverse markets. ShahRukh is a professional, data-driven asset to any real estate marketing team.', name: 'Syed Imran Siddiqui', role: 'CEO, Real Estate Brokerage' , sector: 'Real estate', caseStudy: '' },
      { quote: 'ShahRukh expertly managed our lead generation campaigns, helping us connect with the right audience in the Muscat market. His strategic approach and continuous optimization brought us a steady flow of high-quality leads. Working with him has been smooth and professional, exactly what we needed to grow our business.', name: 'Kaleem', role: 'Co-Founder, MITC Muscat (interior design and renovation, Oman)' , sector: 'Services', caseStudy: '' },
      { quote: 'ShahRukh managed our Google Ads campaigns with great expertise. His targeted approach helped us attract the right customers looking for renovation and maintenance services. Thanks to his ongoing optimization, we saw a steady increase in inquiries. Communication was clear and professional throughout.', name: 'Muhammad Asif', role: 'Owner, ModernNest Renovation' , sector: 'Services', caseStudy: '' },
      // [NEEDS: new testimonial]
      // When you have it, copy one line above, paste it here and change the text.
    ],
  },

  // ---------- 12. FAQ (also sent to Google as FAQ data, word for word) ----------
  faq: {
    label: '11 / FAQ',
    heading: 'Questions people ask first',
    items: [
      { q: 'Do you take on projects?', a: 'Yes. I take on a small number of freelance and consulting projects. Message me with what you have in mind.' },
      { q: 'Can you work remotely?', a: "Yes. I've run campaigns for clients and buyers in several countries. I work in shared dashboards and weekly reports, so you always see the numbers without a meeting." },
      { q: 'Do you work with smaller businesses?', a: "Yes, if the budget fits the goal. I'll tell you honestly what makes sense before you spend anything." },
      { q: 'What does it cost?', a: 'It depends on how many platforms you need and how big your ad budget is. After a 15-minute call, you get a clear price before anything starts.' },
      { q: 'How much should I spend on ads?', a: "It depends on your business and your area. I've managed budgets from small local campaigns up to AED 150K a month. I'll tell you honestly if your budget is too small for the goal." },
      { q: 'Who owns the ad accounts?', a: 'You do. Everything is set up in your name, and you can remove my access at any time.' },
      // Hidden until the AI tool names are filled in
      { q: 'Do you use AI in your campaigns?', a: 'Yes, where it improves results. Performance Max and Meta\'s automated campaigns learn from the qualified-lead data I send them. I also build AI automations with [TOOL NEEDED], for example a WhatsApp assistant that asks budget and timeline before a lead reaches your sales team. Every report shows what the AI did and what it cost.' },
      { q: 'How soon will I see results?', a: 'Setup takes the first 1–2 weeks. Most accounts need 4–6 weeks of real data before results are steady.' },
      { q: 'What counts as a qualified lead?', a: 'A lead your sales team accepts as a real buyer. We agree the exact rule at the start, for example budget, timeline and a working phone number, and I report against it every month.' },
    ],
  },

  // ---------- 13. Final CTA + contact ----------
  contactSection: {
    label: '12 / Contact',
    heading: "Let's talk about your business.",
    body: 'Pick the option that fits. I reply within one working day.',
    formHeading: 'Or send a message',
    project: { label: 'Have a project?', body: "Tell me what you sell and where you're stuck.", cta: 'WhatsApp me' },
    employer: { label: 'Hiring?', body: 'My CV, and email for anything formal. I reply within one working day.', cta: 'View my CV (PDF)' },
  },

  // ---------- Real estate page (/real-estate), for brokerages and developers ----------
  realEstate: {
    seoTitle: 'Real Estate Performance Marketing Dubai | ShahRukh Sulehry',
    seoDescription: 'Google and Meta ads for property developers and launches. Qualified leads from under 1% to 25–35% at MGI Prime, with tracking and fast WhatsApp follow-up.',
    ogTitle: 'Real estate marketing for developers and launches',
    ogDescription: 'Fewer leads. Better leads. Qualified leads from under 1% to 25–35% at a Dubai brokerage.',
    label: 'Real estate',
    heading: 'Real estate marketing for developers and launches',
    intro: '3+ years in Dubai real estate, in-house at two brokerages and for brokers directly. Off-plan launches, qualified leads and fast follow-up are what I know best.',
    cta: 'Talk about your next launch',
    whatsappMessage: "Hi ShahRukh, I'd like to talk about a real estate launch.",
    pitchHeading: 'Fewer leads. Better leads.',
    pitch: "Most property campaigns get plenty of leads. Few of them buy, and sales teams spend the day calling numbers that never pick up. I fix that with the right campaign goal, sharper creative, a lead form that filters, and fast follow-up.",
    caseSlug: 'mgi-prime-lead-quality',
    featured: {
      tag: 'Case study · Real estate · 2025–2026',
      title: 'Qualified leads from under 1% to 25⁠–⁠35% at MGI Prime',
      summary: 'Leads came in, but almost none became buyers. I changed what the ads were asked to find, fixed the tracking and connected follow-up to the CRM.',
      stats: [
        { label: 'Qualified leads', value: 'Under 1% → 25–35%' },
        { label: 'Monthly ad spend', value: 'AED 70–100K a month' },
        { label: 'Sales team', value: 'Better leads within days, according to the sales team' },
      ],
    },
    rolesHeading: 'In-house real estate roles',
    roles: ['MGI Prime Real Estate', 'Qemat Al Ebdaa Real Estate'],
    doHeading: 'What I do for real estate teams',
    doItems: [
      'Off-plan launch campaigns on Meta and Google, with a landing page for each project',
      "Lead forms that filter out people who aren't buying, without killing volume",
      'Meta Conversions API, so the ads learn from qualified leads, not every form fill',
      'WhatsApp and CRM follow-up, so agents get the lead in minutes',
      'A Looker Studio dashboard that shows cost per qualified lead by project',
    ],
    testimonialsHeading: 'What clients say',
    ctaHeading: 'Planning a launch?',
    ctaText: "Send me the project and the budget. I'll tell you how I'd run it.",
  },

  // ---------- Footer ----------
  footer: {
    tagline: 'Performance marketing · Dubai, UAE',
  },
} as const

// ============================================================
//  CASE STUDIES — each one gets its own page at /work/<slug>
//  To add one: copy the whole { ... } block, paste it below,
//  change the slug and the text.
//  Anything with [NUMBER NEEDED: ...], [DETAIL NEEDED: ...] or
//  [DEFINITION NEEDED: ...] is hidden on the site until you fill it in.
// ============================================================
export type CaseStudy = {
  slug: string
  client: string // shown on the Work card cover
  cardTag: string // small line on the Work card
  title: string // the page's H1
  summary: string
  industry: string
  sector: 'Real estate' | 'E-commerce' | 'Services' | 'Events' // used by the Work filter tabs
  platforms: string
  year: string
  highlight: string // the result line on the Work card
  seoTitle: string
  seoDescription: string
  ogTitle: string
  ogDescription: string
  eyebrow: string
  snapshot: { label: string; value: string }[]
  glance: { label: string; value: string }[]
  sections: { heading: string; paragraphs?: string[]; bullets?: string[]; steps?: { title: string; body: string }[] }[]
  results: { metric: string; before: string; after: string }[]
  measured: string[] // "How I measured it", one sentence per line
  learned: string
  cta: string
  ctaText: string
  moreLink?: { label: string; href: string }
  metrics?: string[] // three short numbers shown on the Work card
  hidden?: boolean // true = page still works, but it's left off the Work cards, 'More work' and the sitemap
}

export const caseStudies: CaseStudy[] = [
  {
    // His own full-time role, so the company is named.
    slug: 'mgi-prime-lead-quality',
    metrics: ['Under 1% → 25–35% qualified leads', 'AED 2,500 → 600–900 per qualified lead', '2 months'],
    client: 'MGI Prime Real Estate',
    cardTag: 'Real estate · 2025–2026 · Full-time role',
    title: 'Qualified leads from under 1% to 25⁠–⁠35% in 2 months', // ⁠ keeps 25–35% on one line
    summary: 'Leads came in, but almost none became buyers. I changed what the ads were asked to find, fixed the tracking and connected follow-up to the CRM.',
    industry: 'Real estate',
    sector: 'Real estate',
    platforms: 'Meta · Google Ads · WhatsApp · CRM',
    year: '2025–2026',
    highlight: 'Qualified leads from under 1% to a steady 25–35%',
    seoTitle: 'Real Estate Leads Case Study, Dubai | ShahRukh Sulehry',
    seoDescription: 'How I took qualified leads at a Dubai real estate brokerage from under 1% to 25–35%, by changing the campaign goal, the tracking and the follow-up.',
    ogTitle: 'Qualified leads from under 1% to 25–35% at a Dubai brokerage',
    ogDescription: 'The fix was not more budget. It was what the ads were asked to find, and the signal that told them who was real.',
    eyebrow: 'Case study · Real estate · Dubai',
    snapshot: [
      { label: 'Client', value: 'MGI Prime Real Estate, a Dubai brokerage' },
      { label: 'Market', value: 'Dubai off-plan and secondary property, priced AED 850K–1.3M' },
      { label: 'Platforms', value: 'Meta, Google Ads, DV360, LinkedIn' },
      { label: 'Budget', value: 'AED 70–100K a month' },
      { label: 'My role', value: 'Performance Marketing Manager, full-time' },
      { label: 'Duration', value: 'May 2025 – Mar 2026' },
    ],
    glance: [
      { label: 'Qualified leads', value: 'Under 1% → 25–35%' },
      { label: 'Cost per qualified lead', value: 'About AED 2,500 → AED 600–900' },
      { label: 'Monthly ad spend', value: 'AED 70–100K' },
      { label: 'First sign of change', value: 'Better leads within days, according to the sales team' },
    ],
    sections: [
      {
        heading: 'The problem',
        paragraphs: ['About 1 in 200 leads was a serious buyer. The sales team was calling names and numbers that went nowhere.'],
      },
      {
        heading: 'What I found in the audit',
        bullets: [
          'Meta campaigns ran on the engagement objective, sending people to WhatsApp. That finds people who chat, not people who buy.',
          'Placements were on automatic, including Audience Network, which brings cheap, low-intent clicks.',
          'There was no Conversions API, so Meta had no signal about which leads were real.',
        ],
      },
      {
        heading: 'What I changed',
        steps: [
          { title: 'Tracking', body: 'I set up the Meta Conversions API and changed the optimisation goal to qualified leads. The ads learned from the leads sales wanted, not from every form fill.' },
          { title: 'Structure', body: 'I moved Meta from engagement to the Leads objective. I set placements by hand and removed Audience Network. I launched Google Ads and Meta campaigns that send people to dedicated landing pages for each project.' },
          { title: 'Creative and forms', body: "I built lead forms of 2–4 questions, campaign by campaign, for each project and audience. A short form keeps volume up. The right questions filter out people who aren't buying." },
          { title: 'Follow-up', body: 'I connected WhatsApp (Interakt) and email follow-up to the CRM. Every lead got a fast reply and was tracked through to the sales team.' },
          { title: 'Reporting', body: 'I built Looker Studio dashboards showing cost per lead and qualified leads, reported to the Chairman and VP.' },
        ],
      },
    ],
    results: [
      { metric: 'Qualified lead rate', before: 'Under 1% (about 1 in 200)', after: 'A steady 25–35%' },
      { metric: 'Cost per qualified lead', before: 'About AED 2,500', after: 'AED 600–900' },
      { metric: 'Time to result', before: '', after: '2 months' },
    ],
    measured: [
      'Qualified lead: a lead with a confirmed budget and a clear buying timeline, checked by the sales team. Some went on to book a meeting.',
      'Rate = qualified leads ÷ all leads in the CRM for the same period.',
    ],
    learned: 'The fix was not more budget. It was changing what the ads were asked to find, and giving them a signal that separates a serious buyer from a form fill. I start every account by checking those two things.',
    cta: 'Getting leads that never buy?',
    ctaText: "I'll start with your campaign goal and your lead form. It takes a 15-minute call.",
    moreLink: { label: 'More real estate work', href: '/real-estate' },
  },
  {
    // Freelance client.
    slug: 'bevita-ecommerce-roas',
    metrics: ['ROAS 2.3 → 6.1', 'About PKR 200K a month', 'Under 3 months'],
    client: 'BeVita.Pk',
    cardTag: 'E-commerce · 2023–2024 · Freelance',
    title: 'Return on ad spend from 2.3 to 6.1 in under 3 months',
    summary: 'An online store in Pakistan selling imported health and wellness brands. I explained the products first, then sold them.',
    industry: 'E-commerce',
    sector: 'E-commerce',
    platforms: 'Meta · TikTok',
    year: '2023–2024',
    highlight: 'Return on ad spend from 2.3 to 6.1 in under 3 months',
    seoTitle: 'E-commerce ROAS Case Study: 2.3 to 6.1 | ShahRukh Sulehry',
    seoDescription: 'How return on ad spend for a health and wellness store in Pakistan rose from 2.3 to 6.1 in under 3 months on Meta and TikTok.',
    ogTitle: 'Return on ad spend from 2.3 to 6.1 in under 3 months',
    ogDescription: "For products people need explained, selling harder isn't the fix. Explaining first is.",
    eyebrow: 'Case study · E-commerce · Pakistan',
    snapshot: [
      { label: 'Client', value: 'BeVita.Pk, an online store selling imported health and wellness brands' },
      { label: 'Market', value: 'Pakistan (figures in PKR)' },
      { label: 'Platforms', value: 'Meta, TikTok' },
      { label: 'Budget', value: 'About PKR 200K a month' },
      { label: 'My role', value: 'Freelance, running strategy and campaigns' },
      { label: 'Duration', value: '10 months, 2023–2024' },
    ],
    glance: [
      { label: 'Return on ad spend', value: '2.3 → 6.1' },
      { label: 'Timeframe', value: 'Under 3 months' },
      { label: 'Worked together', value: '10 months' },
    ],
    sections: [
      {
        heading: 'The problem',
        paragraphs: ["BeVita.Pk sells imported multivitamins, protein, zinc and other wellness products. When I started, return on ad spend was 2.3. People didn't know what the products did or why they needed them, so sales ads alone weren't working."],
      },
      {
        heading: 'What I found in the audit',
        bullets: [
          'These are products people need to understand before they buy.',
          'The ads asked for the sale before explaining the product.',
          '[DETAIL NEEDED: anything you found in tracking or account setup, for example pixel errors, missing purchase events, catalogue issues]',
        ],
      },
      {
        heading: 'What I changed',
        steps: [
          { title: 'Tracking', body: '[DETAIL NEEDED: what you set up, for example Meta pixel and Conversions API purchase events, TikTok pixel]' },
          { title: 'Structure', body: 'I started with awareness on Meta and TikTok before running sales ads. [DETAIL NEEDED: how people moved from awareness to purchase, for example retargeting video viewers]' },
          { title: 'Creative', body: 'Ads and content that explain what each product does and why people need it, before asking for the sale.' },
          { title: 'Follow-up', body: '[DETAIL NEEDED: any WhatsApp, email or cart reminder setup. Delete this step if there was none.]' },
        ],
      },
    ],
    results: [
      { metric: 'Return on ad spend', before: '2.3', after: '6.1' },
      { metric: 'Timeframe', before: '', after: 'Under 3 months' },
      { metric: 'Monthly revenue from ads', before: '[NUMBER NEEDED: PKR]', after: '[NUMBER NEEDED: PKR]' },
    ],
    measured: [
      'Return on ad spend = revenue from ad-attributed orders ÷ ad spend, both in PKR.',
      'A ROAS of 6.1 means PKR 6.10 in sales for every PKR 1 spent on ads.',
      '[DETAIL NEEDED: source, for example Meta Ads Manager or Shopify]',
    ],
    learned: "For products people need explained, selling harder isn't the fix. Explaining first means the sales ads reach buyers who already know why they need the product.",
    cta: 'Selling products that need explaining?',
    ctaText: "Tell me what you sell. I'll tell you honestly whether ads can make it pay.",
    moreLink: { label: 'See my services', href: '/#services' },
  },
  {
    // Client name kept private.
    slug: 'home-maintenance-google-ads',
    metrics: ['AED 178 → 144 per lead', '40% more qualified leads', 'About 1 month'],
    client: 'Home maintenance company',
    cardTag: 'Home services · 2023–2024 · Freelance',
    title: '19% lower cost per lead and 40% more qualified leads in about a month',
    summary: 'Google Ads were sending people to a weak website, with no GA4, broken tracking and budget lost on broad match keywords. I fixed the keywords, the tracking and the website.',
    industry: 'Home services',
    sector: 'Services',
    platforms: 'Google Ads · GA4 · Google Tag Manager',
    year: '2023–2024',
    highlight: '19% lower cost per lead and 40% more qualified leads, within about a month',
    seoTitle: 'Dubai Home Services Google Ads Case Study | ShahRukh Sulehry',
    seoDescription: 'How fixing keywords, tracking and the website gave a home maintenance company 19% lower cost per lead and 40% more qualified leads within about a month.',
    ogTitle: '19% lower cost per lead and 40% more qualified leads in about a month',
    ogDescription: "No GA4, broken tracking and broad match keywords. Here's what I fixed first.",
    eyebrow: 'Case study · Home services',
    snapshot: [
      { label: 'Client', value: 'A home maintenance company (name kept private)' },
      { label: 'Market', value: 'Dubai' },
      { label: 'Platforms', value: 'Google Ads, GA4, Google Tag Manager' },
      { label: 'Budget', value: '[NUMBER NEEDED: currency, a month]' },
      { label: 'My role', value: 'Freelance, Google Ads and tracking' },
      { label: 'Duration', value: '[DETAIL NEEDED: months], 2023–2024' },
    ],
    glance: [
      { label: 'Cost per lead', value: 'AED 178 → about AED 144 (19% lower)' },
      { label: 'Qualified leads', value: '40% more' },
      { label: 'Timeframe', value: 'Within about a month' },
    ],
    sections: [
      {
        heading: 'The problem',
        paragraphs: ["The company was paying for Google Ads but couldn't tell which ones brought work. Too much budget went on searches from people who were never going to book."],
      },
      {
        heading: 'What I found in the audit',
        bullets: [
          'GA4 had never been set up.',
          "Tracking was broken, so the leads Google reported couldn't be trusted.",
          'Much of the budget went on broad match keywords.',
          "The ads sent people to a weak website that didn't push them to call or enquire.",
        ],
      },
      {
        heading: 'What I changed',
        steps: [
          { title: 'Tracking', body: 'I set up GA4 from scratch and rebuilt tracking in Google Tag Manager, so every call and enquiry was measured.' },
          { title: 'Structure', body: 'I replaced broad match with keyword research based on search volume, then used phrase and exact match.' },
          { title: 'Website', body: 'I changed the website to focus on getting calls and enquiries. [DETAIL NEEDED: the main changes, for example click-to-call button, shorter form, service pages]' },
        ],
      },
    ],
    results: [
      { metric: 'Cost per lead', before: 'AED 178', after: 'About AED 144 (19% lower)' },
      { metric: 'Qualified leads a month', before: '[NUMBER NEEDED]', after: '40% more' },
      { metric: 'Timeframe', before: '', after: 'Within about a month' },
    ],
    measured: [
      'Lead: a call or enquiry form tracked in GA4.',
      'Qualified lead: [DEFINITION NEEDED: for example a real job request in the service area].',
      'Both compared to the month before the changes.',
    ],
    learned: 'Once every lead was measured, the numbers could be trusted. Then cutting the wrong searches lowered the cost of each lead and raised the quality.',
    cta: 'Is your Google Ads budget going to the wrong searches?',
    ctaText: "I'll look at your keywords and landing page in a 15-minute call.",
    moreLink: { label: 'Ads and tracking audit', href: '/#services' },
  },
  {
    // His own full-time role, so the company is named. Vincitore can be named (approved 4 Dec).
    slug: 'qemat-digital-function',
    metrics: ['+38% website traffic', '0 → 9,000 followers', 'Team of 4'],
    client: 'Qemat Al Ebdaa Real Estate',
    cardTag: 'Real estate · 2023–2025 · Full-time role',
    title: "Built a brokerage's marketing from zero: traffic up 38% in 4 months",
    summary: 'A brokerage with no digital marketing. I built the team, the website, the social channels and the paid campaigns, and led a team of 4.',
    industry: 'Real estate',
    sector: 'Real estate',
    platforms: '[ASK: platforms used at Qemat, e.g. Meta · Google Ads]',
    year: '2023–2025',
    highlight: 'Built the marketing function from zero. Website traffic up 38% in 4 months, social from 0 to 9,000 followers.',
    seoTitle: 'Real Estate Marketing Built From Zero, Dubai | ShahRukh Sulehry',
    seoDescription: 'How I built the digital marketing function at a Dubai brokerage from scratch: website traffic up 38% in 4 months, social from 0 to 9,000 followers, and a Top 5 broker ranking with Vincitore.',
    ogTitle: "Built a brokerage's marketing from zero: traffic up 38% in 4 months",
    ogDescription: 'No team, no tracked campaigns, no social presence. Then a team of 4, 9,000 followers and a Top 5 broker ranking with Vincitore.',
    eyebrow: 'Case study · Real estate · Dubai · Full-time role',
    snapshot: [
      { label: 'Company', value: 'Qemat Al Ebdaa Real Estate, a Dubai brokerage' },
      { label: 'Platforms', value: '[ASK: platforms used, e.g. Meta, Google Ads]' },
      { label: 'My role', value: 'Digital Marketing Manager, full-time, leading a team of 4' },
      { label: 'Duration', value: 'Mar 2023 – May 2025' },
    ],
    glance: [
      { label: 'Website traffic', value: 'Up 38% in 4 months' },
      { label: 'Social following', value: '0 → 9,000' },
      { label: 'Qualified lead rate', value: 'Held at 20–30%' },
      { label: 'Developer ranking', value: 'Top 5 broker with Vincitore' },
    ],
    sections: [
      {
        heading: 'The problem',
        paragraphs: ["The brokerage had no digital marketing at all. No team, no tracked campaigns and no social presence. Leads came from agents' own contacts."],
      },
      {
        heading: 'What I did',
        bullets: [
          'Built the digital marketing function from scratch and hired and led a team of 4.',
          'Rebuilt the website for enquiries and set up tracking. [ASK: what changed on the site]',
          'Started the social channels and grew them from 0 to 9,000 followers.',
          'Ran paid campaigns for off-plan launches. [ASK: platforms and one example]',
          'Set a qualified-lead rule with the sales team and reported against it.',
        ],
      },
      {
        heading: 'Tools',
        paragraphs: ['[ASK: e.g. Meta Ads · Google Ads · GA4 · Google Tag Manager · CRM name]'],
      },
    ],
    results: [
      { metric: 'Website traffic', before: '', after: 'Up 38% in 4 months' },
      { metric: 'Social followers', before: '', after: '0 → 9,000' },
      { metric: 'Qualified lead rate', before: '', after: '20–30%, held' },
      { metric: 'Developer ranking', before: '', after: 'Top 5 broker with Vincitore' },
    ],
    measured: [],
    learned: '',
    cta: 'Building a marketing function, or fixing one?',
    ctaText: '',
    moreLink: { label: 'More real estate work', href: '/real-estate' },
  },
  {
    // Client name kept private on purpose. Never add the client's name, budget or sign-up numbers.
    slug: 'global-summit-campaign',
    hidden: true, // off the Work cards and 'More work' until the summit report arrives
    client: 'Major international summit',
    cardTag: 'Events · 2026',
    title: 'Four audiences, four platforms, three months: a summit campaign run end to end',
    summary: 'Ads across Meta, LinkedIn, Google and TikTok for four audiences: visitors, delegates, students and officials. I planned, ran and reported every campaign.',
    industry: 'Events',
    sector: 'Events',
    platforms: 'Meta · LinkedIn · Google · TikTok',
    year: '2026',
    highlight: 'Four audiences, four platforms, one checked setup from ad to sign-up.',
    seoTitle: 'Summit Ad Campaign Case Study | ShahRukh Sulehry',
    seoDescription: 'How I planned, ran and reported a multi-platform ad campaign for a major international summit, across four audiences in three months.',
    ogTitle: 'A summit campaign across four audiences and four platforms',
    ogDescription: 'Meta, LinkedIn, Google and TikTok. Visitors, delegates, students and officials. Planned, run and reported end to end.',
    eyebrow: 'Case study · Events · Middle East · 2026',
    snapshot: [
      { label: 'Client', value: 'A major international summit (name kept private)' },
      { label: 'Market', value: 'Middle East, with international audiences' },
      { label: 'Platforms', value: 'Meta, LinkedIn, Google, TikTok' },
      { label: 'Budget', value: '[NUMBER NEEDED: AED range]' },
      { label: 'My role', value: 'Planning, daily management and reporting' },
      { label: 'Duration', value: '3-month run-up, 2026' },
    ],
    glance: [
      { label: 'Audiences', value: 'Visitors, delegates, students and officials' },
      { label: 'Goals', value: 'Sign-ups, plus awareness for awards, exhibitors and speakers' },
      { label: 'Result', value: '[NUMBER NEEDED]' },
    ],
    sections: [
      {
        heading: 'The brief',
        paragraphs: ['The summit needed sign-ups from four different audiences, plus awareness for its awards, exhibitors and speakers, in three months.'],
      },
      {
        heading: 'What I found in the audit',
        paragraphs: ['I checked the full path early, from ad to sign-up page to tracking, before money went out. [DETAIL NEEDED: one or two issues you found and fixed, for example a broken registration event]'],
      },
      {
        heading: 'What I did',
        steps: [
          { title: 'Tracking', body: 'I checked every step from ad to sign-up page and fixed issues before they cost money.' },
          { title: 'Structure', body: 'I planned a separate campaign for each audience and each goal, so every message reached the right people.' },
          { title: 'Daily management', body: 'I ran the campaigns day to day across several platforms at once.' },
          { title: 'Reporting', body: "I sent clear reports for every platform, in a format the team could use straight away. I checked platform numbers against the event's own registration records, so the reporting could be trusted." },
        ],
      },
    ],
    results: [
      { metric: 'Registrations', before: '', after: '[NUMBER NEEDED]' },
      { metric: 'Cost per registration', before: '', after: '[NUMBER NEEDED: AED]' },
      { metric: 'Audiences reached', before: '', after: '4' },
    ],
    measured: ["Registration: [DEFINITION NEEDED: completed sign-up in the event's own system, matched to platform data]"],
    learned: "Large campaigns with several audiences go wrong quietly. Checking the setup early, and checking platform numbers against the event's own records, is what keeps the budget honest.",
    cta: 'Running an event or a launch?',
    ctaText: "Tell me the date and the audiences. I'll tell you what it takes.",
  },
]

/** Case studies shown on the Work cards, 'More work' and the sitemap (hidden ones keep their page). */
export const visibleCases = caseStudies.filter((c) => !c.hidden)

/** True while a line still waits for a confirmation, a tool name or a number. Such lines are hidden. */
export const hasGap = (text: string) => /\[(?:CONFIRM|TOOL NEEDED|NUMBER NEEDED|DETAIL NEEDED|DEFINITION NEEDED|ASK)/.test(text)

/** Hides [NUMBER NEEDED: …], [DETAIL NEEDED: …] and [DEFINITION NEEDED: …] until real information is filled in. */
export const filled = (text: string) => {
  const t = text.replace(/\s*\[(?:(?:NUMBER|DETAIL|DEFINITION) NEEDED|ASK)[^\]]*\]\.?,?\s*/g, ' ').trim()
  return t.endsWith(':') ? '' : t // a label with nothing after it ("Qualified lead:") is hidden too
}
