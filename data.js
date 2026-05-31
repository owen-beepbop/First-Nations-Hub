const sources = [
  {
    name: 'Australian Government Department of Education — international education data',
    url: 'https://www.education.gov.au/international-education-data-and-research',
    use: 'Australia demand, enrolments, commencements, offshore delivery context, and market pipeline checks.'
  },
  {
    name: 'UNESCO Institute for Statistics — international student mobility',
    url: 'https://uis.unesco.org/node/3079623',
    use: 'Outbound mobility definitions and degree-mobile student comparisons by country.'
  },
  {
    name: 'World Bank DataBank — education and macro indicators',
    url: 'https://databank.worldbank.org/source/world-development-indicators',
    use: 'Tertiary enrolment, GDP per capita, population, and demographic demand indicators.'
  },
  {
    name: 'Times Higher Education World University Rankings 2026',
    url: 'https://www.timeshighereducation.com/world-university-rankings/latest/world-ranking',
    use: 'Global reputation proxy and institution quality triangulation.'
  },
  {
    name: 'University of Melbourne — global engagement priorities',
    url: 'https://about.unimelb.edu.au/priorities-and-partnerships/global/global-engagement',
    use: 'Strategic fit with Melbourne country engagement plans for China, India, and Indonesia.'
  },
  {
    name: 'University of Melbourne — joint PhDs and international research training groups',
    url: 'https://study.unimelb.edu.au/how-to-apply/graduate-research/joint-phds',
    use: 'Existing Melbourne model for jointly awarded research degrees and cohort-based partnerships.'
  },
  {
    name: 'University of Melbourne — Shoolini dual-degree partnership announcement',
    url: 'https://www.unimelb.edu.au/newsroom/news/2023/june/new-university-partnership-with-shoolini-university-to-provide-indian-students-more-pathways-to-global-education',
    use: 'Benchmark for Indian dual-degree pathway design and partner maturity.'
  }
];

const markets = [
  { country: 'India', score: 91, risk: 42, demand: 'Very high outbound demand; premium partner pipeline already proven.', signals: ['Large Australia pipeline', 'NEP internationalisation reforms', 'Existing Melbourne dual-degree precedent'], models: ['Dual degree', 'Structured transfer', 'Articulation'] },
  { country: 'Indonesia', score: 86, risk: 36, demand: 'High strategic fit and under-penetrated demand near Melbourne time zone.', signals: ['Melbourne engagement plan', 'Growing tertiary participation', 'Australian policy priority'], models: ['Structured transfer', 'Joint degree', 'Articulation'] },
  { country: 'Vietnam', score: 82, risk: 39, demand: 'Strong household willingness to invest and pathway appetite.', signals: ['Top Australia source market', 'High STEM/business demand', 'Private-public partner mix'], models: ['Articulation', 'Structured transfer', 'Dual degree'] },
  { country: 'China', score: 78, risk: 58, demand: 'Scale remains unmatched but geopolitical and concentration risk are material.', signals: ['Largest global outbound market', 'Elite research partners', 'Policy sensitivity'], models: ['Joint institute', 'Joint degree', 'Dual degree'] },
  { country: 'Malaysia', score: 74, risk: 31, demand: 'Mature TNE market with strong English-medium foundations.', signals: ['Established branch-campus ecosystem', 'High-quality public universities', 'Regional hub potential'], models: ['Dual degree', 'Articulation', 'Joint institute'] },
  { country: 'Singapore', score: 72, risk: 22, demand: 'Low-risk premium collaboration market; less volume but high strategic value.', signals: ['Elite institutions', 'Research and executive education demand', 'High cost base'], models: ['Joint degree', 'Dual degree'] },
  { country: 'Thailand', score: 66, risk: 37, demand: 'Selective opportunity in health, sustainability, and tourism-adjacent fields.', signals: ['Regional hub ambitions', 'Ageing society creates health demand', 'Moderate outbound mobility'], models: ['Articulation', 'Structured transfer'] },
  { country: 'Philippines', score: 64, risk: 44, demand: 'English-ready market with demand but affordability constraints.', signals: ['Growing Australia source market', 'English medium', 'Price sensitivity'], models: ['Articulation', 'Structured transfer'] },
  { country: 'South Korea', score: 61, risk: 33, demand: 'High-quality partners but demographic contraction limits scale.', signals: ['Strong universities', 'Low youth growth', 'Research complementarity'], models: ['Joint degree', 'Dual degree'] },
  { country: 'Japan', score: 59, risk: 29, demand: 'Strong institutional quality; scale depends on targeted mobility design.', signals: ['Excellent universities', 'Demographic headwinds', 'Government globalisation programs'], models: ['Joint degree', 'Dual degree'] }
];

const institutions = [
  { name: 'Indian Institute of Technology Madras', country: 'India', score: 94, rankBand: 'Top-tier national institute', models: ['Dual degree', 'Joint degree'], disciplines: ['Engineering', 'Computer science', 'Climate technology'], rationale: 'High brand, selective STEM depth, and strong fit for premium 2+2 or 3+1+1 pathways.' },
  { name: 'Indian Institute of Science', country: 'India', score: 92, rankBand: 'Research-intensive elite', models: ['Joint degree', 'Joint PhD'], disciplines: ['Biomedicine', 'AI', 'Sustainability'], rationale: 'Best for research-linked postgraduate and doctoral pathways rather than high-volume undergraduate transfer.' },
  { name: 'Universitas Indonesia', country: 'Indonesia', score: 90, rankBand: 'National flagship', models: ['Structured transfer', 'Joint degree'], disciplines: ['Public health', 'Business analytics', 'Urban planning'], rationale: 'Flagship partner profile, government adjacency, and market-making value for Indonesia.' },
  { name: 'Institut Teknologi Bandung', country: 'Indonesia', score: 89, rankBand: 'STEM flagship', models: ['Structured transfer', 'Dual degree'], disciplines: ['Engineering', 'Energy transition', 'Data science'], rationale: 'Compelling technical complementarity for engineering transfer and sustainability institutes.' },
  { name: 'Vietnam National University, Hanoi', country: 'Vietnam', score: 86, rankBand: 'National university', models: ['Articulation', 'Structured transfer'], disciplines: ['Computer science', 'Education', 'Public policy'], rationale: 'Strong articulation candidate with government-facing visibility and scalable student demand.' },
  { name: 'Fudan University', country: 'China', score: 84, rankBand: 'Global top-tier', models: ['Joint institute', 'Joint degree'], disciplines: ['Business', 'Public health', 'Data science'], rationale: 'High-quality but high-governance model; suitable only with deep risk controls and executive sponsorship.' },
  { name: 'University of Malaya', country: 'Malaysia', score: 83, rankBand: 'Regional flagship', models: ['Dual degree', 'Articulation'], disciplines: ['Medicine-adjacent health', 'Law', 'Engineering'], rationale: 'Mature TNE setting and English-medium capability reduce implementation friction.' },
  { name: 'National University of Singapore', country: 'Singapore', score: 82, rankBand: 'Global top-tier', models: ['Joint degree', 'Executive pathway'], disciplines: ['Biomedicine', 'AI governance', 'Finance'], rationale: 'Best for prestige collaboration, executive education, and research-linked selective cohorts.' },
  { name: 'Chulalongkorn University', country: 'Thailand', score: 76, rankBand: 'National flagship', models: ['Articulation', 'Joint degree'], disciplines: ['Public health', 'Sustainability', 'Business'], rationale: 'Good selective partner for Southeast Asia health and sustainability portfolio options.' },
  { name: 'Ateneo de Manila University', country: 'Philippines', score: 71, rankBand: 'High-quality private', models: ['Articulation', 'Structured transfer'], disciplines: ['Education', 'Business', 'Public policy'], rationale: 'English-medium and mission-aligned; affordability and scholarship design need attention.' }
];

const disciplines = [
  { name: 'Engineering and energy transition', score: 93, bestModels: ['Dual degree', 'Structured transfer'], why: 'Large STEM demand, clean-energy labour need, and strong offshore first-two-years curriculum mapping.' },
  { name: 'Computer science, AI, and data science', score: 92, bestModels: ['Structured transfer', 'Joint degree'], why: 'High student demand and employer relevance; quality assurance must cover assessment security and capstone standards.' },
  { name: 'Public health and biomedical sciences', score: 88, bestModels: ['Joint degree', 'Joint institute'], why: 'Strong research linkage and regional need; requires careful clinical, lab, and ethics governance.' },
  { name: 'Business analytics and sustainable finance', score: 84, bestModels: ['Articulation', 'Dual degree'], why: 'Scalable demand with manageable delivery risk; differentiate with Melbourne analytics and ESG strengths.' },
  { name: 'Education and learning design', score: 79, bestModels: ['Articulation', 'Structured transfer'], why: 'Capacity-building fit for governments and partners; regulatory recognition must be checked market by market.' },
  { name: 'Law, governance, and public policy', score: 72, bestModels: ['Joint degree', 'Executive pathway'], why: 'Prestige collaboration opportunity but lower volume and jurisdiction-specific curriculum constraints.' }
];

const initialPortfolio = [
  { id: 1, title: 'India premium STEM dual-degree corridor', market: 'India', partner: 'IIT Madras + selective private partners', model: 'Dual degree', discipline: 'Engineering and AI', priority: 'High', stage: 'Business case', owner: 'ChPVC Global', notes: 'Anchor one premium research-led partner and one scalable teaching partner; design scholarships for diversity.' },
  { id: 2, title: 'Indonesia structured transfer framework', market: 'Indonesia', partner: 'Universitas Indonesia / ITB', model: 'Structured transfer', discipline: 'Engineering, public health, urban planning', priority: 'High', stage: 'Partner discovery', owner: 'Global Partnerships', notes: 'Start with 2+2 undergraduate and 1+1 masters pilots; align with Melbourne Indonesia engagement plan.' },
  { id: 3, title: 'Vietnam articulation ladder', market: 'Vietnam', partner: 'VNU Hanoi + high-quality private providers', model: 'Articulation', discipline: 'Computer science and business analytics', priority: 'Medium', stage: 'Curriculum mapping', owner: 'Faculty leads', notes: 'Build low-risk credit pathway first; test conversion before dual-award expansion.' },
  { id: 4, title: 'China selective joint institute option', market: 'China', partner: 'Fudan-style global top-tier partner', model: 'Joint institute', discipline: 'Public health and data science', priority: 'Watch', stage: 'Risk review', owner: 'Provost', notes: 'Proceed only if academic governance, approvals, data rules, and enrolment sensitivity thresholds are met.' },
  { id: 5, title: 'Malaysia regional hub articulation', market: 'Malaysia', partner: 'University of Malaya', model: 'Articulation', discipline: 'Health, law, engineering', priority: 'Medium', stage: 'Concept', owner: 'Regional director', notes: 'Use mature TNE ecosystem to diversify Southeast Asian pipeline with lower delivery risk.' }
];
