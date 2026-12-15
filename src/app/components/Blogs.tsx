import React from "react";
import Image from "next/image";
import Link from "next/link";
import { LuCalendar1 } from "react-icons/lu";
import { FaBookOpen } from "react-icons/fa";

type Blog = {
  title: string;
  description: string;
  image: string;
  uploaded: string;
  duration: string;
  link: string;
};

const blogs: Blog[] = [
  {
    title: "Under the hood of the V8 engine",
    description:
      "Dive into the working of Google's V8 engine for Javascript, \n from parsing to the functionality of Turbofan",
    image:
      "https://cdn.hashnode.com/res/hashnode/image/upload/v1736741504384/7c50b83b-e70d-4d57-9716-a1c8896201ed.jpeg?auto=compress,format&format=webp",
    uploaded: "Jan 13, 2025",
    duration: "6 min read",
    link: "https://vedants.hashnode.dev/under-the-hood-of-the-v8-engine",
  },
  {
    title: "How Javascript code is executed?",
    description:
      "This article will explain about the execution context and the call in a informative way.",
    image:
      "https://cdn.hashnode.com/res/hashnode/image/upload/v1736257539976/fad2132b-7d4c-4717-a7bc-8e5c07825e5e.avif?w=1600&h=840&fit=crop&crop=entropy&auto=compress,format&format=webp",
    uploaded: "Jan 7, 2025",
    duration: "4 min read",
    link: "https://vedants.hashnode.dev/how-javascript-code-is-executed",
  },
  {
    title: "NPM Semantic Versioning",
    description: "Explains the semantic way of npm versioning.",
    image: "/npm.webp",
    uploaded: "Jan 3, 2025",
    duration: "4 min read",
    link: "https://vedants.hashnode.dev/npm-semantic-versioning",
  },
  {
    title: "Internal working of require module in Node.js",
    description:
      "This article will explain to you what internally happens when you call the node.js require module.",
    image:
      "https://cdn.hashnode.com/res/hashnode/image/upload/v1735324727955/90b81d01-02dc-4497-bc8b-86317552e23e.png?w=1600&h=840&fit=crop&crop=entropy&auto=compress,format&format=webp",
    uploaded: "Dec 27, 2024",
    duration: "8 min read",
    link: "https://vedants.hashnode.dev/internal-working-of-requiring-modules-in-nodejs",
  },
];

function Blogs() {
  return (
    <section id="blogs" className="py-10 scroll-mt-16">
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
          Blogs
        </h2>
        <span className="text-xs font-mono text-zinc-500">writing</span>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {blogs.map((blog, idx) => (
          <Link
            key={idx}
            href={blog.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/50 transition-colors overflow-hidden flex flex-col"
          >
            <div className="overflow-hidden border-b border-zinc-800/80">
              <Image
                width={480}
                height={200}
                src={blog.image}
                alt={blog.title}
                className="w-full h-44 object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>

            <div className="p-4 flex flex-col flex-grow">
              <div className="flex items-center gap-3 text-xs font-mono text-zinc-500 mb-2">
                <span className="inline-flex items-center gap-1">
                  <LuCalendar1 className="w-3.5 h-3.5" />
                  {blog.uploaded}
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <FaBookOpen className="w-3 h-3" />
                  {blog.duration}
                </span>
              </div>

              <h3 className="text-base font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                {blog.title}
              </h3>

              <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed line-clamp-2">
                {blog.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Blogs;
