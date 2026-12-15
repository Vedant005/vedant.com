import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import { IoMdDownload } from "react-icons/io";
import Link from "next/link";
import GithubGraph from "./components/GithubGraph";
import OpenSource from "./components/OpenSource";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Blogs from "./components/Blogs";
import Links from "./components/Links";
import Footer from "./components/Footer";

const RESUME_URL =
  "https://drive.google.com/file/d/1aepOQREkFQYiN5GOfYQS5UTMoQqmQnBj/view?usp=sharing";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-zinc-100 px-4 sm:px-6 pt-10">
      <div className="max-w-3xl mx-auto">
        <section
          id="about"
          className="scroll-mt-20 flex flex-col-reverse md:flex-row mb-12 items-center gap-8"
        >
          <div className="w-full md:w-3/5 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/60 text-xs font-mono text-zinc-300 mb-5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                Building AI agents &amp; backend systems · Open to work
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3 leading-tight text-zinc-100">
              Hi, I&apos;m Vedant{" "}
              <span className="inline-block animate-waving-hand">👋</span>
            </h1>

            <p className="mt-1 flex justify-center md:justify-start">
              <Link
                href="mailto:vedantkanekar909@gmail.com"
                className="text-zinc-400 hover:text-emerald-400 flex items-center gap-2 mb-4 text-sm font-mono transition-colors"
              >
                <CiMail className="size-4" /> vedantkanekar909@gmail.com
              </Link>
            </p>

            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-5">
              Software Engineer building scalable backend systems, full-stack
              applications, and AI-powered products. I enjoy solving complex
              engineering problems through thoughtful architecture, clean code,
              and practical AI implementations.
            </p>

            <Links />
          </div>

          <div className="w-full max-w-xs md:max-w-none md:w-2/5 flex flex-col justify-center">
            <div className="w-full aspect-square rounded-2xl border border-zinc-800 bg-zinc-900/40 mb-4 overflow-hidden">
              <Image
                src="/vedant.webp"
                alt="Vedant Kanekar"
                width={500}
                height={500}
                priority
                className="object-cover w-full h-full"
              />
            </div>

            <div className="flex gap-2 items-center">
              <Link
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:border-zinc-700 rounded-lg text-sm font-medium text-zinc-200 transition-colors"
              >
                View Resume{" "}
                <FaExternalLinkAlt className="text-xs text-zinc-400" />
              </Link>

              <a
                href={RESUME_URL}
                download
                aria-label="Download Resume"
                className="text-emerald-400 hover:text-emerald-300 border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:border-zinc-700 rounded-lg p-2.5 text-lg transition-colors"
              >
                <IoMdDownload />
              </a>
            </div>
          </div>
        </section>

        <Experience />

        <section id="contributions" className="py-10 ">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
              Contribution Graph
            </h2>
            <span className="text-xs font-mono text-zinc-500">github</span>
          </div>
          <GithubGraph />
        </section>

        <OpenSource />

        <Skills />
        <Projects />
        <Blogs />
        <Footer />
      </div>
    </main>
  );
}
