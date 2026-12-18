import { COLORS } from "@/utils/enum";

export const BRAND_BLUE = "#379EE0";
export const GOLD = COLORS.PRIMARY;
export const HAIRLINE = "1px solid rgba(55, 158, 224, 0.16)";
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export interface BrandPillar {
  num: string;
  tag: string;
  title: string;
  description: string;
  accent: string;
}

export const PILLARS: BrandPillar[] = [
  {
    num: "01",
    tag: "STRATEGY & CRAFT",
    title: "Creatively Strategic, Strategically Creative",
    description:
      "We are the team of artists and strategists who shape the brand through our perfectionist approach.",
    accent: BRAND_BLUE,
  },
  {
    num: "02",
    tag: "CREATIVITY & GRIT",
    title: "Creativity, Storytelling, Perseverance",
    description:
      "We come up with the best solution for your brand. Sticklers for deadlines, we leave no stone unturned to create tangible value.",
    accent: GOLD,
  },
  {
    num: "03",
    tag: "BRAND SCIENCE",
    title: "Knowledge Geeks, Coders & Artists",
    description:
      "Powered by systematic research, we push the boundaries of creativity and solve complex problems with deep technical expertise.",
    accent: BRAND_BLUE,
  },
];

export const ACTION_LINKS = [
  {
    label: "Say Hello",
    href: "/contact-us",
    variant: "contained" as const,
  },
  {
    label: "Explore Capabilities",
    href: "/ai-transformation",
    variant: "outlined" as const,
  },
];
