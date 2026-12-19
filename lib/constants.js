const DOMAIN_EXPIRY_UTC = new Date("2027-09-24T00:00:00Z");
const CUSTOM_DOMAIN = "https://www.ibtesamtaha.codes";
const VERCEL_DOMAIN = "https://portfolio-ibtesam-taha.vercel.app";

export function getSiteUrl() {
  return Date.now() < DOMAIN_EXPIRY_UTC.getTime() ? CUSTOM_DOMAIN : VERCEL_DOMAIN;
}

export const SITE_URL = getSiteUrl();

export const PUBLIC_LINKS = {
  RESUME: "https://drive.google.com/file/d/1rpHSwdCkjSCTFdDJhZ6WfVsppqkvfi-h/view?usp=drive_link",
  GITHUB: "https://github.com/ibtasamtaha",
  LINKEDIN: "https://www.linkedin.com/in/ibtasam-taha/",
  EMAIL: "tahaimage8@gmail.com",
  FACEBOOK: "https://www.facebook.com/ibtasamtaha1/",
};
