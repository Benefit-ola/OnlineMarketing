// src/data/projects.ts
// ✅ Single source of truth — edit all case study content here

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  industry: string;
  platform: string;
  headline: string;
  goal: string;
  execution: string[];
};

export const projects: Project[] = [
  {
    slug: "tiktok",
    title: "Case Study 1",
    subtitle: "TikTok Growth Strategy",
    industry: "Entertainment & Media",
    platform: "TikTok",
    headline: "How I grew a brand account from 0 to 50k followers in 90 days",
    goal: "The goal was to build an engaged TikTok audience from scratch, increase brand visibility among 18–35 year olds, and drive consistent traffic to the client's website through short-form video content.",
    execution: [
      "Researched trending sounds and niche hashtags relevant to the brand",
      "Created a 3-post-per-week content calendar aligned with peak engagement times",
      "Produced short-form educational and entertaining videos under 30 seconds",
      "Collaborated with 3 micro-influencers for duet and stitch campaigns",
      "Analysed weekly performance data and iterated on top-performing formats",
    ],
  },
  {
    slug: "instagram",
    title: "Case Study 2",
    subtitle: "Community Management",
    industry: "Entertainment & Media",
    platform: "WhatsApp & Telegram",
    headline: "How I increased engagement by 120% for the 24housemedia blog brand",
    goal: "The goal was to increase visibility and engagement across the brand's WhatsApp and Telegram communities by delivering high-value content consistently and building a loyal, active subscriber base.",
    execution: [
      "Rewrote headlines and captions for clarity and emotional impact",
      "Converted long-form blog content into digestible reels and carousels",
      "Highlighted key insights as standalone posts to drive saves and shares",
      "Posted at peak engagement times based on audience activity data",
      "Set up a weekly newsletter digest sent through both channels",
    ],
  },
  {
    slug: "facebook",
    title: "Case Study 3",
    subtitle: "Facebook Community Growth",
    industry: "Lifestyle & Wellness",
    platform: "Facebook",
    headline: "How I built an active Facebook community of 10k members in 6 months",
    goal: "The goal was to transform a dormant Facebook page into a thriving community hub, increasing daily active members and organic reach without paid advertising.",
    execution: [
      "Redesigned the group structure with clear rules, pinned resources, and weekly themes",
      "Launched a daily question prompt strategy to drive organic comments",
      "Created shareable quote graphics and poll content to boost reach",
      "Engaged personally with every comment in the first 30 days to seed culture",
      "Partnered with 2 complementary pages for cross-promotion campaigns",
    ],
  },
];
