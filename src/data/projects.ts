export interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  // {
  //   title: "C++ Tetris (WebAssembly)",
  //   description:
  //     "Object-oriented Tetris engine structured with Tetromino, Board, and GameManager classes in C++, compiled via Emscripten to run natively in the browser.",
  //   techStack: ["C++", "Emscripten", "WebAssembly", "HTML5 Canvas"],
  //   githubUrl: "https://github.com/jigeonpark",
  //   demoUrl: "https://jigeonpark.github.io",
  // },
  {
    title: "Personal Developer Portfolio",
    description:
      "Modular developer portfolio built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion, separating profile/project data and reusable UI sections for easy maintenance.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/JigeonPark/jigeonpark.github.io",
    demoUrl: "https://jigeonpark.github.io",
  },
  {
    title: "Ji's Golf Score Calculator",
    description:
      "Real-time golf score and round tracking web app backed by Firebase Realtime Database for live persistence and stat tracking.",
    techStack: ["TypeScript", "React", "Firebase Realtime DB", "Tailwind CSS"],
    githubUrl: "https://github.com/JigeonPark/Golf-Score-Calculator",
    demoUrl: "https://jigeonpark.github.io/Golf-Score-Calculator/",
  },
  // {
  //   title: "Task Manager Web App (CoSignOn)",
  //   description:
  //     "Full-stack task management platform featuring RESTful endpoints in Flask, relational storage in MySQL, and a React.js client.",
  //   techStack: ["React.js", "JavaScript", "Python (Flask)", "MySQL"],
  //   githubUrl: "https://github.com/jigeonpark",
  // },
];