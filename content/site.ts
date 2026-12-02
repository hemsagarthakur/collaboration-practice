export const SITE_URL = "https://www.pibhutan.org";

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/our-work", label: "Our Work" },
  { href: "/resources", label: "Resources & Stories" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/contact", label: "Contact" },
] as const;

export const values = [
  {
    number: "01",
    title: "Compassion",
    description:
      "Peace begins with empathy for people whose lives have been shaped by displacement, separation, and injustice.",
  },
  {
    number: "02",
    title: "Non-violence",
    description:
      "We choose peaceful engagement and mutual respect as the foundation for lasting change.",
  },
  {
    number: "03",
    title: "Justice",
    description:
      "Truth, accountability, recognition, and healing belong within a durable reconciliation process.",
  },
  {
    number: "04",
    title: "Dialogue",
    description:
      "Sincere listening and common ground can bridge divisions without asking anyone to erase their experience.",
  },
] as const;

export const approach = [
  {
    title: "Peacebuilding & reconciliation",
    description:
      "Support trust, compassionate listening, and non-adversarial dialogue between Bhutanese communities.",
  },
  {
    title: "Community-led advocacy",
    description:
      "Center people with lived experience, including former refugees, young leaders, and grassroots organizers.",
  },
  {
    title: "Long-term healing & inclusion",
    description:
      "Use education, storytelling, human dignity, and civic participation to help repair the social fabric.",
  },
] as const;

export const reconciliationLooksLike = [
  "Safe spaces for dialogue and listening",
  "Recognition of historical pain and displacement",
  "Truth-telling focused on healing and learning",
  "Family reunification, travel, and reconnection",
  "Voluntary pathways for return, visits, or recognition",
  "Education that passes understanding to future generations",
] as const;

export const memberships = [
  {
    name: "General Membership",
    price: "$100",
    period: "per year",
    description: "For supporters and community members who want to stay connected and take part.",
  },
  {
    name: "Executive Membership",
    price: "$1,000",
    period: "per year",
    description: "For dedicated advocates and leaders who want to deepen their support.",
  },
] as const;

export const inquiryCategories = [
  "Partnership",
  "Volunteering",
  "Media inquiry",
  "Speaker request",
  "Donation or membership",
  "General question",
] as const;

export const organization = {
  name: "Peace Initiative Bhutan",
  shortName: "PIB",
  location: "Columbus, Ohio, USA",
  email: "info@pibhutan.org",
  description:
    "Fostering reconciliation, dignity, and sustainable peace between Bhutanese communities through compassion, dialogue, and non-violence.",
};

