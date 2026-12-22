export type BadgeStatus = "NOT_STARTED" | "IN_PROGRESS" | "EARNED";

export type BadgeCategory =
  "MILESTONE" | "READING" | "COMMUNITY" | "BUILDING" | "STREAK";

export interface BadgeItem {
  badgeSlug: string;
  title: string;
  description: string;
  category: BadgeCategory;
  currentCount: number;
  targetCount: number;
  status: BadgeStatus;
}

export interface ReminderItem {
  id: string;
  badgeSlug: string;
  label: string;
  subtitle: string;
  timeLocal: string;
  days: string[];
  enabled: boolean;
}

export const SEED_BADGES: BadgeItem[] = [
  {
    badgeSlug: "hello-world",
    title: "Hello, World!",
    description:
      "Create your AWS Builder Center profile and complete onboarding.",
    category: "MILESTONE",
    currentCount: 0,
    targetCount: 1,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "photo-finisher",
    title: "Photo Finisher",
    description: "Upload a profile photo to personalize your builder account.",
    category: "MILESTONE",
    currentCount: 0,
    targetCount: 1,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "bio-builder",
    title: "Bio Builder",
    description: "Add a short bio sharing what you are learning or building.",
    category: "MILESTONE",
    currentCount: 0,
    targetCount: 1,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "first-mobile-login",
    title: "First Mobile Login",
    description:
      "Download the AWS Builder Center mobile app and log in for the first time.",
    category: "MILESTONE",
    currentCount: 0,
    targetCount: 1,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "7-day-visit-streak",
    title: "7-Day Visit Streak",
    description: "Sign in to AWS Builder Center 7 days in a row.",
    category: "STREAK",
    currentCount: 0,
    targetCount: 7,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "14-day-visit-streak",
    title: "14-Day Visit Streak",
    description: "Keep your Builder Center check-in streak alive for 14 days.",
    category: "STREAK",
    currentCount: 0,
    targetCount: 14,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "45-day-login-streak",
    title: "45-Day Login Streak",
    description:
      "Stay consistent and maintain a 45-day login streak on AWS Builder Center.",
    category: "STREAK",
    currentCount: 0,
    targetCount: 45,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "45-day-like-streak",
    title: "45-Day Like Streak",
    description:
      "Like one article or post that inspires you every day for 45 days.",
    category: "STREAK",
    currentCount: 0,
    targetCount: 45,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "first-article",
    title: "First Read",
    description: "Read your first technical article on AWS Builder Center.",
    category: "READING",
    currentCount: 0,
    targetCount: 1,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "knowledge-seeker",
    title: "Knowledge Seeker",
    description: "Read 10 articles across AWS Builder Center.",
    category: "READING",
    currentCount: 0,
    targetCount: 10,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "read-20-articles",
    title: "Read 20 Articles",
    description:
      "Read 20 articles about AWS services, builder projects, or tech careers.",
    category: "READING",
    currentCount: 0,
    targetCount: 20,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "bookmark-collector",
    title: "Bookmark Collector",
    description: "Save 5 helpful articles or guides to your reading list.",
    category: "READING",
    currentCount: 0,
    targetCount: 5,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "first-vote-featured-poll",
    title: "First Vote on Featured Poll",
    description:
      "Vote in one curated featured poll on what's new in cloud and AI.",
    category: "COMMUNITY",
    currentCount: 0,
    targetCount: 1,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "4-votes-in-4-weeks",
    title: "4 Votes in 4 Weeks",
    description:
      "Return once a week for four weeks in a row to vote in featured polls.",
    category: "COMMUNITY",
    currentCount: 0,
    targetCount: 4,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "follow-builders",
    title: "Network Builder",
    description: "Follow 5 AWS builders or community leaders.",
    category: "COMMUNITY",
    currentCount: 0,
    targetCount: 5,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "join-a-space",
    title: "Space Explorer",
    description: "Join your first community Space or student group.",
    category: "COMMUNITY",
    currentCount: 0,
    targetCount: 1,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "first-post",
    title: "First Post",
    description: "Publish your first short post, tip, or learning update.",
    category: "BUILDING",
    currentCount: 0,
    targetCount: 1,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "project-sharer",
    title: "Project Sharer",
    description:
      "Share a project, demo, or architecture note with the community.",
    category: "BUILDING",
    currentCount: 0,
    targetCount: 1,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "workshop-learner",
    title: "Workshop Learner",
    description: "Complete and log a hands-on AWS workshop or tutorial.",
    category: "BUILDING",
    currentCount: 0,
    targetCount: 1,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "event-attendee",
    title: "Event Attendee",
    description:
      "Attend an AWS Student Builder meetup, webinar, or live session.",
    category: "COMMUNITY",
    currentCount: 0,
    targetCount: 1,
    status: "NOT_STARTED",
  },
  {
    badgeSlug: "student-champion",
    title: "Builder Champion",
    description:
      "Share your progress and invite another student to start building.",
    category: "MILESTONE",
    currentCount: 0,
    targetCount: 1,
    status: "NOT_STARTED",
  },
];

export const SEED_REMINDERS: ReminderItem[] = [];

export interface OpportunityItem {
  id: string;
  title: string;
  description: string;
  badgeText: string;
  category: "HACKATHON" | "REWARD" | "LEARNING";
  meta: string[];
  url: string;
}

export const INITIAL_OPPORTUNITIES: OpportunityItem[] = [
  {
    id: "opp-student-rewards",
    title: "AWS Builder Center Student Rewards",
    description:
      "Earn AWS credits and exam vouchers as you hit the 7, 14, and 21 badge milestones on AWS Builder Center.",
    badgeText: "Student Rewards · Credits & Vouchers",
    category: "REWARD",
    meta: ["7 badges = $10", "14 badges = $20", "21 badges = Exam voucher"],
    url: "https://builder.aws.com",
  },
  {
    id: "opp-skill-builder",
    title: "AWS Skill Builder Learning Plans",
    description:
      "Explore free digital courses, hands-on labs, and Cloud Practitioner prep aligned with your student builder goals.",
    badgeText: "Self-Paced Learning",
    category: "LEARNING",
    meta: ["Free tier available", "CLF-C02 prep", "Hands-on labs"],
    url: "https://explore.skillbuilder.aws",
  },
  {
    id: "opp-community-hackathons",
    title: "AWS Student & Community Hackathons",
    description:
      "Build real cloud projects, submit demos, and compete with student builders across the AWS community.",
    badgeText: "Build & Compete",
    category: "HACKATHON",
    meta: ["Open to students", "Portfolio projects", "Prizes & badges"],
    url: "https://builder.aws.com/build",
  },
];
