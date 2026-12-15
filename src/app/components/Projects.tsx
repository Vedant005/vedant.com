"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ChevronUp, ExternalLink, Github } from "lucide-react";

type Project = {
  title: string;
  description: string;
  image: string;
  tech: string[];
  website?: string;
  source?: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    title: "Anikastha | Agent Driven PR Security",
    description:
      "Autonomous, context-aware security code reviewer that intercepts GitHub PRs, runs AST analysis and dependency auditing, orchestrates multi-agent LangGraph evaluation, and posts verified inline review comments.",
    image: "/anikastha_3.png",
    tech: ["FastAPI", "LangGraph", "Redis", "ARQ", "PostgreSQL", "Next.js"],
    website: "https://anikastha.vercel.app/",
    source: "https://github.com/Vedant005/Anikastha",
    featured: true,
  },
  {
    title: "Vikara | Video Repurposing Pipeline",
    description:
      "AI automation pipeline that ingests a YouTube URL and orchestrates a multi-stage LangGraph workflow to generate SEO blog articles, X threads, LinkedIn posts, and timestamped chapters.",
    image: "/Content_home.png",
    tech: [
      "FastAPI",
      "Python",
      "RAG",
      "Groq API",
      "Next.js",
      "TypeScript",
      "Zustand",
    ],
    website: "https://github.com/Vedant005/Vikara",
    source: "https://vikara-ai.vercel.app/",
    featured: true,
  },
  {
    title:
      "DataWeave Universal | AI Data Ingestion & Schema Normalization Platform",
    description:
      "Turn any messy CSV, TSV, Excel (.xlsx/.xls), JSON, or JSONL dataset into validated, schema-normalized records—accessible via Web Studio, REST/SSE API, Dual MCP Server/Client, and an Embeddable React Widget.",
    image: "/Content_home.png",
    tech: [
      "Node.js",
      "TypeScript",
      "Prisma",
      "Zod",
      "MCP",
      "Next.js",
      "Tailwind CSS",
    ],
    website: "  ",
    source: "https://github.com/Vedant005/DataWeave-Universal",
    featured: false,
  },
  {
    title: "NexusViz",
    description:
      "With NexusViz view visuals of your datset easily. Upload any tabular or semi-structured dataset (.csv, .tsv, .json, .jsonl, .xlsx, .xls, .parquet), and NexusViz generates every valid visualization via a unified ChartSpec compiler, and pairs the dashboard with a DuckDB-powered, MCP-enabled Multi-Agent AI Co-pilot.",
    image: "/Content_home.png",
    tech: [
      "FastAPI",
      "Pydantic ",
      "DuckDB",
      "Polars",
      "NumPy",
      "SciPy",
      "scikit-learn",
      "SQLAlchemy 2.0",
      "MCP ",
      "Apache ECharts 6",
      "TypeScript",
      "pytest",
      "Docker",
      "Next.js",
      "Tailwind CSS",
    ],
    website: "",
    source: "https://github.com/Vedant005/NexusViz",
    featured: false,
  },
  {
    title: "Legalese Translator",
    description:
      "AI-powered tool that converts complex legal language into clear, plain English so non-lawyers can quickly understand contracts, policies, and legal documents.",
    image: "/legalese.png",
    tech: [
      "FastAPI",
      "LangChain",
      "RAG",
      "Pinecone",
      "Groq API",
      "Next.js",
      "TypeScript",
    ],
    website: "https://legalese-translator-wheat.vercel.app/",
    source: "https://github.com/Vedant005/Legalese-Translator",
    featured: true,
  },
  {
    title: "File Secure",
    description:
      "Secure file upload service in Node.js that persists file metadata in PostgreSQL, dispatches background processing via BullMQ/Redis, and tracks task status.",
    image: "/file_secure.webp",
    tech: ["Node.js", "PostgreSQL", "Prisma", "Redis", "BullMQ"],
    source: "https://github.com/Vedant005/File_secure",
    featured: false,
  },
  {
    title: "IP Whitelist Manager",
    description:
      "Backend REST service for IP-based access control with rate-limiting, audit logging, RBAC, and email notifications.",
    image: "/ip.webp",
    tech: ["Node.js", "Express.js", "MongoDB", "Swagger", "JWT"],
    source: "https://github.com/Vedant005/IP-Whitelist-Manager",
    featured: true,
  },
  {
    title: "Fake Review Detection & Removal System",
    description:
      "A machine learning-based system designed to detect and remove fake product reviews using Natural Language Processing (NLP) and classification algorithms.This project helps improve trust in online platforms by identifying fraudulent reviews and maintaining authentic product feedback.",
    image: "/skillbridge.webp",
    tech: ["Python", "TypeScript", "Zustand", "Node.js", "MongoDB", "Flask"],
    source: "https://github.com/Vedant005/Fake_Review_Detection_Removal",
    featured: false,
  },
  {
    title: "SkillBridge",
    description:
      "Freelancing platform connecting clients and freelancers with ML-powered gig matching and real-time communication.",
    image: "/skillbridge.webp",
    tech: ["React.js", "TypeScript", "Zustand", "Node.js", "MongoDB", "Flask"],
    source: "https://github.com/Vedant005/SkillBridge-Frontend",
    featured: false,
  },

  {
    title: "Magnet Store",
    description:
      "Full-stack e-commerce web application with product CRUD, cart, and wishlist management.",
    image: "/magnet_store.webp",
    tech: [
      "React",
      "TypeScript",
      "Zustand",
      "Node.js",
      "MongoDB",
      "Express.js",
    ],
    website: "https://magnetstore.netlify.app/",
    source: "https://github.com/Vedant005/Magnet-Store?tab=readme-ov-file",
    featured: false,
  },
];

export default function Projects() {
  const [showMore, setShowMore] = useState(false);

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-10 scroll-mt-16">
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
          Projects
        </h2>
        <span className="text-xs font-mono text-zinc-500">Top noted works</span>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {featuredProjects.map((project) => (
          <div
            key={project.title}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/50 transition-colors flex flex-col overflow-hidden"
          >
            <div className="overflow-hidden border-b border-zinc-800/80">
              <Image
                width={480}
                height={240}
                src={project.image}
                alt={project.title}
                className="w-full h-44 object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>

            <div className="p-4 flex flex-col flex-grow">
              <h3 className="text-base font-semibold text-zinc-100">
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                {project.description}
              </p>

              <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md border border-zinc-800 bg-zinc-900 text-[11px] font-mono text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800/70 flex items-center gap-3">
                {project.website && (
                  <Link
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 hover:text-emerald-400 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Website
                  </Link>
                )}
                {project.source && (
                  <Link
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    Source
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {otherProjects.length > 0 && (
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setShowMore((prev) => !prev)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900 text-xs font-mono text-zinc-300 transition-colors cursor-pointer"
          >
            {showMore ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                Hide
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                Show more projects ({otherProjects.length})
              </>
            )}
          </button>

          {showMore && (
            <div className="mt-4 divide-y divide-zinc-800/80 rounded-xl border border-zinc-800 bg-zinc-900/20">
              {otherProjects.map((project) => (
                <div
                  key={project.title}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-zinc-900/40 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-zinc-100">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono text-zinc-500"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {project.website && (
                      <Link
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-zinc-300 hover:text-emerald-400 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live
                      </Link>
                    )}
                    {project.source && (
                      <Link
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-100 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Code
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
