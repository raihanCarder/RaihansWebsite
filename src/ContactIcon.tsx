import { ExternalLink, FileDown, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiDevpost } from "react-icons/si";

const icons = {
  Resume: FileDown,
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Devpost: SiDevpost,
  Email: Mail,
};

export function ContactIcon({ label }: { label: string }) {
  const Icon = icons[label as keyof typeof icons] ?? ExternalLink;
  return <Icon className="contact-icon" aria-hidden="true" />;
}
