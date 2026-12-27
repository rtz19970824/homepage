export interface ExperienceItem {
  period: string;
  organization: string;
  role: string;
  location: string;
  note?: string;
}

export interface EducationItem {
  period: string;
  institution: string;
  degree: string;
  location: string;
  note?: string;
}

export interface ServiceItem {
  role: string;
  venues: string;
}

export const PROFILE = {
  name: 'Tongzheng Ren',
  title: 'Research Scientist, Google DeepMind',
  location: 'Mountain View, CA',
  emails: [
    { label: 'Personal', address: 'rtz19970824@gmail.com' },
    { label: 'Work', address: 'tongzheng@google.com' },
  ] as const,
  scholarUrl: 'https://scholar.google.com/citations?user=VgNDYeYAAAAJ&hl=en&oi=ao',
  linkedinUrl: 'https://www.linkedin.com/in/tongzheng-ren-2269b2103/',
  xUrl: 'https://x.com/rtz19970824',
  xHandle: '@rtz19970824',
  bioShort:
    'I am a Research Scientist at Google DeepMind in Mountain View, California, where I am currently working on the Gemini Science Area. Previously, I was a Quantitative Researcher at Citadel Securities, and I received my Ph.D. in Computer Science from The University of Texas at Austin, advised by Prof. Sujay Sanghavi.',
  bioInterests:
    'My research focuses on machine learning theory, with broad interests in optimization, statistics, and online learning. In particular, I study the statistical and computational foundations of reinforcement learning, sequential decision-making, representation learning, and probabilistic inference.',
  experience: [
    {
      period: '2026 – Present',
      organization: 'Google DeepMind',
      role: 'Research Scientist',
      location: 'Mountain View, CA',
    },
    {
      period: '2024 – 2026',
      organization: 'Citadel Securities',
      role: 'Quantitative Researcher',
      location: 'Miami, FL',
    },
    {
      period: '2023',
      organization: 'Citadel Securities',
      role: 'Quantitative Research Intern',
      location: 'Chicago, IL',
    },
    {
      period: '2021 – 2023',
      organization: 'Google Research, Brain Team',
      role: 'Student Researcher',
      location: 'Mountain View, CA',
      note: 'Now Google DeepMind',
    },
    {
      period: '2017 – 2019',
      organization: 'TSAIL, Tsinghua University',
      role: 'Research Intern',
      location: 'Beijing, China',
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      period: '2019 – 2024',
      institution: 'The University of Texas at Austin',
      degree: 'Ph.D. in Computer Science',
      location: 'Austin, TX',
      note: 'Advisor: Prof. Sujay Sanghavi',
    },
    {
      period: '2014 – 2018',
      institution: 'Tsinghua University',
      degree: 'B.S. in Fundamental Science & B.S. in Mathematics and Applied Mathematics',
      location: 'Beijing, China',
    },
  ] satisfies EducationItem[],
  service: [
    { role: 'Area Chair', venues: 'NeurIPS, ICML, ICLR, AAAI' },
    { role: 'Action Editor', venues: 'TMLR' },
    { role: 'Reviewer', venues: 'AISTATS, JMLR, IEEE TAC' },
  ] satisfies ServiceItem[],
};
