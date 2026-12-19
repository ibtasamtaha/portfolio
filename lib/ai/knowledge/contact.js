import { PUBLIC_LINKS } from "@/lib/constants";
import { profile } from "@/data/profile";

export const contact = {
  email: PUBLIC_LINKS.EMAIL,
  location: profile.location,
  socials: {
    github: PUBLIC_LINKS.GITHUB,
    linkedin: PUBLIC_LINKS.LINKEDIN,
    facebook: PUBLIC_LINKS.FACEBOOK,
  },
  availability_note:
    "Open to full-time, remote, and freelance opportunities. Best reached via Email or LinkedIn.",
};
