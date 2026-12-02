export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  category: "Work" | "Volunteering";
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  note?: string;
}

export const profile = {
  name: "Jigeon Park",
  brand: "JPK",
  location: "Adelaide, South Australia",
  email: "jnpk.zf@gmail.com",
  github: "https://github.com/jigeonpark",
  portfolio: "https://jigeonpark.github.io",
  linkedin: "https://www.linkedin.com/in/jigeonpark",
  heroHeadline: "I build practical, efficient software for the web & beyond.",
  summary:
    "A passionate junior developer and Computer Science student at Adelaide University focused on creating and maximizing efficiency across front-end, back-end, and embedded software development, with a strong interest in computers and hardware.",
  aboutParagraphs: [
    "I have hands-on experience in web front-end development from a company in South Korea (UNIVA) as well as back-end and embedded software development, and I am currently pursuing a Bachelor of Computer Science at Adelaide University.",
    "Outside of coursework and web engineering, I enjoy exploring computers, hardware, photography, and golf.",
  ],
  skills: {
    frontend: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML/CSS"],
    backendAndSystems: ["Python (Flask)", "C", "C#", "MySQL",],
    toolsAndCerts: ["Git / GitHub", "Network Manager (Korean National Certificate)"],
  },
  experiences: [
    {
      role: "Kitchen Hand",
      organization: "Hong Bao (Adelaide)",
      period: "10.2024 – Present",
      category: "Work",
      highlights: [
        "Maintained kitchen operations, food preparation, and hygiene standards in a fast-paced team environment.",
      ],
    },
    {
      role: "Web Front-end Developer",
      organization: "UNIVA (South Korea)",
      period: "01.2024 – 02.2024",
      category: "Work",
      highlights: [
        "Developed responsive web pages using Next.js and TypeScript.",
        "Collaborated closely with team members to refine UI/UX workflows.",
      ],
    },
    {
      role: "Full Stack Developer",
      organization: "CoSignOn (South Korea)",
      period: "07.2023 – 09.2023",
      category: "Work",
      highlights: [
        "Built a web-based task manager using Python (Flask) and MySQL on the backend.",
        "Implemented interactive frontend views with React.js and JavaScript.",
      ],
    },
    {
      role: "Python Programming Volunteer Lecturer",
      organization: "LIKELION US",
      period: "07.2023 – 09.2023",
      category: "Volunteering",
      highlights: [
        "Taught core Python syntax and programming fundamentals to beginner students.",
        "Authored hands-on coding exercises and assisted with live debugging.",
      ],
    },
    {
      role: "Coding & Robotics Mentor",
      organization: "High School Coding Club",
      period: "04.2022 – 07.2022",
      category: "Volunteering",
      highlights: [
        "Mentored students in programming fundamentals and Arduino robotics control.",
        "Led small group workshops and supported robotics competition preparation.",
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      degree: "Bachelor of Computer Science",
      institution: "Adelaide University",
      period: "03.2026 – Present",
    },
    {
      degree: "Diploma of Information Technology",
      institution: "SAIBT, Eynesbury College",
      period: "10.2024 – 01.2026",
      note: "Pathway program to Adelaide University",
    },
    {
      degree: "High School Diploma (Software Development)",
      institution: "Daegu Software Meister High School, South Korea",
      period: "03.2021 – 02.2024",
    },
  ] as EducationItem[],
};