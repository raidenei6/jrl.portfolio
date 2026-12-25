import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    description:
      "Languages listed in my resume and used across academic and application work.",
    technologies: [
      { name: "Python", mark: "Py" },
      { name: "Java", mark: "Ja" },
      { name: "Kotlin", mark: "Kt" },
      { name: "JavaScript", mark: "JS" },
      { name: "TypeScript", mark: "TS" },
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Web technologies named in my resume, including tools used for UniClear.",
    technologies: [
      { name: "Next.js", mark: "N" },
      { name: "HTML", mark: "H5" },
      { name: "CSS", mark: "CSS" },
    ],
  },
  {
    id: "android-development",
    title: "Android Development",
    description:
      "Android development tools, languages, and frameworks used for mobile application projects.",
    technologies: [
      { name: "Kotlin", mark: "Kt" },
      { name: "Android Studio", mark: "AS" },
      { name: "Flutter", mark: "Fl" },
    ],
  },
  {
    id: "databases-and-services",
    title: "Databases & Services",
    description: "Database and backend services included in my resume.",
    technologies: [
      { name: "MySQL", mark: "SQL" },
      { name: "Firebase", mark: "FB" },
      { name: "Supabase", mark: "SB" },
      { name: "Cloudinary", mark: "CL" },
    ],
  },
  {
    id: "developer-tools",
    title: "Developer Tools",
    description: "Tools I use for source control and development.",
    technologies: [
      { name: "Git", mark: "Git" },
      { name: "GitHub", mark: "GH" },
      { name: "Visual Studio Code", mark: "VS" },
    ],
  },
];
