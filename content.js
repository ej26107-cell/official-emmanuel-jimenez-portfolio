/* ==========================================================================
   EDIT YOUR CONTENT HERE. Everything on the site is generated from this file.
   - Add a project: copy one object in `projects`, give it a unique `id`.
   - Add a video: copy one object in `videos`. type: 'yt' | 'vimeo' | 'ig' | 'mp4'.
     Instagram has no public thumbnails: add poster: 'images/posters/<id>.webp' (a real frame)
     and the reel moves from the 'On Instagram' list into the 9:16 carousel.
     ratio: 'v' (9:16) or 'h' (16:9). `project` links it to a case study.
   - Images live in /images, videos in /videos. Paths are relative, lowercase.
   - Never invent numbers: metrics with value: null render as a marked placeholder.
   ========================================================================== */
window.SITE = {
  person: {
    name: 'Emmanuel Jimenez',
    positioning: 'Digital Storyteller | Video Producer | Creative Strategist',
    email: 'ej26107@gmail.com',
    linkedin: 'https://www.linkedin.com/in/emmanueljimene/',
    resume: 'files/Emmanuel-Jimenez-Resume.pdf',
    availability: 'Available for remote opportunities and Armenia-based roles.',
    socials: [
      ['Instagram', 'https://www.instagram.com/manveljan100/'],
      ['TikTok', 'https://www.tiktok.com/@emanjz23'],
      ['Flickr', 'https://flickr.com/photos/203393814@N06/albums/'],
      ['LinkedIn', 'https://www.linkedin.com/in/emmanueljimene/']
    ]
  },

  hero: {
    headline: 'Stories That Move People.',
    statement: 'I create visual stories that connect communities, inspire action, and make an impact.',
    poster: 'images/reel-poster.webp',
    // Background slideshow behind the headline (crossfades every few seconds; first slide only for reduced motion)
    slides: [
      { src: 'images/hero-slide-1.webp', pos: '50% 62%', alt: 'Emmanuel holding the flag of Panamá on a granite overlook in Yosemite' },
      { src: 'images/hero-slide-2.webp', pos: '38% 40%', alt: 'Portrait of Emmanuel in profile by the water' },
      { src: 'images/hero-slide-3.webp', pos: '45% 32%', alt: 'Childhood photo of Emmanuel in a Panamanian sombrero at a microphone' },
      { src: 'images/hero-slide-4.webp', pos: '45% 45%', alt: 'Emmanuel smiling with a Nikon camera outside a glass building' },
      { src: 'images/hero-slide-5.webp', pos: '50% 55%', alt: 'Camera on a tripod set up for an interview at NASA Langley Research Center' },
      { src: 'images/hero-slide-6.webp', pos: '40% 50%', alt: 'Emmanuel taking a selfie in front of a NASA hangar' },
      { src: 'images/hero-slide-7.webp', pos: '45% 45%', alt: 'Emmanuel standing in front of the NASA globe at Langley Research Center' },
      { src: 'images/hero-slide-8.webp', pos: '50% 30%', alt: 'Emmanuel running a road race in a green shirt, waving' },
      { src: 'images/hero-slide-9.webp', pos: '50% 55%', alt: 'Emmanuel with arms wide on a mountain overlook' },
      { src: 'images/hero-slide-10.webp', pos: '55% 35%', alt: 'Emmanuel beside a broadcast camera at a news event' }
    ],
    slideMs: 3800,
    bgVideo: null, // optional muted loop, e.g. 'videos/showreel-loop.mp4'
    reel: { type: 'yt', id: 'PDE1hsBPwm8', title: 'Showreel', length: '1:00', roles: 'Filming · Editing' }
  },

  orgs: ['Virginia Space Grant Consortium', '13News Now · WVEC', 'Old Dominion University', 'Operation Smile', 'VMASC', 'PanaHub USA'],

  projects: [
    {
      id: 'vsgc', name: 'Virginia Space Grant Consortium', sub: 'NASA-supported programs',
      category: 'STEM storytelling · Video production · Communications', years: '2024–present',
      role: 'Media Specialist and Website Support',
      summary: 'I produce the video, social and web content that helps Virginia students find VSGC programs — and coordinate the people who make it.',
      thumb: 'images/hero-nasa.webp', thumbPos: '50% 45%', preview: null,
      metrics: [['~40%', 'Follower growth'], ['~25%', 'Engagement growth']],
      links: [['vsgc.odu.edu', 'https://vsgc.odu.edu/'], ['Paving the Way', 'https://ej26107c740.myportfolio.com/nasa-vsgc-paving-the-way'], ['VASTS Academy recap', 'https://ej26107c740.myportfolio.com/nasa-vasts-academy-recap'], ['Gen Z recruitment reel', 'https://www.linkedin.com/feed/update/urn:li:activity:7458485879666364416']],
      story: 'VSGC runs NASA-supported scholarship, internship and academy programs for Virginia students. My audience is students and the people who influence where they apply.',
      challenge: 'The programs are competitive and worth applying to, but the social content spoke like an institution and the website buried each program under an org chart. Students needed to see themselves in the work, and find the right program fast.',
      myRole: 'I produce and edit the video, run program social on Instagram, Facebook and LinkedIn, and support the WordPress site. I direct a team of four interns, schedule and conduct 15+ interviews with subject-matter experts, and work with program staff on what each campaign needs to say.',
      process: 'Lead with people, not the program: a real engineer or student on camera instead of a mission statement. Cut in Premiere Pro and After Effects, sized for each platform, with the application link as the one action. On the site I added program overview pages for Virginia Space Coast Scholars and VASTS, daily-life and activities tabs, student-voice and alumni sections, and clearer calls to action — all within NASA partnership brand guidelines.',
      impact: 'About 40% follower growth and about 25% engagement growth across the program’s social channels. The video and web work supported VSGC’s recruitment campaigns.',
      lesson: 'People follow people. A student or engineer on camera did more for a program than any description of it.'
    },
    {
      id: 'panahub', name: 'PanaHub USA', sub: 'A digital platform I founded and built',
      category: 'Digital storytelling · Cultural media · Community', years: '2026',
      role: 'Founder',
      summary: 'I took PanaHub from an idea to a live platform: the brand, the website, the content, and the audience around it.',
      thumb: 'images/panahub-logo.webp', thumbFit: 'contain', preview: null,
      /* Showcase composition — add these real files to /images, then uncomment:
      showcase: { desktop: 'images/panahub-desktop.webp', mobile: 'images/panahub-mobile.webp', social: 'images/panahub-social.webp' }, */
      showcase: null,
      metrics: [['10K+', 'Followers'], ['1M', 'Views']],
      links: [['panahubusa.com', 'https://www.panahubusa.com/'], ['Instagram post', 'https://www.instagram.com/p/DdbbOYdyCvt/']],
      story: 'PanaHub USA is a digital platform I founded and run, live at panahubusa.com. It combines a website with social content and community outreach under one brand.',
      challenge: 'Start from nothing — no brand, no site, no audience, no content library — and end with a live platform people use. The work an agency would split across a team had to happen in sequence, without early decisions boxing in later ones.',
      myRole: 'Founder and sole operator. I named it, built the brand identity, designed and developed the website, produced the content, and ran audience growth and community outreach.',
      process: 'Brand first, so every later decision had something to answer to. Then structure before styling: what a visitor needs, in what order. I used an AI-assisted workflow (Claude, GitHub, Vercel, Supabase) to speed up design exploration and code; direction, structure, copy and judgment calls stayed with me.',
      impact: 'PanaHub has reached 10K+ followers and 1M views. One Instagram post (September 18) drew 5.1K likes, 80 comments, 378 reposts and 4.4K shares.',
      lesson: 'Settling the brand before the build gave every later choice a reference point, and made it faster to say no to ideas that did not fit.'
    },
    {
      id: 'tegna', name: '13News Now', sub: 'WVEC · ABC affiliate · TEGNA · Norfolk, Virginia',
      category: 'Journalism · Multimedia storytelling', years: '2023–24',
      role: 'Photojournalist and Video Editor',
      summary: 'A year shooting and editing local news to air deadlines — 300+ packages for broadcast and digital.',
      thumb: 'images/feat-tegna.webp', preview: null,
      metrics: [['300+', 'News packages']],
      links: [['More on-air segments', 'https://ej26107c740.myportfolio.com/abc-13-news']],
      story: 'Local news for Hampton Roads viewers, on air and online.',
      challenge: 'Air time does not move. Every package has to be shot, logged, cut and delivered to station standards inside a fixed window, with no second pass once it airs.',
      myRole: 'I shot in the field on Sony FS5 / FS7, edited segments and packages on Edius, and produced original stories for broadcast and digital alongside the station’s reporters.',
      process: 'Decide the story on location, not in the timeline. Shoot for the edit — the sequence, the sound, and the one shot the story cannot work without — so the cut is assembly, not rescue.',
      impact: '300+ broadcast and digital news packages, delivered to deadline.',
      lesson: 'If the first three seconds do not hold, nothing after them exists. That newsroom habit is why my social work opens the way it does.'
    },
    {
      id: 'manvel', name: 'Manvel Jan', sub: 'A Latino-American learning Armenian in public',
      category: 'Social media content · Audience growth', years: '2025–present',
      role: 'Content Creation and Production',
      summary: 'My own channel: language-learning and culture content for audiences across the Latino-American and Armenian communities.',
      thumb: 'images/feat-manvel.webp', preview: null,
      metrics: [['10K+', 'Followers in ~7 months']],
      links: [['@manveljan100 on Instagram', 'https://www.instagram.com/manveljan100/'], ['@emanjz23 on TikTok', 'https://www.tiktok.com/@emanjz23']],
      story: 'Short-form video on Instagram and TikTok about learning Armenian as a Spanish and English speaker — language, culture, food, and the Panamá-to-Armenia comparisons only I can make.',
      challenge: 'Build an audience with no crew, no budget and no existing following, in a niche where I am the outsider.',
      myRole: 'Everything: strategy, scripting, filming, hosting, editing, captions and community management. I also work with culturally aligned brands on collaborations.',
      process: 'Learn in public and let the audience be the teacher. Recurring formats so viewers know what they are coming back for, a hook in the first second, and a comment loop where corrections from Armenian viewers become the next video.',
      impact: '10K+ followers in about seven months, plus brand collaborations.',
      lesson: 'It taught me the difference between content that gets views and content that gets people to act — and it is where I test formats before using them for clients.'
    },
    {
      id: 'ltr', name: 'Love to Run Club', sub: 'Community running club',
      category: 'Community storytelling · Digital content', years: '2025–present',
      role: 'Brand Growth, Outreach and Community Engagement',
      summary: 'I run the club’s social media: weekly coverage of group runs and events, and the content calendar behind it.',
      thumb: null, thumbText: '@lovetorun.club', preview: null,
      coverEmbed: 'https://www.instagram.com/p/DZw_wsHhMK7/', // live Instagram post used as the card cover // add videos/lovetorun-event.mp4, then set preview
      metrics: [],
      deliverables: 'Weekly event coverage, monthly content calendars, a recruitment reel',
      links: [],
      story: 'Runners in the community — and people who have not joined a group run yet.',
      challenge: 'A run club grows by making strangers believe they would be welcome. A promo saying “join us” does not do that; showing what a Saturday actually feels like does.',
      myRole: 'I plan, shoot, edit and publish on Instagram, TikTok and Facebook, reply to DMs, comments and UGC within 24 hours, and coordinate partnerships with local fitness brands and influencers.',
      process: 'Cover it like an event, cut it like an invitation. Real faces, real pace, no voice-over. Plan the month around the local race calendar so content lands when people are deciding to sign up.',
      impact: 'A consistent weekly presence and a calendar that lines up with the local race season.',
      lesson: 'The energy of the group sells better than any voice-over — the edit’s job is to get out of its way.'
    },
    {
      id: 'smile', name: 'Operation Smile', sub: 'International Learning Center',
      category: 'Nonprofit · Human-centered storytelling', years: '2022–23',
      role: 'Marketing Intern',
      summary: 'Gathering first-person stories from visitors to Operation Smile’s International Learning Center and turning them into newsletter, intranet and social content.',
      thumb: 'images/feat-smile.webp', thumbFit: 'contain', preview: null,
      metrics: [],
      deliverables: 'Newsletter stories, consented guest testimonials, event photography',
      links: [],
      story: 'Content for ILC visitors, staff and supporters — the newsletter, intranet pages and ILC social channels.',
      challenge: 'Nonprofit storytelling has to move people without exploiting them. Every story started with a real person on a tour, and every one needed their consent.',
      myRole: 'I photographed tours and events, interviewed guests for quotes and testimonials, helped write newsletter articles, collected and filed consent forms, researched social trends and pulled analytics, and assisted with video editing and scripts.',
      process: 'Let the person be a person: ask open questions, get consent first, and let their own words carry the story instead of narration telling the viewer how to feel.',
      impact: 'A steady supply of consented, first-person stories the team could use across the newsletter, intranet and social.',
      lesson: 'Consent is not paperwork — it is what makes a story safe to tell, and it makes people more open on camera.'
    },
    {
      id: 'podcast', name: 'Podcast series', sub: 'Series title to be confirmed',
      category: 'Podcast production', years: '',
      role: 'Producer · Videographer · Editor',
      summary: 'Shot, edited, and produced this podcast series, bringing together filming, production coordination, and post-production to deliver the finished episodes.',
      thumb: 'yt:hu-pjHGAsdw', preview: null,
      metrics: [], deliverables: 'Finished podcast episodes',
      links: [],
      story: '', challenge: '',
      myRole: 'I shot, edited, and produced the series, from filming and production coordination through post-production.',
      process: '', impact: '', lesson: ''
    }
  ],

  lab: [
    { title: 'AI App Builder, Websites & Content Video Creation', text: 'Apps and websites built with an AI-assisted workflow — PanaHub USA and a children’s book publisher site — plus AI-assisted video edits in CapCut. Direction, structure and copy stay mine.', tools: 'Claude · GitHub · Vercel · Supabase · WordPress · CapCut AI', projects: ['panahub'], image: 'images/panahub-logo.webp' },
    { title: 'Video Production & Editing', text: 'Interviews, field shooting and editing — from same-day news packages to recruitment reels and podcast episodes.', tools: 'Premiere Pro · After Effects · Final Cut · Edius · Sony FS5/FS7', projects: ['tegna', 'vsgc', 'podcast'], image: 'images/reel-poster.webp' },
    { title: 'Documentary & Visual Storytelling', text: 'Event recaps and people-first profiles: a real engineer or student on camera instead of a mission statement.', tools: 'Interviews · Field production · Story structure', projects: ['vsgc', 'smile'], image: 'images/drone-day-poster.webp' },
    { title: 'Social Media & Digital Strategy', text: 'Recurring formats, a hook in the first second, captions on, cut for each platform — and community replies within a day.', tools: 'Instagram · TikTok · LinkedIn · Facebook · Hootsuite · Meta', projects: ['manvel', 'ltr', 'vsgc'], image: 'images/feat-manvel.webp' },
    { title: 'Photography & Multimedia', text: 'Events, portraits and documentary stills, digital and film.', tools: 'Event · Portrait · Documentary · Film', projects: ['vsgc', 'smile'], image: 'images/photo-1.webp' },
    { title: 'Motion Graphics', text: 'Titles and motion built in After Effects for VSGC program video, sized for each platform.', tools: 'After Effects', projects: ['vsgc'], image: null },
    { title: 'Creative Technology & Web Experiences', text: 'Brand identity, WordPress program pages for vsgc.odu.edu, and PanaHub USA — designed and built with an AI-assisted workflow.', tools: 'WordPress · Figma · Claude · GitHub · Vercel · Supabase', projects: ['panahub', 'vsgc'], image: null }
  ],
  labSlides: [
    { src: 'images/lab-slide-1.webp', alt: 'Studio portrait of Emmanuel smiling in a light blue polo' },
    { src: 'images/lab-slide-2.webp', alt: 'Emmanuel in the studio, hand on chin, smiling' },
    { src: 'images/lab-slide-3.webp', alt: 'Emmanuel in the studio, winking and pointing at the camera' }
  ],
  labNote: 'Behind all of it: briefs, shot lists, interview schedules, feedback rounds, stakeholder updates and handoffs — at VSGC I direct a team of four interns.',

  /* Beyond the Views. value: null = placeholder until you have a verified figure. */
  metrics: [
    { group: 'Website traffic', items: [
      { value: '+86%', label: 'Website users vs. previous 30 days (9,962 users)', source: 'VSGC · vsgc.odu.edu · 30 days to Oct 2, 2026' },
      { value: '+68%', label: 'Website sessions vs. previous 30 days (12,977 sessions)', source: 'VSGC · vsgc.odu.edu · 30 days to Oct 2, 2026' } ] },
    { group: 'LinkedIn reach', items: [
      { value: '27.9K', label: 'Impressions, Aug 14 – Sep 30, 2026 (+8.9%)', source: 'VSGC LinkedIn page' },
      { value: '9,009', label: 'Organic clicks in the same period', source: 'VSGC LinkedIn page' } ] },
    { group: 'Recruitment', items: [
      { value: '480', label: 'Unique QR-code scanners, Sep 8 – Oct 7, 2026', source: 'VSGC program QR codes' } ] },
    { group: 'Audience growth', items: [
      { value: '10K+', label: 'Followers', source: 'PanaHub USA' },
      { value: '10K+', label: 'Followers in about seven months', source: 'Manvel Jan' },
      { value: '~40%', label: 'Follower growth', source: 'VSGC social channels' } ] },
    { group: 'Video views', items: [
      { value: '1M', label: 'Views', source: 'PanaHub USA' } ] },
    { group: 'Social shares', items: [
      { value: '4.4K', label: 'Shares on one post', source: 'PanaHub USA · Instagram, Sept 18' } ] },
    { group: 'Campaign engagement', items: [
      { value: '~25%', label: 'Engagement growth', source: 'VSGC recruitment campaigns' } ] },
    { group: 'Community impact', items: [
      { value: null, label: 'Add a verified figure — e.g. event turnout or people reached', source: 'Love to Run Club / Operation Smile' } ] },
    { group: 'Production output', items: [
      { value: '300+', label: 'Broadcast and digital news packages', source: '13News Now' },
      { value: '15+', label: 'Subject-matter expert interviews', source: 'VSGC' } ] }
  ],

  filters: [['all', 'All'], ['social', 'Social'], ['campaign', 'Campaigns'], ['documentary', 'Documentary & events'], ['interview', 'Interviews'], ['news', 'News'], ['podcast', 'Podcast']],

  /* ======================= VIDEO GALLERY =======================
     One entry per video. Fields:
       title     — what the video is
       project   — case-study id it belongs to (or null)
       org       — organization / client shown on the card
       category  — one of the filter ids above (social, campaign, documentary, interview, news, podcast)
       format    — '9:16' (Reels/Shorts row) or '16:9' (landscape grid)
       poster    — thumbnail path, e.g. 'images/posters/manvel-armenian.webp'
                   (leave '' for YouTube to use YouTube's own thumbnail;
                    Instagram/Vimeo need a real screenshot — until then a labeled placeholder shows)
       url       — the original YouTube / Instagram / Vimeo / .mp4 link
       credits   — your roles on it
     YouTube, Vimeo and .mp4 play in the on-page player. Instagram opens in a new tab.
     ============================================================== */
  gallery: [
    // ---- 9:16 · Reels & Shorts
    { title: 'A day in the life: Chief Pilot', project: 'vsgc', org: 'VSGC', category: 'interview', format: '9:16', poster: '', url: 'https://youtube.com/shorts/yTTi_ejeO0s', credits: '' },
    { title: 'Aviation short — in the cockpit', project: 'vsgc', org: 'VSGC', category: 'social', format: '9:16', poster: '', url: 'https://youtube.com/shorts/jAdYlsKKhls', credits: '' },
    { title: 'Tyler Hutchison: engineer profile', project: 'vsgc', org: 'VSGC', category: 'interview', format: '9:16', poster: 'images/posters/vsgc-tyler-hutchison.webp', url: 'https://www.instagram.com/p/DBGz6UDNxCT/', credits: 'Interview · Filming · Editing' },
    { title: 'Learning Armenian as a Spanish speaker', project: 'manvel', org: 'Manvel Jan', category: 'social', format: '9:16', poster: 'images/posters/manvel-learning-armenian.webp', url: 'https://www.instagram.com/reel/DQw5MTekcks/', credits: 'Scripting · Filming · Hosting · Editing' },
    { caseRank: 3, title: 'NASA Academy', project: 'vsgc', org: 'VSGC', category: 'documentary', format: '9:16', poster: 'images/posters/vsgc-nasa-academy.webp', url: 'https://www.instagram.com/reel/DLatnBLPyQC/', credits: '' },
    { title: 'Armenian culture for Latino audiences', project: 'manvel', org: 'Manvel Jan', category: 'social', format: '9:16', poster: 'images/posters/manvel-armenian-culture.webp', url: 'https://www.instagram.com/reel/Dcrs8WDygtz/', credits: 'Scripting · Filming · Hosting · Editing' },
    { title: 'Armenian language tip', project: 'manvel', org: 'Manvel Jan', category: 'social', format: '9:16', poster: 'images/posters/manvel-language-tip.webp', url: 'https://www.instagram.com/reel/Dc9wqzEyhBH/', credits: 'Scripting · Filming · Hosting · Editing' },
    { caseRank: 1, title: 'Group run recruitment reel', project: 'ltr', org: 'Love to Run Club', category: 'campaign', format: '9:16', poster: 'images/posters/ltr-recruitment.webp', url: 'https://www.instagram.com/reel/Dau643lhpaR/', credits: 'Filming · Editing' },
    { title: 'Guest story for the ILC social channels', project: 'smile', org: 'Operation Smile', category: 'campaign', format: '9:16', poster: 'images/posters/smile-ilc-story.webp', url: 'https://www.instagram.com/reel/Cmeeurrr5Zj/', credits: 'Editing support' },
    { title: 'AI-assisted edit in CapCut', project: null, org: 'Personal', category: 'social', format: '9:16', poster: 'images/posters/capcut-ai-edit.webp', url: 'https://www.instagram.com/reel/DZn_YNsJjcm/', credits: 'Editing' },
    { title: 'PanaHub USA post — 4.4K shares', project: 'panahub', org: 'PanaHub USA', category: 'social', format: '9:16', poster: 'images/posters/panahub-post.webp', url: 'https://www.instagram.com/p/DdbbOYdyCvt/', credits: 'Content · Community' },
    // caseOnly: true = shown inside the case study only, not in the Motion gallery
    { caseRank: 1, title: 'VSGC Instagram carousel', project: 'vsgc', org: 'VSGC', category: 'social', format: '9:16', poster: '', url: 'https://www.instagram.com/p/DdoXrrVEciJ/', credits: '', caseOnly: true },
    { caseRank: 2, title: 'Love to Run Club on Instagram', project: 'ltr', org: 'Love to Run Club', category: 'campaign', format: '9:16', poster: '', url: 'https://www.instagram.com/p/DZw_wsHhMK7/', credits: '', caseOnly: true },
    { caseRank: 2, title: 'VSGC on Instagram — 02', project: 'vsgc', org: 'VSGC', category: 'social', format: '9:16', poster: '', url: 'https://www.instagram.com/p/DPWwWWGkajJ/', credits: '', caseOnly: true },
    { caseRank: 3, title: 'Love to Run Club on Instagram — 03', project: 'ltr', org: 'Love to Run Club', category: 'campaign', format: '9:16', poster: '', url: 'https://www.instagram.com/p/DYIu6gwGlcX/', credits: '', caseOnly: true },
    { title: 'PanaHub USA on Instagram — 02', project: 'panahub', org: 'PanaHub USA', category: 'social', format: '9:16', poster: '', url: 'https://www.instagram.com/p/DeFT7rLyn9O/', credits: '', caseOnly: true },
    { title: 'PanaHub USA on Instagram — 03', project: 'panahub', org: 'PanaHub USA', category: 'social', format: '9:16', poster: '', url: 'https://www.instagram.com/p/DfXBq23hxyv/', credits: '', caseOnly: true },
    { title: 'PanaHub USA on Instagram — 04', project: 'panahub', org: 'PanaHub USA', category: 'social', format: '9:16', poster: '', url: 'https://www.instagram.com/p/DdBeDbNSZBg/', credits: '', caseOnly: true },
    // ---- 16:9 · Interviews, documentaries, news, podcast
    { title: 'Showreel', project: null, org: 'Emmanuel Jimenez', category: 'documentary', format: '16:9', poster: 'images/reel-poster.webp', url: 'https://youtu.be/PDE1hsBPwm8', credits: 'Filming · Editing' },
    { title: 'Drone Day: STEM event recap', project: 'vsgc', org: 'VSGC', category: 'documentary', format: '16:9', poster: 'images/drone-day-poster.webp', url: 'https://youtu.be/upbBS0u--pA', credits: 'Filming · Editing' },
    { title: 'Aired local news segment', project: 'tegna', org: '13News Now', category: 'news', format: '16:9', poster: '', url: 'https://youtu.be/hcepfFBuhtI', credits: 'Filming · Editing' },
    { title: 'Edited news package', project: 'tegna', org: '13News Now', category: 'news', format: '16:9', poster: '', url: 'https://youtu.be/lciCGKC5Rzw', credits: 'Editing' },
    { title: 'Podcast series — episode', project: 'podcast', org: 'Podcast series', category: 'podcast', format: '16:9', poster: '', url: 'https://www.youtube.com/watch?v=hu-pjHGAsdw&t=9s', credits: 'Producer · Videographer · Editor' },
    { title: 'Podcast series — episode', project: 'podcast', org: 'Podcast series', category: 'podcast', format: '16:9', poster: '', url: 'https://www.youtube.com/watch?v=FsiPImnQeXs&t=221s', credits: 'Producer · Videographer · Editor' }
  ],

  /* ======================= PHOTO MANIFEST =======================
     Every still image on the site. project = case-study id it appears in (null = Media Lab only).
     verify: true = attribution still needs your confirmation.
     ============================================================== */
  photos: [
    { src: 'images/photo-1.webp', project: 'vsgc', verify: true, alt: 'Two students in blue lab gloves measuring liquid with pipettes during a STEM summer program' },
    { src: 'images/photo-2.webp', project: 'vsgc', verify: true, alt: 'Group portrait of program participants in front of a NASA logo on a brick wall' },
    { src: 'images/photo-3.webp', project: null, alt: 'Three attendees smiling together at a conference networking reception' },
    { src: 'images/photo-4.webp', project: 'vsgc', verify: true, alt: 'Close-up of hands holding a drone remote controller outdoors' },
    { src: 'images/photo-5.webp', project: 'vsgc', verify: true, alt: 'Three students in program polo shirts making peace signs at a summer academy' },
    { src: 'images/photo-6.webp', project: 'vsgc', verify: true, alt: 'A student smiling while building a paper tower during a team design challenge' }
  ],

  about: {
    portrait: 'images/about-portrait.webp',
    heading: 'Cameras were my entry point. Storytelling became the job.',
    paragraphs: [
      'I started by learning to shoot. I stayed for the part that decides whether anything lands: the idea, the first second, and knowing who’s watching.',
      'Born in Panamá, raised in the United States, based in Virginia. I’ve cut local news to air deadlines at 13News Now, produced recruitment video for the Virginia Space Grant Consortium, gathered guest stories for Operation Smile, and covered campus events at Old Dominion University.',
      'Production is half the job. The other half is briefs, shot lists, interview schedules, feedback rounds and handoffs — so the work ships on time and says what it needs to say.',
      'My own channel, Manvel Jan, is where I test formats before I pitch them — in English, Spanish, and the Armenian I’m learning.'
    ],
    languages: [['English', 'Fluent'], ['Español', 'Fluent'], ['Հայերեն · Armenian', 'Learning']],
    experience: [
      ['2026', 'Founder', 'PanaHub USA'],
      ['2025–', 'Content Creation and Production', 'Manvel Jan'],
      ['2025–', 'Brand Growth, Outreach and Community Engagement', 'Love to Run Club'],
      ['2024–', 'Media Specialist and Website Support', 'Virginia Space Grant Consortium'],
      ['2023–24', 'Photojournalist and Video Editor', '13News Now (WVEC)'],
      ['2022–23', 'Marketing Intern', 'Operation Smile']
    ]
  },

  /* Full archive — every link from the previous site. */
  archive: [
    ['Tyler Hutchison reel', 'VSGC · 2025', 'https://www.instagram.com/reel/DBGz6UDNxCT/'],
    ['Gen Z recruitment reel', 'VSGC · 2025', 'https://www.linkedin.com/feed/update/urn:li:activity:7458485879666364416'],
    ['Mr. Shawarma commercial', 'Direction · 2026', 'https://ej26107c740.myportfolio.com/commercial-shoot-mr-shawarma'],
    ['VSGC — videography set', 'Videography · 2025', 'https://ej26107c740.myportfolio.com/videographyediting-2'],
    ['Paving the Way', 'Field production · VSGC · 2024', 'https://ej26107c740.myportfolio.com/nasa-vsgc-paving-the-way'],
    ['13News Now — aired segment', 'Editing · 2024', 'https://youtu.be/hcepfFBuhtI'],
    ['13News Now — news package', 'Editing · 2024', 'https://youtu.be/lciCGKC5Rzw'],
    ['13News Now — on-air segments', 'Editing · 2024', 'https://ej26107c740.myportfolio.com/abc-13-news'],
    ['VASTS Academy — full recap', 'Editing · VSGC · 2025', 'https://ej26107c740.myportfolio.com/nasa-vasts-academy-recap'],
    ['VASTS Academy recap reel', 'Editing · VSGC · 2025', 'https://ej26107c740.myportfolio.com/nasa-academy-recap-reel'],
    ['Drone Day — STEM event recap', 'Video · VSGC', 'https://youtu.be/upbBS0u--pA'],
    ['Podcast series — episode', 'Podcast', 'https://www.youtube.com/watch?v=hu-pjHGAsdw&t=9s'],
    ['Podcast series — episode', 'Podcast', 'https://www.youtube.com/watch?v=FsiPImnQeXs&t=221s'],
    ['Operation Smile campaign', 'Social · 2023', 'https://www.instagram.com/reel/Cmeeurrr5Zj/'],
    ['Love to Run Club — recruitment event', 'Event · 2026', 'https://www.instagram.com/reel/Dau643lhpaR/'],
    ['VSGC Summer Program call', 'LinkedIn · 2026', 'https://www.linkedin.com/posts/virginia-space-grant-consortium_applications-are-now-open-for-the-vsgc-summer-activity-7495842900665155584-JlgZ'],
    ['“Mic check” — behind the scenes', 'LinkedIn · 2026', 'https://www.linkedin.com/posts/virginia-space-grant-consortium_mic-check-mic-check-am-i-doing-this-right-activity-7458485879666364416-dnTT'],
    ['VSGC feed post — spring campaign', 'LinkedIn · 2026', 'https://www.linkedin.com/feed/update/urn:li:activity:7491508117155909632'],
    ['VSGC feed post — program spotlight', 'LinkedIn · 2026', 'https://www.linkedin.com/feed/update/urn:li:activity:7486504678885662720'],
    ['LinkedIn marketing', 'Marketing · ODU · 2025', 'https://www.linkedin.com/posts/virginia-space-grant-consortium_looking-for-a-paid-stem-internship-this-activity-7264345360452534272-H2AN'],
    ['YouTube Short — 01', 'YouTube · 2026', 'https://youtube.com/shorts/jAdYlsKKhls'],
    ['YouTube Short — 02', 'YouTube · 2026', 'https://youtube.com/shorts/yTTi_ejeO0s'],
    ['YouTube video', 'YouTube · 2026', 'https://youtu.be/mYvVR_SeZ5I'],
    ['Instagram post — 01', 'Instagram · 2026', 'https://www.instagram.com/p/DcOYHW5gBVH/'],
    ['Instagram carousel — 02', 'Instagram · 2026', 'https://www.instagram.com/p/Db-1M3eDfc0/'],
    ['Instagram carousel — 03', 'Instagram · 2026', 'https://www.instagram.com/p/DYE68wOkbBs/'],
    ['Instagram reel — 04', 'Instagram · 2026', 'https://www.instagram.com/reel/DWq3DVpgCUi/'],
    ['Instagram post — 05', 'Instagram · 2025', 'https://www.instagram.com/p/DP1l-bGjQQP/'],
    ['Instagram reel — 07', 'Instagram · 2026', 'https://www.instagram.com/reel/DZw_wsHhMK7/'],
    ['Instagram post — 08', 'Instagram · 2026', 'https://www.instagram.com/p/DXsnz1BjIPG/'],
    ['Instagram reel — 09', 'Instagram · 2026', 'https://www.instagram.com/reel/DGBGqQdsId-/'],
    ['Instagram reel — 13', 'Instagram · 2025', 'https://www.instagram.com/reel/DSYBbPZDz9E/'],
    ['Instagram carousel — 14', 'Instagram · 2026', 'https://www.instagram.com/p/DboI5IIkW9O/'],
    ['VSGC website contributions', 'UX · 2024–25', 'https://vsgc.odu.edu/'],
    ['Children’s book publisher site', 'Web design · 2025', 'https://www.curiousmindsexplorerspublishing.com/'],
    ['PanaHub USA', 'Web · 2026', 'https://www.panahubusa.com/'],
    ['AI-assisted edit in CapCut — 01', 'AI · Editing · 2026', 'https://www.instagram.com/reel/DZn_YNsJjcm/'],
    ['AI-assisted edit in CapCut — 02', 'AI · Editing · 2026', 'https://www.instagram.com/reel/DZ5zCiFpegh/'],
    ['AI-assisted edit in CapCut — 03', 'AI · Editing · 2026', 'https://www.instagram.com/reel/DXU7BYOiTjV/'],
    ['Photography — 2025', 'Photography', 'https://ej26107c740.myportfolio.com/photography-2'],
    ['Disposable camera series', 'Photography', 'https://ej26107c740.myportfolio.com/disposable-camera']
  ]
};
