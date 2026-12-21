export interface Project {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  github: string;
  demo?: string;
}

export const featuredProjects: Project[] = [
  {
    slug: "realmforge",
    title: "RealmForge",
    summary:
      "Full-stack D&D 5th Edition character creator and grimoire integrating the D&D 5e SRD and Open5e APIs with MongoDB persistence and bcrypt authentication.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/xDravynx",
  },
  {
    slug: "car-garage-app",
    title: "Car Garage App",
    summary:
      "Full-stack vehicle inventory platform with a Render-hosted Express/MongoDB API, a Vercel-deployed React web app, and a React Native Expo mobile client.",
    stack: ["React", "React Native", "Express", "MongoDB"],
    github: "https://github.com/xDravynx",
  },
  {
    slug: "rez-in-focus",
    title: "Rez in Focus",
    summary:
      "Production photography website built with Next.js App Router, TypeScript, Tailwind CSS, and Sanity.io for dynamic gallery and content management.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity.io"],
    github: "https://github.com/xDravynx",
    demo: "https://rezinfocus.com",
  },
  {
    slug: "asl-docker-greetings",
    title: "asl-docker-greetings",
    summary:
      "Multi-language containerized greeting application orchestrated with Docker and Docker Compose across Rust, C++, Ruby, Python, and Java.",
    stack: ["Docker", "Docker Compose", "Rust", "Python"],
    github: "https://github.com/xDravynx",
  },
];

export const skillGroups = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "styled-components"],
  },
  {
    label: "Backend & Data",
    items: ["Node.js", "Express", "MongoDB", "REST APIs", "Sanity.io"],
  },
  {
    label: "DevOps & Tools",
    items: ["Docker", "Docker Compose", "Git / GitHub", "Vercel", "Render", "Jest"],
  },
];