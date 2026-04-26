import { Story } from "@/types";

export const heroStory: Story = {
  id: "hero-1",
  slug: "big-derby-dramatic-last-minute-winner",
  title: "Big Derby Ends in Dramatic Last-Minute Winner",
  excerpt:
    "A tactical battle turned chaotic in extra time as the away side snatched all three points in front of a sold-out crowd.",
  content:
    "The derby delivered everything fans hoped for: intensity, tactical chess, and late drama. Both managers adjusted shape repeatedly to control midfield, but the game opened up after the 75th minute. A stoppage-time transition led to the winning goal, sparking wild celebrations from the away supporters.",
  category: "Football",
  readTime: "6 min read",
  author: "Arjun Mehta"
};

export const trendingStories: Story[] = [
  {
    id: "1",
    slug: "star-all-rounder-returns-for-decisive-t20-clash",
    title: "Star All-Rounder Returns for Decisive T20 Clash",
    excerpt: "Team management confirms full fitness ahead of playoff race.",
    content:
      "After weeks of rehab, the all-rounder has rejoined full training. The coaching staff believes his return restores balance to both batting depth and death-over options, making this fixture a must-watch.",
    category: "Cricket",
    readTime: "4 min read",
    author: "Nisha Kapoor"
  },
  {
    id: "2",
    slug: "grand-slam-upset-unseeded-teen-beats-former-champion",
    title: "Grand Slam Upset: Unseeded Teen Beats Former Champion",
    excerpt: "A fearless performance stunned the center court audience.",
    content:
      "The teenager played with remarkable composure, taking the ball early and disrupting rhythm from the baseline. With this win, she enters her first major quarterfinal and becomes one of the stories of the tournament.",
    category: "Tennis",
    readTime: "5 min read",
    author: "Rahul Sinha"
  },
  {
    id: "3",
    slug: "nba-playoff-preview-3-matchups-decide-round-1",
    title: "NBA Playoff Preview: 3 Matchups That Will Decide Round 1",
    excerpt: "From pace to perimeter defense, here are the key battles.",
    content:
      "Playoff basketball often comes down to adjustments and matchup hunting. Analysts are focused on transition defense, half-court shot creation, and bench rotation minutes as the primary factors in this series.",
    category: "Basketball",
    readTime: "7 min read",
    author: "Priya Rao"
  },
  {
    id: "4",
    slug: "wwe-title-picture-changes-after-shock-main-event-finish",
    title: "WWE Title Picture Changes After Shock Main Event Finish",
    excerpt: "A disputed decision leaves fans split and a rematch looming.",
    content:
      "The controversial ending has changed the championship conversation overnight. Promos and backstage segments are expected to build toward a high-profile rematch in the next premium event cycle.",
    category: "WWE",
    readTime: "3 min read",
    author: "Kabir Anand"
  }
];

export const latestStories: Story[] = [
  {
    id: "5",
    slug: "transfer-window-live-top-clubs-track-midfield-targets",
    title: "Transfer Window Live: Top Clubs Track Midfield Targets",
    excerpt: "Negotiations intensify as deadline day approaches.",
    content:
      "Scouting teams have narrowed their shortlist to two profiles: a deep playmaker and a high-press runner. Sources indicate initial contact has begun, with final bids expected in the final week of the window.",
    category: "Football",
    readTime: "5 min read",
    author: "Ishita Nair"
  },
  {
    id: "6",
    slug: "f1-team-principal-addresses-upgrade-concerns",
    title: "Formula 1 Team Principal Addresses Upgrade Concerns",
    excerpt: "The latest package is expected to debut next race weekend.",
    content:
      "Engineers remain confident the incoming update resolves aerodynamic instability reported over long stints. The team principal emphasized patience, noting that correlation checks are still ongoing.",
    category: "F1",
    readTime: "4 min read",
    author: "Ayaan Shah"
  },
  {
    id: "7",
    slug: "badminton-finals-top-seed-sets-up-title-match",
    title: "Badminton Finals: Top Seed Sets Up Blockbuster Title Match",
    excerpt: "A clinical semi-final display keeps the title dream alive.",
    content:
      "Sharp net play and disciplined defense helped the top seed control key moments. The final is expected to be a tactical contest between two players in strong recent form.",
    category: "Badminton",
    readTime: "4 min read",
    author: "Sara Khan"
  },
  {
    id: "8",
    slug: "esports-major-underdogs-dominate-group-stage",
    title: "Esports Major: Underdogs Dominate Group Stage",
    excerpt: "Analysts call it one of the most surprising runs this season.",
    content:
      "Aggressive drafting and clean objective control powered the underdogs through the group stage. Their momentum now makes them a serious threat heading into the knockout bracket.",
    category: "Esports",
    readTime: "6 min read",
    author: "Dev Malhotra"
  }
];

export const allStories: Story[] = [heroStory, ...trendingStories, ...latestStories];
export const allCategories = ["All", ...new Set(allStories.map((story) => story.category))];
