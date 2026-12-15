import React from "react";
import Image from "next/image";
import {
  Bot,
  Boxes,
  FileSearch,
  FlaskConical,
  Sparkles,
  TreePine,
  Workflow,
  Zap,
} from "lucide-react";
import { SiHuggingface, SiLangchain } from "react-icons/si";

const skillIcons: Record<string, string | React.ReactNode> = {
  TypeScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  JavaScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  Java: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  "HTML/CSS":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  React:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  Vite: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg",
  "Next.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
  Redux:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg",
  "Tailwind CSS":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  "Node.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  Express: "/express-js.svg",
  FastAPI:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
  Flask: "/flask.svg",
  LangChain: <SiLangchain className="w-[18px] h-[18px] text-emerald-400" />,
  LangGraph: <Workflow className="w-[18px] h-[18px] text-emerald-400" />,
  RAG: <FileSearch className="w-[18px] h-[18px] text-violet-400" />,
  "Multi-Agent Systems": <Bot className="w-[18px] h-[18px] text-sky-400" />,
  "LLM Orchestration": (
    <Sparkles className="w-[18px] h-[18px] text-amber-400" />
  ),
  "Hugging Face": (
    <SiHuggingface className="w-[18px] h-[18px] text-[#FFD21E]" />
  ),
  MongoDB:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
  MySQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  PostgreSQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  Redis:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg",
  Pinecone: <TreePine className="w-[18px] h-[18px] text-teal-400" />,
  Prisma:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg",
  SQLAlchemy:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlalchemy/sqlalchemy-original.svg",
  Docker:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  "Docker Compose": (
    <Boxes className="w-[18px] h-[18px] text-[#2496ED]" />
  ),
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  "GitHub Actions":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg",
  ARQ: <Zap className="w-[18px] h-[18px] text-rose-400" />,
  Alembic: <FlaskConical className="w-[18px] h-[18px] text-orange-400" />,
  Pytest:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytest/pytest-original.svg",
  Zustand: "/zustand.svg",
  Python:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
};

const skillGroups: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Java", "HTML/CSS"],
  },
  {
    category: "Backend & AI",
    items: [
      "FastAPI",
      "Node.js",
      "Express",
      "Flask",
      "LangChain",
      "LangGraph",
      "RAG",
      "Multi-Agent Systems",
      "LLM Orchestration",
      "Hugging Face",
      "ARQ",
    ],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "Zustand", "Redux"],
  },
  {
    category: "Databases & Infra",
    items: [
      "PostgreSQL",
      "Redis",
      "MongoDB",
      "MySQL",
      "Pinecone",
      "Prisma",
      "SQLAlchemy",
      "Alembic",
      "Docker",
      "Docker Compose",
      "Git",
      "GitHub Actions",
      "Pytest",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="py-10 scroll-mt-16">
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
          Skills
        </h2>
        <span className="text-xs font-mono text-zinc-500">tech stack</span>
      </div>

      <div className="border border-zinc-800 bg-zinc-900/20 rounded-xl p-5 space-y-5">
        {skillGroups.map((group) => (
          <div key={group.category} className="space-y-2.5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => {
                const icon = skillIcons[skill];
                return (
                  <div
                    key={skill}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-zinc-200 bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 transition-colors"
                  >
                    {typeof icon === "string" ? (
                      <Image src={icon} alt={skill} width={16} height={16} />
                    ) : (
                      icon
                    )}
                    <span>{skill}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
