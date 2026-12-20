export type BadgeStatus = "NOT_STARTED" | "IN_PROGRESS" | "EARNED";

export type BadgeCategory =
  "PROFILE" | "DAILY" | "WEEKLY" | "DEC_2026" | "COMMUNITY";

export interface BadgeItem {
  badgeSlug: string;
  title: string;
  description: string;
  category: BadgeCategory;
  targetCount: number;
  currentCount: number;
  status: BadgeStatus;
  iconUrl?: string;
}

export interface ReminderItem {
  id: string;
  badgeSlug: string;
  label: string;
  subtitle: string;
  timeLocal: string;
  daysOfWeek: string[];
  enabled: boolean;
}

export const INITIAL_BADGES: BadgeItem[] = [
  // 1. Profile and introductory badges
  {
    badgeSlug: "hello-world",
    title: "Hello, World!",
    description:
      "Complete the About section of your AWS Builder Center profile.",
    category: "PROFILE",
    targetCount: 1,
    currentCount: 1,
    status: "EARNED",
  },
  {
    badgeSlug: "photo-finisher",
    title: "Photo Finisher",
    description: "Upload a profile picture to your Builder Center account.",
    category: "PROFILE",
    targetCount: 1,
    currentCount: 1,
    status: "EARNED",
  },
  {
    badgeSlug: "knowledge-seeker",
    title: "Knowledge Seeker",
    description: "Read 10 different articles on AWS Builder Center.",
    category: "PROFILE",
    targetCount: 10,
    currentCount: 6,
    status: "IN_PROGRESS",
  },
  {
    badgeSlug: "discussion-debut",
    title: "Discussion Debut",
    description: "Leave your first comment on Builder Center content.",
    category: "PROFILE",
    targetCount: 1,
    currentCount: 1,
    status: "EARNED",
  },
  {
    badgeSlug: "first-wish",
    title: "First Wish",
    description:
      "Submit your first idea or feature request through AWS Wishlist.",
    category: "PROFILE",
    targetCount: 1,
    currentCount: 0,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "first-article",
    title: "First Article",
    description: "Publish your first article on AWS Builder Center.",
    category: "PROFILE",
    targetCount: 1,
    currentCount: 0,
    status: "NOT_STARTED",
  },

  // 2. Daily activity and consistency badges
  {
    badgeSlug: "7-day-visit-streak",
    title: "7-Day Visit Streak",
    description:
      "Visit AWS Builder Center at least once daily for 7 consecutive days while signed in.",
    category: "DAILY",
    targetCount: 7,
    currentCount: 4,
    status: "IN_PROGRESS",
  },
  {
    badgeSlug: "30-day-visit-streak",
    title: "30-Day Visit Streak",
    description:
      "Visit AWS Builder Center at least once daily for 30 consecutive days.",
    category: "DAILY",
    targetCount: 30,
    currentCount: 4,
    status: "IN_PROGRESS",
  },
  {
    badgeSlug: "90-day-visit-streak",
    title: "90-Day Visit Streak",
    description:
      "Visit AWS Builder Center at least once daily for 90 consecutive days.",
    category: "DAILY",
    targetCount: 90,
    currentCount: 0,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "30-day-like-streak",
    title: "30-Day Like Streak",
    description:
      "Like at least one piece of content every day for 30 consecutive days.",
    category: "DAILY",
    targetCount: 30,
    currentCount: 0,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "90-day-like-streak",
    title: "90-Day Like Streak",
    description:
      "Like at least one piece of content every day for 90 consecutive days.",
    category: "DAILY",
    targetCount: 90,
    currentCount: 0,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "90-day-comment-streak",
    title: "90-Day Comment Streak",
    description:
      "Leave at least one comment on content every day for 90 consecutive days.",
    category: "DAILY",
    targetCount: 90,
    currentCount: 0,
    status: "NOT_STARTED",
  },

  // 3. Weekly activity badges
  {
    badgeSlug: "4-week-wish-vote-streak",
    title: "4-Week Wish Vote Streak",
    description:
      "Vote on at least one AWS Wishlist idea every week for four consecutive weeks.",
    category: "WEEKLY",
    targetCount: 4,
    currentCount: 2,
    status: "IN_PROGRESS",
  },
  {
    badgeSlug: "4-week-article-publishing-streak",
    title: "4-Week Article Publishing Streak",
    description:
      "Publish at least one article every week for four consecutive weeks.",
    category: "WEEKLY",
    targetCount: 4,
    currentCount: 1,
    status: "IN_PROGRESS",
  },

  // 4. New badges introduced in December 2026
  {
    badgeSlug: "builder-on-the-go",
    title: "Builder on the Go",
    description:
      "Download the AWS Builder Center mobile application and sign in. Existing users should open the app and sign in again.",
    category: "DEC_2026",
    targetCount: 1,
    currentCount: 0,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "avid-reader",
    title: "Avid Reader",
    description: "Read 20 different articles on AWS Builder Center.",
    category: "DEC_2026",
    targetCount: 20,
    currentCount: 0,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "poll-participant",
    title: "Poll Participant",
    description: "Vote in a featured poll on AWS Builder Center.",
    category: "DEC_2026",
    targetCount: 1,
    currentCount: 0,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "poll-regular",
    title: "Poll Regular",
    description:
      "Vote in a featured poll at least once a week for four consecutive weeks.",
    category: "DEC_2026",
    targetCount: 4,
    currentCount: 0,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "45-day-like-streak",
    title: "45-Day Like Streak",
    description:
      "Like at least one piece of content every day for 45 consecutive days.",
    category: "DEC_2026",
    targetCount: 45,
    currentCount: 0,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "45-day-visit-streak",
    title: "45-Day Visit Streak",
    description:
      "Visit AWS Builder Center at least once daily for 45 consecutive days while signed in.",
    category: "DEC_2026",
    targetCount: 45,
    currentCount: 0,
    status: "NOT_STARTED",
  },

  // 5. Community contribution badge
  {
    badgeSlug: "idea-influencer",
    title: "Idea Influencer",
    description: "Receive at least 10 votes on your AWS Wishlist ideas.",
    category: "COMMUNITY",
    targetCount: 10,
    currentCount: 0,
    status: "NOT_STARTED",
  },
];

export const INITIAL_REMINDERS: ReminderItem[] = [
  {
    id: "rem-1",
    badgeSlug: "7-day-visit-streak",
    label: "Visit AWS Builder Center & sign in",
    subtitle: "DAILY goal · keep your visit streak alive",
    timeLocal: "19:00",
    daysOfWeek: ["M", "T", "W", "T", "F", "S", "S"],
    enabled: true,
  },
  {
    id: "rem-2",
    badgeSlug: "30-day-like-streak",
    label: "Like at least one post or article",
    subtitle: "DAILY goal · quick engagement check-in",
    timeLocal: "20:00",
    daysOfWeek: ["M", "T", "W", "T", "F", "S", "S"],
    enabled: true,
  },
  {
    id: "rem-3",
    badgeSlug: "4-week-wish-vote-streak",
    label: "Vote on an AWS Wishlist idea",
    subtitle: "WEEKLY goal · 1 vote per week",
    timeLocal: "18:00",
    daysOfWeek: ["M"],
    enabled: true,
  },
  {
    id: "rem-4",
    badgeSlug: "4-week-article-publishing-streak",
    label: "Publish a short Builder Center article",
    subtitle: "WEEKLY goal · share what you learned",
    timeLocal: "10:00",
    daysOfWeek: ["S"],
    enabled: false,
  },
  {
    id: "rem-5",
    badgeSlug: "poll-regular",
    label: "Vote in a featured poll",
    subtitle: "WEEKLY goal · Dec 2026 badge",
    timeLocal: "17:00",
    daysOfWeek: ["W"],
    enabled: true,
  },
];
export interface OpportunityItem {
  id: string;
  category: "HACKATHON" | "REWARD" | "LEARNING";
  badgeText: string;
  title: string;
  description: string;
  meta: string[];
  url: string;
}

export const INITIAL_OPPORTUNITIES: OpportunityItem[] = [
  {
    id: "opp-amplify-hackathon",
    category: "HACKATHON",
    badgeText: "Hackathon · Featured",
    title: "AWS Amplify Your Ideas Hackathon",
    description:
      "Build and deploy a live full-stack web application on AWS Amplify. Submit your public URL and GitHub repo under #daily-life-enhancement.",
    meta: ["Deadline: Jan 15, 2027", "Free Tier Friendly", "Web App"],
    url: "https://builder.aws.com",
  },
  {
    id: "opp-student-rewards",
    category: "REWARD",
    badgeText: "Student Rewards · 7 / 14 / 21 Badges",
    title: "AWS Builder Center Student Rewards",
    description:
      "Earn AWS credits and a Foundational certification voucher as you hit 7 ($10 credits), 14 ($20 credits), and 21 ($100 exam voucher) badge milestones, plus 12 months of AWS Skill Builder access.",
    meta: [
      "7 Badges: $10 Credits",
      "14 Badges: $20 Credits",
      "21 Badges: Exam Voucher",
    ],
    url: "https://builder.aws.com/student-rewards",
  },
  {
    id: "opp-skill-builder",
    category: "LEARNING",
    badgeText: "Learning · Self-Paced",
    title: "AWS Skill Builder & Cloud Practitioner Prep",
    description:
      "Explore interactive labs, digital courses, and practice exams to build hands-on cloud skills and prepare for the CLF-C02 exam.",
    meta: ["12-Mo Student Access", "Hands-on Labs", "CLF-C02"],
    url: "https://skillbuilder.aws",
  },
];
