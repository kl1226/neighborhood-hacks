import type { Hackathon, PrizeSection } from "./types";
import { getPrizeSectionValue } from "./prize-values";

const ESTIMATED_PARTICIPANTS = 500;
const PROJECT_AAL_FIRST = { credits: 1500, value: 30 };
const PROJECT_AAL_SECOND = { credits: 1000, value: 20 };
const PROJECT_AAL_THIRD = { credits: 500, value: 10 };
const PROJECT_AAL_PARTICIPANT = { credits: 250, value: 5 };

const DIMMER_FIRST = { label: "Lifetime of Dimmer Pro", value: 400 };
const DIMMER_SECOND = { label: "3 years of Dimmer Pro", value: 120 };
const DIMMER_THIRD = { label: "2 years of Dimmer Pro", value: 80 };
const DIMMER_PARTICIPANT = { label: "1 month of Dimmer Pro", value: 5 };

const MOJOAUTH_LICENSE = { label: "MojoAuth one-year license", value: 600 };
const VIGILANCE_LICENSE = { label: "1-year Vigilance Core license", value: 348 };
const VIGILANCE_FINALISTS = 7;

const MOMEN_FIRST = { label: "Momen Credits", value: 2000 };
const MOMEN_PARTICIPANT = { label: "Momen Credits", value: 100 };

const FULMINARE_WINNER = { label: "3 months of Fulminare’s Maximus Plan", value: 144 };
const FULMINARE_PARTICIPANT = { label: "1 month of Fulminare’s Lumen Plan", value: 8 };

const CODECRAFTERS_FIRST = { label: "2-year CodeCrafters VIP membership", value: 720 };
const CODECRAFTERS_SECOND = { label: "1-year CodeCrafters VIP membership", value: 360 };
const CODECRAFTERS_THIRD = { label: "6-month CodeCrafters VIP membership", value: 180 };

const prizes: PrizeSection = {
  overall: [
    {
      place: "🥇",
      title: "FIRST PLACE",
      value: `$${PROJECT_AAL_FIRST.value + DIMMER_FIRST.value + MOJOAUTH_LICENSE.value + VIGILANCE_LICENSE.value + MOMEN_FIRST.value + FULMINARE_WINNER.value + CODECRAFTERS_FIRST.value}+`,
      valueAmount: PROJECT_AAL_FIRST.value + DIMMER_FIRST.value + MOJOAUTH_LICENSE.value + VIGILANCE_LICENSE.value + MOMEN_FIRST.value + FULMINARE_WINNER.value + CODECRAFTERS_FIRST.value,
      winners: 1,
      highlight: true,
      noCashFootnote: true,
      items: [
        { label: "First Place Certificate" },
        { label: `${CODECRAFTERS_FIRST.label} for every member of the winning team`, note: `$${CODECRAFTERS_FIRST.value} worth per team member` },
        { label: `${PROJECT_AAL_FIRST.credits} ProjectAAL credits`, note: `$${PROJECT_AAL_FIRST.value} worth` },
        { label: DIMMER_FIRST.label, note: `$${DIMMER_FIRST.value} worth` },
        { label: MOJOAUTH_LICENSE.label, note: `$${MOJOAUTH_LICENSE.value} worth` },
        { label: VIGILANCE_LICENSE.label, note: `$${VIGILANCE_LICENSE.value} worth` },
        { label: FULMINARE_WINNER.label, note: `$${FULMINARE_WINNER.value} worth` },
        { label: MOMEN_FIRST.label, note: `$${MOMEN_FIRST.value.toLocaleString("en-US")} worth` },
      ],
      certificate: "Neighborhood Hacks First Place Certificate",
    },
    {
      place: "🥈",
      title: "SECOND PLACE",
      value: `$${PROJECT_AAL_SECOND.value + DIMMER_SECOND.value + MOJOAUTH_LICENSE.value + VIGILANCE_LICENSE.value + FULMINARE_WINNER.value + CODECRAFTERS_SECOND.value}+`,
      valueAmount: PROJECT_AAL_SECOND.value + DIMMER_SECOND.value + MOJOAUTH_LICENSE.value + VIGILANCE_LICENSE.value + FULMINARE_WINNER.value + CODECRAFTERS_SECOND.value,
      winners: 1,
      noCashFootnote: true,
      items: [
        { label: "Second Place Certificate" },
        { label: `${CODECRAFTERS_SECOND.label} for every member of the winning team`, note: `$${CODECRAFTERS_SECOND.value} worth per team member` },
        { label: `${PROJECT_AAL_SECOND.credits} ProjectAAL credits`, note: `$${PROJECT_AAL_SECOND.value} worth` },
        { label: DIMMER_SECOND.label, note: `$${DIMMER_SECOND.value} worth` },
        { label: MOJOAUTH_LICENSE.label, note: `$${MOJOAUTH_LICENSE.value} worth` },
        { label: VIGILANCE_LICENSE.label, note: `$${VIGILANCE_LICENSE.value} worth` },
        { label: FULMINARE_WINNER.label, note: `$${FULMINARE_WINNER.value} worth` },
      ],
      certificate: "Neighborhood Hacks Second Place Certificate",
    },
    {
      place: "🥉",
      title: "THIRD PLACE",
      value: `$${PROJECT_AAL_THIRD.value + DIMMER_THIRD.value + MOJOAUTH_LICENSE.value + VIGILANCE_LICENSE.value + FULMINARE_WINNER.value + CODECRAFTERS_THIRD.value}+`,
      valueAmount: PROJECT_AAL_THIRD.value + DIMMER_THIRD.value + MOJOAUTH_LICENSE.value + VIGILANCE_LICENSE.value + FULMINARE_WINNER.value + CODECRAFTERS_THIRD.value,
      winners: 1,
      noCashFootnote: true,
      items: [
        { label: "Third Place Certificate" },
        { label: `${CODECRAFTERS_THIRD.label} for every member of the winning team`, note: `$${CODECRAFTERS_THIRD.value} worth per team member` },
        { label: `${PROJECT_AAL_THIRD.credits} ProjectAAL credits`, note: `$${PROJECT_AAL_THIRD.value} worth` },
        { label: DIMMER_THIRD.label, note: `$${DIMMER_THIRD.value} worth` },
        { label: MOJOAUTH_LICENSE.label, note: `$${MOJOAUTH_LICENSE.value} worth` },
        { label: VIGILANCE_LICENSE.label, note: `$${VIGILANCE_LICENSE.value} worth` },
        { label: FULMINARE_WINNER.label, note: `$${FULMINARE_WINNER.value} worth` },
      ],
      certificate: "Neighborhood Hacks Third Place Certificate",
    },
  ],
  category: [
    {
      title: "BEST USE OF MEDO — FIRST PLACE",
      value: "$10",
      valueAmount: 10,
      winners: 1,
      noCashFootnote: true,
      items: [{ label: "1,000 MeDo credits", note: "$10 worth" }],
    },
    {
      title: "BEST USE OF MEDO — SECOND PLACE",
      value: "$5",
      valueAmount: 5,
      winners: 1,
      noCashFootnote: true,
      items: [{ label: "500 MeDo credits", note: "$5 worth" }],
    },
    {
      title: "BEST USE OF MEDO — THIRD PLACE",
      value: "$3",
      valueAmount: 3,
      winners: 1,
      noCashFootnote: true,
      items: [{ label: "300 MeDo credits", note: "$3 worth" }],
    },
    {
      title: "BEST USE OF MEDO — EXCELLENCE AWARD",
      value: "$1",
      valueAmount: 1,
      winners: 1,
      noCashFootnote: true,
      items: [{ label: "100 MeDo credits (one team)", note: "$1 worth" }],
    },
  ],
  participant: [
    {
      title: "FULMINARE PARTICIPATION AWARD",
      value: `$${FULMINARE_PARTICIPANT.value}`,
      valueAmount: FULMINARE_PARTICIPANT.value,
      winners: ESTIMATED_PARTICIPANTS,
      winnerLabel: "ALL PARTICIPANTS",
      description: `All participants receive ${FULMINARE_PARTICIPANT.label} ($${FULMINARE_PARTICIPANT.value} worth).`,
      noCashFootnote: true,
    },
    {
      title: "MOMEN PARTICIPATION AWARD",
      value: `$${MOMEN_PARTICIPANT.value}`,
      valueAmount: MOMEN_PARTICIPANT.value,
      winners: ESTIMATED_PARTICIPANTS,
      winnerLabel: "ALL PARTICIPANTS",
      description: `All participants receive ${MOMEN_PARTICIPANT.label} ($${MOMEN_PARTICIPANT.value} worth).`,
      noCashFootnote: true,
    },
    {
      title: "VIGILANCE FINALIST AWARD",
      value: `$${VIGILANCE_LICENSE.value}`,
      valueAmount: VIGILANCE_LICENSE.value,
      winners: VIGILANCE_FINALISTS,
      winnerLabel: "7 ADDITIONAL FINALISTS",
      description: `Seven finalists outside the top three each receive a ${VIGILANCE_LICENSE.label} ($${VIGILANCE_LICENSE.value} worth).`,
      noCashFootnote: true,
    },
    {
      title: "PROJECTAAL PARTICIPATION AWARD",
      value: `$${PROJECT_AAL_PARTICIPANT.value}`,
      valueAmount: PROJECT_AAL_PARTICIPANT.value,
      winners: ESTIMATED_PARTICIPANTS,
      description: `Every participant receives ${PROJECT_AAL_PARTICIPANT.credits} ProjectAAL credits ($${PROJECT_AAL_PARTICIPANT.value} worth), based on an estimated ${ESTIMATED_PARTICIPANTS} participants.`,
      noCashFootnote: true,
    },
    {
      title: "DIMMER PRO PARTICIPANT AWARD",
      value: `$${DIMMER_PARTICIPANT.value}`,
      valueAmount: DIMMER_PARTICIPANT.value,
      winners: ESTIMATED_PARTICIPANTS,
      winnerLabel: "ALL PARTICIPANTS",
      description: `All participants receive ${DIMMER_PARTICIPANT.label.toLowerCase()} ($${DIMMER_PARTICIPANT.value} worth).`,
      noCashFootnote: true,
    },
  ],
};

const totalPrizeValue = getPrizeSectionValue(prizes);

export const hackathonAccessibility2027: Hackathon = {
  slug: "accessibility-2027",
  displayName: "Neighborhood Hacks: Accessibility Challenge 2027",
  shortName: "Accessibility Challenge 2027",
  heroLabel: "2027 — ACCESSIBILITY CHALLENGE",
  status: "current",
  format: "Virtual hackathon",
  dateLabel: "Submissions: January 14–18, 2027",
  locationLabel: "Worldwide",
  teamLabel: "Individual or team (flexible)",
  ageLabel: "Students ages 13+",
  participantCountLabel: "Registration open",
  prizeValueLabel: `$${totalPrizeValue.toLocaleString("en-US")} in sponsor prizes`,
  description:
    "Neighborhood Hacks: Accessibility Challenge 2027 is a global hackathon for high school and college students to build technology that improves accessibility for people with disabilities. Identify a real accessibility barrier and develop a practical solution that makes everyday life more accessible, inclusive, and independent.",
  prompt: {
    title: "THE CHALLENGE",
    text: "Build a technological solution that addresses a real accessibility barrier for people with disabilities.",
    note: "You may use any technology, including software, AI, games, or hardware.",
  },
  tracksIntro:
    "These tracks are suggestions, not restrictions. Any project that meaningfully improves accessibility is welcome.",
  tracks: [
    { num: "01", title: "DIGITAL ACCESSIBILITY", description: "Make digital products, websites, and apps easier to access and use." },
    { num: "02", title: "COMMUNICATION & SENSORY ACCESSIBILITY", description: "Support communication and access for people with sensory disabilities." },
    { num: "03", title: "INDEPENDENT LIVING & MOBILITY", description: "Tools that support daily independence, navigation, and mobility." },
    { num: "04", title: "LEARNING & COGNITIVE ACCESSIBILITY", description: "Make learning and information easier to understand and use." },
    { num: "05", title: "ASSISTIVE TECHNOLOGY", description: "Build assistive tools that help people accomplish everyday tasks." },
  ],
  timeline: [
    { date: "OPEN NOW", title: "REGISTRATION OPENS", description: "Registration is open now on Devpost." },
    { date: "January 14 · 11:00 PM CST", title: "SUBMISSIONS OPEN", description: "The official hacking period and project submission window begin." },
    { date: "January 18 · 11:45 PM CST", title: "SUBMISSIONS CLOSE", description: "Submit your completed project on Devpost before the deadline." },
    { date: "January 19", title: "JUDGING BEGINS", description: "Judges begin reviewing submissions against the published rubric." },
    { date: "TBD", title: "JUDGING ENDS", description: "The judging end date will be announced." },
    { date: "TBD", title: "WINNERS ANNOUNCED", description: "The winners will be announced after judging is complete." },
  ],
  judgingRounds: [
    { round: "1", title: "SUBMISSION REVIEW", judges: "JUDGES", description: "Judges review complete submissions, demos, and source code." },
    { round: "2", title: "WINNER SELECTION", judges: "JUDGES", description: "Projects are scored against the rubric and winners are selected." },
  ],
  rubric: [
    { criterion: "ACCESSIBILITY IMPACT", weight: "25%", what: "Would the solution meaningfully reduce accessibility barriers and improve independence, inclusion, or quality of life?" },
    { criterion: "PROBLEM UNDERSTANDING", weight: "20%", what: "Does the team identify a real, specific accessibility barrier and demonstrate an understanding of the people affected?" },
    { criterion: "TECHNICAL EXECUTION", weight: "20%", what: "Does the solution work? Is it well-built, reliable, and technically impressive given the time available?" },
    { criterion: "CREATIVITY & INNOVATION", weight: "15%", what: "Does the project introduce an original approach or meaningfully improve existing accessibility solutions?" },
    { criterion: "USABILITY & PRACTICALITY", weight: "10%", what: "Can the intended users realistically access and use the solution? Does its design accommodate their needs?" },
    { criterion: "PRESENTATION & CLARITY", weight: "10%", what: "Can the team clearly explain the problem, demonstrate their solution, and communicate their technical decisions?" },
  ],
  rubricNote: "how submissions will be scored",
  prizes,
  sponsors: [
    {
      name: "CodeCrafters",
      tier: "supporting",
      contribution: "CodeCrafters: VIP memberships for every member of each winning team: 2 years ($720 per member) for first place, 1 year ($360 per member) for second place, and 6 months ($180 per member) for third place",
      logo: "/sponsors/CodeCraftersLogoWhite.svg",
      logoClassName: "!w-64 sm:!w-80",
      url: "https://codecrafters.io/",
    },
    {
      name: "Fulminare",
      tier: "supporting",
      contribution: "Fulminare: 3 months of the Maximus Plan ($144 each) for the top three winners and 1 month of the Lumen Plan ($8 each) for all participants",
      logo: "/sponsors/FulminareLogo.png",
      url: "https://fulmina.re",
    },
    {
      name: "Momen",
      tier: "supporting",
      contribution: "Momen: $2,000 in Momen credits for first place and $100 in Momen credits for every participant",
      logo: "/sponsors/Momen-logo-2026.png",
      logoClassName: "!w-64 sm:!w-80 rounded-sm bg-off-white px-3 py-2",
      url: "https://momen.app/",
    },
    {
      name: "MeDo",
      tier: "supporting",
      contribution: "MeDo: 1,900 credits ($19 total) for the Best Use of MeDo Award, including first, second, third place, and one Excellence Award team",
      logo: "/sponsors/MeDoLogo.png",
      url: "https://medo.dev/",
    },
    {
      name: "Vigilance",
      tier: "supporting",
      contribution: "Vigilance: ten 1-year Vigilance Core licenses worth $348 each ($3,480 total), for the top three winners and seven additional finalists",
      logo: "/sponsors/VigilanceLogo.png",
      url: "https://vigihq.com/",
    },
    {
      name: "MojoAuth",
      tier: "supporting",
      contribution: "MojoAuth: three one-year licenses worth $600 each ($1,800 total) for first, second, and third place",
      logo: "/sponsors/mojoauth.svg",
      logoClassName: "invert",
      url: "https://mojoauth.com/",
    },
    {
      name: "ProjectAAL",
      tier: "supporting",
      contribution:
        "ProjectAAL: 1500 credits for first ($30), 1000 for second ($20), 500 for third ($10), and 250 credits for every participant ($5 each)",
      logo: "/sponsors/ProjectAALLogoWhite.png",
      url: "https://projectaal.com/",
    },
    {
      name: "Dimmer",
      tier: "supporting",
      contribution: "Dimmer: sponsor of Neighborhood Hacks",
      logo: "/sponsors/dimmerlogowhite.png",
      url: "https://usedimmer.com",
    },
    {
      name: "Lineage",
      tier: "supporting",
      contribution: "Lineage: sponsor of Neighborhood Hacks",
      logo: "/sponsors/LineageLogoCream.png",
      url: "https://uselineage.dev",
    },
  ],
  partners: [],
  judgeCompanies: [],
  judges: [
    { name: "Caleb Gleason", title: "Co-Founder", company: "Neighborhood Hacks", image: "/judges/CalebGleason.jpeg" },
    { name: "Evgenii Novikov", title: "Senior Software Engineer", company: "Sber", image: "/judges/EugeneNovikov.jpeg" },
    { name: "Chahat Gupta", title: "Senior Business Analyst, Commercial Fraud Strategy", company: "Capital One", image: "/judges/ChahatGupta.jpeg" },
    { name: "Rahul Ratra", title: "Staff Software Engineer", company: "Walmart", credential: "IEEE Senior Member", image: "/judges/RahulRatra.jpg" },
    { name: "Sanjit Neelam", title: "Machine Learning Engineer", company: "Tesla", image: "/judges/SanjitNeelam.jpg" },
    { name: "Aaditya Yadav", title: "Research Engineer", company: "Nvidia", image: "/judges/AadityaYadav.jpeg" },
    { name: "Diksha Thakur", title: "Software Engineer II", company: "Reddit", image: "/judges/DikshaThakur.jpg" },
  ],
  rules: [
    { title: "1. ELIGIBILITY", bullets: ["Open to students ages 13+ worldwide.", "Companies/professional organizations are excluded from participation.", "All countries/territories, excluding standard exceptions (see Devpost rules for full details)."] },
    { title: "2. REGISTRATION", style: "paper", bullets: ["Register on Devpost individually or with a team.", "Join the Discord and follow official Neighborhood Hacks announcements."] },
    { title: "3. WHAT YOU CAN BUILD", style: "rough", tilt: "right", bullets: ["Build a technological solution that addresses a real accessibility barrier for people with disabilities.", "You may use any technology, including software, AI, games, or hardware."] },
    { title: "4. SUBMISSION REQUIREMENTS", style: "dashed", intro: "Submit the following on Devpost:", bullets: ["Project name", "Elevator pitch (short 1–2 sentence summary)", "Full written description (Inspiration, What it does, How we built it, Challenges we ran into, Accomplishments that we're proud of, What we learned, What's next)", "Demo video (under 4 minutes)", "Live demo link (functional website/platform judges can test)", "Public GitHub repository"] },
    { title: "5. JUDGING", style: "paper", paragraphs: ["Submissions are judged against the published Accessibility Challenge rubric: Accessibility Impact, Problem Understanding, Technical Execution, Creativity & Innovation, Usability & Practicality, and Presentation & Clarity."] },
  ],
  submissionRequirements: [
    "Project name",
    "Elevator pitch (short 1–2 sentence summary)",
    "Full written description (Inspiration, What it does, How we built it, Challenges we ran into, Accomplishments that we're proud of, What we learned, What's next)",
    "Demo video (under 4 minutes)",
    "Live demo link",
    "Public GitHub repository",
  ],
  devpostUrl: "https://neighborhood-hacks-access-27.devpost.com",
  devpostCtaLabel: "REGISTER ON DEVPOST",
  discordUrl: "https://discord.gg/rS2nmaqpzG",
  hasResults: false,
  winners: [],
  stats: [
    { label: "Submission window", value: "Jan 14, 11 PM CST – Jan 18, 11:45 PM CST" },
    { label: "Format", value: "Virtual" },
    { label: "Prize", value: `$${totalPrizeValue.toLocaleString("en-US")} in prizes` },
    { label: "Focus", value: "Accessibility" },
  ],
  seoDescription:
    "Neighborhood Hacks: Accessibility Challenge 2027 is a global student hackathon to build technology that improves accessibility for people with disabilities.",
};
