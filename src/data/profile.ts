export const PORTFOLIO_URL = "https://www.rajeshsarkar.services";

export const PERSONAL_PROFILE = {
  name: "Rajesh Sarkar",
  title: "Full Stack Software Engineer",
  email: "prorajeshsarkar@gmail.com",
  phone: {
    display: "+91 9568755984",
    e164: "+919568755984",
  },
  location: "Mohali, Punjab, India",
};

export const PROFILE_LINKS = {
  linkedin: {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/rajesh-sarkar-9777b030",
    handle: "Rajesh Sarkar",
    description: "Professional profile and career updates.",
  },
  github: {
    id: "github",
    label: "GitHub",
    href: "https://github.com/rajeshsarkar95",
    handle: "rajeshsarkar95",
    description: "Code, repositories, and open-source work.",
  },
  x: {
    id: "x",
    label: "X (Twitter)",
    href: "https://x.com/Rajesh956875",
    handle: "@Rajesh956875",
    description: "Engineering notes and professional updates.",
  },
  portfolio: {
    id: "portfolio",
    label: "Portfolio",
    href: PORTFOLIO_URL,
    handle: "rajeshsarkar.services",
    description: "Official portfolio and software services.",
  },
} as const;

export const SOCIAL_PROFILES = [
  PROFILE_LINKS.linkedin,
  PROFILE_LINKS.github,
  PROFILE_LINKS.x,
] as const;

export const PROFILE_LINK_LIST = [
  ...SOCIAL_PROFILES,
  PROFILE_LINKS.portfolio,
] as const;
