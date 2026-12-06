// All site copy lives here, so text can be edited without touching components.

export const contact = {
  name: 'Hidayat Ullah Khan',
  email: 'hidayatkhanofficial73@gmail.com',
  phone: '+966 543 513 995',
  phoneHref: 'tel:+966543513995',
  linkedin: 'https://www.linkedin.com/in/hidayatullahkhandigitalmarketing',
  location: 'Riyadh, Saudi Arabia',
  portfolioPdf: './Hidayat-Ullah-Khan-Portfolio.pdf',
}

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Results', href: '#results' },
  { label: 'About', href: '#about' },
]

export const hero = {
  label: 'Digital Marketing · E-Commerce · SEO',
  first: 'Hidayat',
  last: 'Khan',
  statement:
    'I drive measurable business growth through data-driven marketing: performance ads, SEO and conversion optimisation.',
}

export const marquee = [
  'Google Ads',
  'Meta Ads',
  'TikTok Ads',
  'Snapchat Ads',
  'LinkedIn Ads',
  'GA4',
  'Ahrefs',
  'SEMrush',
  'HubSpot',
  'Shopify',
  'Amazon Seller Central',
  'Booking.com',
]

export const services = [
  {
    index: '01',
    title: 'Performance Marketing',
    body: 'Google Search, Shopping, Display and YouTube, plus Meta, TikTok, Snapchat and LinkedIn. Bid strategy, budget allocation and scaling, all built around ROAS.',
    link: { label: 'See case studies', href: '#work' },
  },
  {
    index: '02',
    title: 'SEO & CRO',
    body: 'Technical audits, on-page and schema markup, Core Web Vitals and content gaps, then A/B-tested landing pages that turn the extra traffic into sales.',
    link: { label: 'See the results', href: '#results' },
  },
  {
    index: '03',
    title: 'Analytics & Reporting',
    body: 'GA4, KPI dashboards, customer segmentation, competitive analysis and market research, so every budget decision is backed by data.',
    link: { label: 'See the toolkit', href: '#toolkit' },
  },
]

export type CaseStudy = {
  title: string
  line: string
  venue: string
  metric: string
  metricLabel: string
  problem: string
  strategy: string[]
  results: string[]
  tools: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    title: 'Direct Bookings for a Makkah Hotel',
    line: 'Cutting dependence on high-commission OTAs with Umrah-focused search, paid and bilingual content.',
    venue: 'Hospitality · Makkah, KSA',
    metric: '+20%',
    metricLabel: 'direct booking revenue',
    problem: 'High dependency on OTA platforms and low direct bookings.',
    strategy: [
      'SEO optimisation for Google Business Profile',
      'Targeted paid campaigns for the Umrah audience',
      'Multi-language content (Arabic + English)',
    ],
    results: [
      'Increased direct booking revenue by 20%',
      'Improved search visibility and rankings',
      'Reduced reliance on high-commission OTA platforms',
    ],
    tools: ['Ahrefs', 'Google Ads', 'TikTok Ads', 'GA4'],
  },
  {
    title: 'E-commerce Revenue Scaling',
    line: 'Integrated SEO, Google Ads, CRO and email to fix low ROI and a high cost of acquisition.',
    venue: 'E-commerce · USA',
    metric: '4x',
    metricLabel: 'return on ad spend',
    problem: 'Low ROI and high customer acquisition cost.',
    strategy: [
      'Integrated SEO + Google Ads strategy',
      'Conversion rate optimisation for product pages',
      'Email marketing',
    ],
    results: [
      'Achieved 4x ROAS',
      'Increased revenue and visibility by 20% within 12 months',
      'Reduced CAC by 18%',
    ],
    tools: ['Ahrefs', 'Google Ads', 'Meta Ads', 'GA4', 'HubSpot'],
  },
  {
    title: 'Organic Growth & SEO',
    line: 'Technical SEO, structured data and a keyword-led content strategy to lift low organic visibility.',
    venue: 'SEO · Organic search',
    metric: '+35%',
    metricLabel: 'organic traffic',
    problem: 'Low organic visibility and traffic.',
    strategy: [
      'Technical SEO optimisation',
      'On-page SEO + structured data implementation',
      'Keyword strategy and content optimisation',
    ],
    results: [
      'Increased organic traffic by 35%',
      'Improved search rankings across key categories',
      'Enhanced website performance and indexing',
    ],
    tools: ['Ahrefs', 'AI-assisted topical SEO', 'GA4', 'Google Search Console'],
  },
  {
    title: 'Retail Growth in Qatar',
    line: 'Multi-channel social campaigns and Ramadan and Eid promotions for a brand with a weak digital presence.',
    venue: 'Retail · Qatar',
    metric: '+40%',
    metricLabel: 'social followers',
    problem: 'Low engagement and weak digital presence.',
    strategy: [
      'Multi-channel social media campaigns',
      'Seasonal promotions (Ramadan, Eid)',
      'Content marketing strategy',
    ],
    results: [
      'Increased social media followers by 40%',
      'Improved engagement rate by 33%',
      'Strengthened brand visibility across platforms',
    ],
    tools: ['Google Ads', 'Meta Ads', 'AI for A+ content', 'GA4', 'Google Search Console'],
  },
]

export type Highlight = {
  client: string
  when: string
  result: string
  figure: string
  figureLabel: string
  icon: 'hotel' | 'bag' | 'store' | 'users'
}

export const highlights: Highlight[] = [
  {
    client: 'Jar Al Bait Hotel',
    when: 'Ramadan season 2026',
    result:
      'Ramadan Umrah-segment campaigns on Google and Meta kept the hotel full through peak religious travel while cutting OTA commission dependency.',
    figure: 'Full',
    figureLabel: 'occupancy through peak season',
    icon: 'hotel',
  },
  {
    client: 'Uniform & Accessories Warehouse',
    when: 'Year-round 2023',
    result:
      'Google Shopping and Meta Dynamic Ads sustained 4x+ ROAS over 12 months, optimised continuously through GA4 insights and A/B testing.',
    figure: '4x+',
    figureLabel: 'ROAS for 12 months',
    icon: 'bag',
  },
  {
    client: 'Al Baladi Supermarkets',
    when: 'Ramadan 2022',
    result:
      'Ramadan, Eid and Qatar National Day campaigns drove the highest engagement and conversion periods of the year.',
    figure: '3',
    figureLabel: 'seasonal campaigns: Ramadan, Eid, National Day',
    icon: 'store',
  },
  {
    client: 'Talent House Agency, Dubai',
    when: 'Multi-client 2020',
    result:
      'Managed 8+ UAE client accounts across F&B, retail and lifestyle. Delivered on time and within budget, with 85%+ client retention.',
    figure: '85%+',
    figureLabel: 'client retention',
    icon: 'users',
  },
]

export const toolkit = [
  { category: 'Paid ads', tools: 'Google Ads, Meta Ads, TikTok Ads, Snapchat Ads, LinkedIn Ads' },
  { category: 'Analytics', tools: 'GA4, Search Console, SEMrush, Ahrefs, Moz' },
  { category: 'SEO', tools: 'Screaming Frog, SurferSEO, Optimizely, Core Web Vitals' },
  { category: 'CRM', tools: 'HubSpot, ActiveCampaign' },
  { category: 'E-commerce', tools: 'Shopify, WooCommerce, Amazon Seller Central, Magento' },
  { category: 'Social', tools: 'Creator Studio, TikTok Ads Manager' },
  { category: 'Design', tools: 'Canva, Figma, WordPress' },
  { category: 'OTA / listings', tools: 'Booking.com, Agoda, Almosafer, Google Business Profile' },
]

export const numbers = [
  { value: '4x+', label: 'ROAS across Google & Meta campaigns' },
  { value: '20%', label: 'Revenue growth in hospitality & e-commerce' },
  { value: '35%', label: 'Organic search visibility uplift' },
  { value: '18%', label: 'Lower customer acquisition cost' },
  { value: '40%', label: 'Social media follower growth' },
  { value: '25%', label: 'Organic traffic increase in 6 months' },
]

export const statement = {
  quote: 'From strategy to results: digital marketing that delivers.',
  by: 'Hidayat Ullah Khan',
  role: '7+ years · Saudi Arabia, Qatar, UAE & USA',
}

export const bio = {
  paragraphs: [
    "I'm a results-driven digital marketer with 7+ years of experience scaling brands across Saudi Arabia, Qatar, the UAE and the USA. My strength is translating business goals into paid and organic strategies that deliver measurable revenue and online presence.",
    "I've driven 20% visibility growth in hospitality, achieved 4x ROAS in e-commerce and grown social communities by 40% in retail, all while navigating the cultural nuances of GCC markets.",
    'As a bilingual professional (English and Arabic), I bridge global best practices with local market intelligence to produce paid and organic campaigns that genuinely resonate with Saudi and GCC audiences.',
  ],
  languages: 'English (fluent) · Arabic (conversational) · Urdu & Pashto (native)',
  industries: [
    {
      name: 'Hospitality',
      points: ['Umrah & Ramadan seasonal marketing', 'OTA optimisation', 'Direct booking growth', 'Makkah hotel market'],
    },
    {
      name: 'E-commerce',
      points: ['B2B / B2C product marketing', 'Google Shopping', 'Amazon Seller Central', '200+ product pages optimised'],
    },
    {
      name: 'Retail',
      points: ['Supermarket omnichannel', 'Ramadan, Eid & National Day', 'GCC consumer behaviour', 'Inventory-aligned marketing'],
    },
  ],
}

export const booking = {
  heading: "Let's grow your brand.",
  body: 'Tell me about your business, your market (Saudi Arabia, the GCC or further), the channels you run today, your monthly budget, and the one number you most want to move. That last one is the most useful thing you can include.',
  note: 'Based in Riyadh. Working with brands across Saudi Arabia, the GCC and the USA, in English and Arabic.',
}
