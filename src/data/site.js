// All portfolio content lives here, so copy can change without touching components.

export const intro = {
  greeting: "Hi, I'm Bella.",
  // Text Type cycles through these after the greeting.
  lines: [
    'I study computer science and finance at Northeastern.',
    'I build tools for investment firms.',
    'Currently a Data Science co-op at AEW Capital Management.',
    'Looking for full-time roles for post-grad.',
    'Incoming Database Design Teaching Assistant for Spring 2027.',
    'After hours, you can find me either sleeping, eating lots of food, or playing Valorant.'
  ],
  summary:
    'Khoury student with co-ops at AEW Capital Management, Bain Capital, and Fidelity, creating tools for financial firms.',
  facts: ['GPA 3.78', 'Class of 2027', 'Boston, MA']
};

// Resume download. Put the PDF at public/resume.pdf; the link appears once the file exists.
export const resume = 'resume.pdf';

export const education = {
  school: 'Northeastern University',
  college: 'Khoury College of Computer Sciences',
  when: 'Sep 2023 – May 2027',
  degree: 'B.S. Computer Science & Business Administration, concentration in Finance. Boston, MA.',
  honors: ['GPA 3.78 / 4.0', 'Dean’s List, Fall 2023 – Spring 2026', 'Women Who Empower Scholarship'],
  coursework: [
    'Object-Oriented Design',
    'Algorithms & Data',
    'Database Design',
    'Investments',
    'Financial Management',
    'Management of Information Systems',
    'Information Presentation & Visualization',
    'Foundations of Data Science',
    'Mathematics of Data Models',
    'Discrete Structures',
    'Financial Accounting',
    'Marketing',
    'Macroeconomics',
    'Statistics'
  ],
  clubs: [
    ['Scout', 'Junior Developer'],
    ['Kaleidoscope', 'Employer Connections Lead'],
    ['ZOR!', 'Software Developer'],
    ['GirlsWhoCode', 'Finance Chair'],
    ['PawHacks Hackathon', 'Design Co-Lead'],
    ['Rewriting the Code', 'Member · Jul 2025'],
    ['Adobe Student Ambassador', 'Nov 2024 – Present'],
    ['Team Aqua (Valorant)', 'Member']
  ]
};

// The first three are the featured co-ops (large cards); the rest render as a compact list.
export const experience = [
  {
    role: 'Data Science Co-op',
    org: 'AEW Capital Management',
    when: 'Aug 2026 – Present',
    tags: ['Python', 'Databricks'],
    points: [
      'Building an in-house AI agent that parses legal documents and guidelines to produce structured contract risk analyses and recommendations, saving 100+ review hours.',
      'Generated 1,000+ dataset metadata records with a notebook, improving data governance and discoverability.'
    ]
  },
  {
    role: 'Developer',
    org: 'Bain Capital',
    when: 'Aug – Dec 2025',
    tags: ['Python', 'AWS', 'Terraform', 'Kubernetes', 'OpenLens'],
    points: [
      'Completed a 100% migration of the Coinvestor Loan Tracking system to a Flask and PostgreSQL RDS architecture on a high-availability cluster.',
      'Cut AWS costs by $250K a year with a Bash script that found and removed 200+ unused Lambda stacks.',
      'Added list-maintenance features to the PE deal tracking platform so admins can edit and extend vertical classifications without manual backend updates.',
      'Integrated Affinity CRM data into Glean’s knowledge index with a custom upload script, keeping records searchable with proper permissions and metadata.',
      'Automated insider-trading monitoring by cross-referencing expert network usage reports with security transactions, producing clear “Hits” for Compliance review.'
    ]
  },
  {
    role: 'Data Engineer',
    org: 'Fidelity Investments',
    when: 'Jun – Aug 2025 & 2026',
    tags: ['Python', 'Snowflake', 'JMS Server', 'Oracle APEX', 'Vim', 'SQL'],
    points: [
      'Built automated Control-M data quality tests across 20+ data lake datasets.',
      'Created a full-stack migration validation tool that automated trade allocation checks and removed manual CLI workflows.'
    ]
  },
  {
    role: 'Teaching Assistant',
    org: 'Northeastern University',
    when: 'Sep 2024 – Apr 2026',
    upcoming: 'Returning Spring 2027',
    note: 'Khoury College · CS3200 Database Design (May–Jun 2025, Jan–Apr 2026, upcoming Spring 2027) & CS1800 Discrete Structures (Sep–Dec 2024)',
    points: [
      'Mentored 100+ students in SQL & discrete mathematics, strengthening understanding of data modeling & logical reasoning.',
      'Coordinated grading & rubric standardization for 100+ weekly submissions, improving turnaround grading efficiency.'
    ]
  },
  {
    role: 'Student Ambassador',
    org: 'Adobe',
    when: 'Nov 2024 – Present',
    tags: ['Adobe Creative Suite', 'Brand Ambassadorship'],
    points: [
      'Teach peers to use Adobe Express for academic and personal projects, and plan 2+ campus workshops a year.',
      'Work with faculty, staff and student orgs to spotlight Adobe tools, and promote them through content on personal social channels.'
    ]
  },
  {
    role: 'Student WordPress Developer',
    org: 'Northeastern Center for Transformative Action',
    when: 'Jan – Jun 2024',
    link: { label: 'Visit the CTA site', href: 'https://millscta.sites.northeastern.edu/' },
    tags: ['WordPress'],
    points: [
      'Designed and launched a modernized site under the Northeastern domain, improving content organization and UX in line with university branding.',
      'Collaborated with staff to match design and messaging to community goals.'
    ]
  },
  {
    role: 'Problem Database Fellow',
    org: 'Northeastern Experiential Entrepreneurship',
    when: 'Jan – Apr 2024',
    tags: ['Airtable', 'Data Management'],
    points: [
      'Interviewed 30+ stakeholders from groups like BART, Kapor Center and the ICA Fund to surface community issues, shaping themed prompts for PawHacks.',
      'Kept an Airtable database to share insights between students and partners.'
    ]
  },
  {
    role: 'Intro to Marketing TA',
    org: 'Northeastern University',
    when: 'Jan – Apr 2024',
    tags: ['Marketing'],
    points: [
      'Guided 50+ students in applying marketing concepts to real-world cases.',
      'Ran a marketing simulation for 10 student teams, handling weekly decisions and performance tracking.'
    ]
  }
];

// `stars` are constellation points (0–100 grid) drawn behind each project card.
export const projects = [
  {
    name: 'Suitable',
    when: 'Dec 2024',
    repo: 'https://github.com/annahallx127/WASABI--Suitable',
    tags: ['Python', 'SQL', 'Flask', 'REST API', 'Streamlit'],
    points: [
      'Engineered role-based access control in a Streamlit app across 4 user roles.',
      'Built role-specific features for coffee chat scheduling, mentor availability, job postings and system administration.'
    ],
    stars: [[12, 70], [30, 42], [52, 55], [70, 22], [88, 38]]
  },
  {
    name: 'Stocks Portfolio Manager',
    when: 'Jun 2024',
    repo: 'https://github.com/bellachin/stocks-portfolio-manager',
    tags: ['Java', 'Java Swing', 'MVC', 'Alpha Vantage API'],
    points: [
      'Developed a Java GUI app using the MVC pattern with real-time stock data from the Alpha Vantage API.',
      'Implemented portfolio rebalancing, asset allocation and performance tracking.'
    ],
    stars: [[10, 80], [28, 62], [44, 68], [60, 40], [76, 46], [90, 18]]
  },
  {
    name: 'SecureHub',
    award: '2nd Place',
    when: 'Nov 2023',
    repo: 'https://github.com/jyuenbeep/Start-Summit',
    tags: ['HTML/CSS', 'JavaScript', 'Bootstrap'],
    points: [
      'Built a responsive web app teaching Oakland residents online safety, with a password strength checker, cybersecurity quiz, data breach visualizations and a contact form.'
    ],
    stars: [[8, 30], [30, 72], [50, 40], [70, 72], [92, 26]]
  }
];

export const leadership = [
  {
    name: 'Kaleidoscope',
    when: 'Khoury College · Sep 2025 – Present',
    note: 'Employer Connections Lead · Community Events',
    blurb:
      'Connect Khoury student leaders with employers to mentor them and provide support in allowing their clubs to develop to their fullest potential.',
    points: [
      'Built a database of 50+ employer and alumni contacts to open up mentorship and sponsorship opportunities for student orgs.',
      'Ran semester networking mixers connecting 100+ students with tech and finance professionals.',
      'Wrote event messaging and promo materials highlighting student success stories.'
    ]
  },
  {
    name: 'PawHacks',
    when: 'Design Lead & Founding Member · Nov 2023 – Apr 2024',
    points: [
      'Co-organized the first student-led hackathon, handling sponsor outreach and budgets to secure funding from Khoury College, Celsius and Red Bull.',
      'Drew 100 participants from five universities, 92% of them first-time hackers.',
      'Designed communications that welcomed first-timers and built community.'
    ]
  },
  {
    name: 'Girls Who Code',
    when: 'Finance Chair & Founding Member · Sep 2023 – Apr 2024',
    points: [
      'Managed and allocated the club budget across weekly operations and student events.',
      'Co-led financial planning for a 100+ person campus event on a $2,000 budget, applying cost-benefit analysis.'
    ]
  },
  {
    name: 'Scout',
    when: 'Khoury College · Junior Developer · Spring 2026',
    tags: ['TypeScript', 'React', 'CSS', 'Vite'],
    points: [
      'Developed a responsive landing page for TwoCents, a Gen-Z-focused fintech budgeting startup, to showcase app features, promote financial wellness and drive early user acquisition through waitlist integration.'
    ]
  },
  {
    name: 'ZOR!',
    when: 'Khoury College · Software Developer · Spring 2025',
    tags: ['SwiftUI', 'iOS'],
    points: [
      'Developed a SwiftUI iOS app that helps people with epilepsy and their caregivers manage seizure activity, track medications and monitor health metrics.'
    ]
  },
  {
    name: 'Team Aqua',
    when: 'Northeastern University · Member',
    note: 'Valorant',
    points: [
      'Member of Team Aqua, Northeastern’s first Valorant team for marginalized genders.'
    ]
  }
];

export const skills = [
  {
    group: 'Languages',
    items: ['Java', 'Python', 'SQL', 'Kotlin', 'Swift', 'JavaScript', 'HTML/CSS', 'R', 'Visual Basic']
  },
  {
    group: 'Software & Dev Tools',
    items: ['Git/GitHub', 'Docker', 'Jupyter', 'Streamlit', 'MySQL', 'DataGrip', 'VS Code', 'IntelliJ', 'JUnit', 'PostgreSQL', 'Terraform', 'LaTeX', 'JSON']
  },
  {
    group: 'Business & Analytics',
    items: ['Excel', 'Bloomberg Query Language', 'Tableau', 'SPSS', 'Airtable', 'Microsoft Suite', 'Adobe Creative Cloud', 'Canva', 'WordPress']
  },
  {
    group: 'Data Science',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'Altair', 'D3', 'Data visualization']
  }
];

export const certs = [
  ['Environmental, Social & Governance (ESG)', 'Bloomberg', 'Nov 2026'],
  ['Bloomberg Market Concepts', 'Bloomberg', 'Apr 2026'],
  ['Databricks for Data Engineering', 'Databricks', ''],
  ['Databricks Fundamentals Accreditation', 'Databricks', ''],
  ['Intro to Distributed SQL & CockroachDB', 'Cockroach Labs', 'Jun 2025'],
  ['Bloomberg Spreadsheet Analysis', 'Bloomberg', 'May 2025'],
  ['Bloomberg Finance Fundamentals', 'Bloomberg', 'May 2025'],
  ['Leveraging AI for Business', 'Northeastern University', 'Oct 2024'],
  ['Certificate of Completion', 'Marketplace Simulations', 'Nov 2023'],
  ['Rapid Learning', 'D’Amore-McKim School of Business', 'Sep 2023']
];

// Contact links shown in the logo loop. Add more objects here to grow the loop.
export const contacts = [
  { id: 'email', label: 'Email', href: 'mailto:chin.be@northeastern.edu', copy: 'chin.be@northeastern.edu' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/bellalchin' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/bellachin' },
  { id: 'phone', label: 'Phone', href: 'tel:+15168360146' }
];
