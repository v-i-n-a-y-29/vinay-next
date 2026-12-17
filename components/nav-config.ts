import {
  Briefcase,
  Code2,
  FolderGit2,
  Github,
  Layers,
  Linkedin,
  Mail,
  Trophy,
  User,
} from "lucide-react";
import { socials } from "@/lib/data";

export const chapters = [
  { id: "overview", num: "01", label: "Overview", icon: User },
  { id: "wins", num: "02", label: "Wins", icon: Trophy },
  { id: "work", num: "03", label: "Work", icon: FolderGit2 },
  { id: "experience", num: "04", label: "Experience", icon: Briefcase },
  { id: "stack", num: "05", label: "Stack", icon: Layers },
  { id: "contact", num: "06", label: "Contact", icon: Mail },
] as const;

export type ChapterId = (typeof chapters)[number]["id"];

export const socialItems = [
  {
    label: "GitHub",
    handle: "v-i-n-a-y-29",
    href: socials.github,
    icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    handle: "vinay-semwal",
    href: socials.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: "LeetCode",
    handle: "vinaysemwal392",
    href: socials.leetcode,
    icon: Code2,
    external: true,
  },
  {
    label: "Email",
    handle: socials.email,
    href: `mailto:${socials.email}`,
    icon: Mail,
    external: false,
  },
];
