import type { Project } from "./projects";
import {
  CodeXml,
  ShoppingBag,
  ClipboardCheck,
  Braces,
  Bug,
  Globe,
  Folder,
} from "lucide-react";
const icons = {
  code: CodeXml,
  store: ShoppingBag,
  manual: ClipboardCheck,
  api: Braces,
  bug: Bug,
  web: Globe,
  folder: Folder,
};
export function ProjectIcon({ icon }: { icon: Project["icon"] }) {
  const Icon = icons[icon];
  return <Icon size={22} strokeWidth={1.85} />;
}
