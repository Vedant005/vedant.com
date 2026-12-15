"use client";

import React, { useEffect, useState } from "react";
import { Command } from "cmdk";
import {
  Briefcase,
  Code2,
  Copy,
  Check,
  FileText,
  FolderGit2,
  GitCommitHorizontal,
  GitPullRequest,
  BookOpen,
  User,
  ExternalLink,
} from "lucide-react";

const RESUME_URL =
  "https://drive.google.com/file/d/1aepOQREkFQYiN5GOfYQS5UTMoQqmQnBj/view?usp=sharing";
const EMAIL = "vedantkanekar909@gmail.com";

export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-menu", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-menu", onCustomOpen);
    };
  }, []);

  const navigateTo = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openExternal = (url: string) => {
    setOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 900);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
      setOpen(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[18vh] px-4 bg-black/70 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-zinc-800 bg-[#111111] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Command Menu" className="w-full">
          <div className="flex items-center border-b border-zinc-800 px-3">
            <Command.Input
              autoFocus
              placeholder="Type a command or search..."
              className="w-full bg-transparent py-3.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none font-sans"
            />
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono text-zinc-500 border border-zinc-800 rounded">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-80 overflow-y-auto p-2 space-y-2">
            <Command.Empty className="py-6 text-center text-sm text-zinc-500">
              No results found.
            </Command.Empty>

            <Command.Group
              heading="Navigation"
              className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 px-2 py-1"
            >
              <CommandItem
                icon={<User className="w-4 h-4" />}
                label="About"
                onSelect={() => navigateTo("about")}
              />
              <CommandItem
                icon={<Briefcase className="w-4 h-4" />}
                label="Experience"
                onSelect={() => navigateTo("experience")}
              />
              <CommandItem
                icon={<GitCommitHorizontal className="w-4 h-4" />}
                label="Contribution Graph"
                onSelect={() => navigateTo("contributions")}
              />
              <CommandItem
                icon={<GitPullRequest className="w-4 h-4" />}
                label="Open Source Contributions"
                onSelect={() => navigateTo("opensource")}
              />
              <CommandItem
                icon={<Code2 className="w-4 h-4" />}
                label="Skills"
                onSelect={() => navigateTo("skills")}
              />
              <CommandItem
                icon={<FolderGit2 className="w-4 h-4" />}
                label="Projects"
                onSelect={() => navigateTo("projects")}
              />
              <CommandItem
                icon={<BookOpen className="w-4 h-4" />}
                label="Blogs"
                onSelect={() => navigateTo("blogs")}
              />
            </Command.Group>

            <Command.Group
              heading="Actions"
              className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 px-2 py-1"
            >
              <CommandItem
                icon={
                  copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )
                }
                label={copied ? "Copied email!" : `Copy email (${EMAIL})`}
                onSelect={copyEmail}
              />
              <CommandItem
                icon={<FileText className="w-4 h-4" />}
                label="View Resume"
                onSelect={() => openExternal(RESUME_URL)}
              />
            </Command.Group>

            <Command.Group
              heading="Socials"
              className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 px-2 py-1"
            >
              <CommandItem
                icon={<ExternalLink className="w-4 h-4" />}
                label="GitHub"
                onSelect={() => openExternal("https://github.com/vedant005")}
              />
              <CommandItem
                icon={<ExternalLink className="w-4 h-4" />}
                label="LinkedIn"
                onSelect={() =>
                  openExternal("https://www.linkedin.com/in/vedant-kanekar/")
                }
              />
              <CommandItem
                icon={<ExternalLink className="w-4 h-4" />}
                label="X (Twitter)"
                onSelect={() => openExternal("https://x.com/VedantKane56217")}
              />
              <CommandItem
                icon={<ExternalLink className="w-4 h-4" />}
                label="LeetCode"
                onSelect={() => openExternal("https://leetcode.com/u/Vedant109/")}
              />
              <CommandItem
                icon={<ExternalLink className="w-4 h-4" />}
                label="Hashnode"
                onSelect={() =>
                  openExternal("https://hashnode.com/@Vedantk005")
                }
              />
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}

function CommandItem({
  icon,
  label,
  onSelect,
}: {
  icon: React.ReactNode;
  label: string;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm text-zinc-300 aria-selected:bg-zinc-800/80 aria-selected:text-white cursor-pointer transition-colors"
    >
      <span className="text-zinc-400">{icon}</span>
      <span>{label}</span>
    </Command.Item>
  );
}
