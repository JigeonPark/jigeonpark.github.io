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
  brand: "JP",
  roleTitle: "Software Engineer & CS Student",
  location: "Adelaide, South Australia",
  email: "jnpk.zf@gmail.com",
  github: "https://github.com/jigeonpark",
  portfolio: "https://jigeonpark.github.io",
  linkedin: "https://www.linkedin.com/in/jigeonpark",
  heroHeadline: "I build practical, efficient software for the web & beyond.",
  summary:
    "Motivated and adaptable Computer Science student at Adelaide University with hands-on experience in front-end and full-stack web development using React, Next.js, TypeScript, and Python. Passionate about building clean, practical applications.",
  aboutParagraphs: [
    "Currently pursuing a Bachelor of Computer Science at Adelaide University after completing a Diploma of Information Technology at SAIBT (Eynesbury College) and graduating from Daegu Software Meister High School in South Korea.",
    "From building responsive Next.js interfaces and Flask/MySQL web apps to compiling C++ game engines into WebAssembly, I enjoy bridging low-level fundamentals with modern web experiences.",
  ],
  skills: {
    frontend: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML/CSS", "Tailwind CSS"],
    backendAndSystems: ["Python (Flask)", "C++", "C", "C#", "MySQL", "Firebase", "WebAssembly"],
    toolsAndCerts: ["Git / GitHub", "Network Manager (Korean National Certificate, 04.2023)"],
  },
  languages: ["Korean (Native)", "English (Fluent)"],
  hobbies: ["Golf", "Landscape & Astrophotography", "PC Games"],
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