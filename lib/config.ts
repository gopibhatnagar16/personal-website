/* ------------------------------------------------------------------ *
 *  EDIT ME — site-wide content and links. Case-study copy lives in
 *  content/work/*.mdx and content/writing/*.mdx.
 * ------------------------------------------------------------------ */

// one run of text in a Slack message: plain, bold, or an @mention
// (mine = highlighted, the way Slack marks mentions of you).
export type SlackPart = string | { bold: string } | { mention: string; mine?: boolean };

export interface SlackMessage {
  name: string;
  avatar: string;
  // the message's natural width in px; it's scaled down to the item's w.
  width: number;
  highlight?: boolean;
  lines: SlackPart[][];
}

export interface CanvasItem {
  id: string;
  x: number;
  y: number;
  w: number;
  // not set for kind:"slack", which is as tall as its text.
  h?: number;
  kind: "card" | "circle" | "slack" | "square" | "polaroid" | "sticker" | "html";
  g?: number;
  rot?: number;
  caption?: string;
  // pegboard only — accessible name; falls back to caption, then the id.
  label?: string;
  slack?: SlackMessage;
  // real media — src (image) shows as-is; video (mp4/webm) autoplays muted/looped,
  // with src used as its poster frame if both are set.
  src?: string;
  video?: string;
  // kind:"html" only — path to a self-contained HTML file (own CSS/JS), rendered
  // in an iframe. Interactive on hover only; never draggable.
  html?: string;
  // tidbits only — hover tooltip caption + the outbound link opened on click.
  tip?: string;
  href?: string;
}

export const CONFIG = {
  name: "Gopi Bhatnagar",
  email: "gopibhatnagar16@gmail.com", // ← change me
  socials: {
    linkedin: "https://www.linkedin.com/in/gopibhatnagar/",
    twitter: "https://x.com/BhatnagarGopi",
    resume: "https://drive.google.com/file/d/1KIZ3gY2z7KhnayKv9bmh7TBDCgMLLrxa/view?usp=drivesdk",
  },
  timeZone: "Asia/Kolkata",
  tzLabel: "GMT+5:30",
  location: "Bangalore", // ← shown in the footer "Currently"
  lastUpdated: "July 2026", // ← footer "Last updated"
  title: "Obsessed about creating design details that awe you.",
  titleLine2: "",
  ideology: [
    "Hi, I'm Gopi Bhatnagar, a creator who cares a little too much about thoughtful solutions that transform problem statements into wilder ideas and finer intricacies. I believe great products earn trust through uncovering the correct 'why' and thoughtful craft which builds experiences with details people rarely notice, but always feel.",
    "Along the way with engineering sprints being full, I learnt to ship them myself because why should engineers have all the fun?",
  ],

  personalHeader: "Off duty, not off imagination.",
  personalIntro:
    "Design pulled me in because it turns “what if” into something real. Away from work, I’m usually out playing a sport, deep in a non-fiction book, or trying a drink I haven’t had before.",

  // logo: each company's own brand mark, exported from Figma.
  // initial stays as the fallback if a logo ever fails to load.
  experience: [
    { name: "Razorpay", color: "#3395FF", initial: "R", year: "2023 — NOW", logo: "/logos/razorpay.png" },
    { name: "Scaler", color: "#4B47E5", initial: "S", year: "2022 — 2023", logo: "/logos/scaler.png" },
    { name: "Kidzovo", color: "#F5A623", initial: "K", year: "2022", logo: "/logos/kidzovo.png" },
    { name: "TCS", color: "#E4181C", initial: "T", year: "2021", logo: "/logos/tcs.png" },
    { name: "Wongdoody", color: "#FF4E7A", initial: "W", year: "2021", logo: "/logos/wongdoody.png" },
    { name: "Ciena", color: "#00998F", initial: "C", year: "2020", logo: "/logos/ciena.png" },
  ],

  // rows shown in Work with a year but no case-study page to open yet —
  // drop the entry once its content/work/*.mdx exists.
  unlinkedWork: [
    { title: "Surfacing rewards on company registration", year: "2026", thumb: "/work/company-registration/thumb.png" },
  ],

  // rows shown in Work without a case-study page yet
  upcomingWork: [
    { title: "Onboarding", thumb: "/work/onboarding/thumb.png", preview: "/work/onboarding/preview.png" },
  ],

  // pinned to the cutting mat — sketches, renders and clips pulled from Figma.
  // sizes/rotation/position are deliberately scattered and oversized, and
  // most still sit beyond the mat's default viewport on purpose — dragging
  // the mat (or the pieces themselves) pans them into view, like digging
  // through a real pile. t1/t2/t9 are placed to land fully in view on load
  // so the mat doesn't read empty before anyone's touched it.
  // tip/href pulled from the "tidbits" frame in the Figma file (design/MS7NHmuW2sxQjm35x4k501,
  // "June - July 2026" page) — its Frames/Hover captions/Links table maps 1:1 to these by asset.
  tidbits: [
    {
      id: "t1",
      x: 28,
      y: 96,
      w: 280,
      h: 190,
      kind: "card",
      src: "/tidbits/sketches.png",
      rot: -6,
      tip: "Sketch to render, tracked",
      href: "https://www.behance.net/gallery/144292157/Aurify-by-Spotify",
    },
    {
      id: "t2",
      x: 618,
      y: 84,
      w: 230,
      h: 200,
      kind: "card",
      src: "/tidbits/device-render.png",
      rot: 9,
      tip: "Pixels pretending to be real",
      href: "https://www.behance.net/gallery/144292157/Aurify-by-Spotify",
    },
    {
      id: "t3",
      x: 900,
      y: 120,
      w: 270,
      h: 100,
      kind: "card",
      src: "/tidbits/spotify-strip.png",
      rot: -4,
      tip: "Aurify by Spotify",
      href: "https://www.behance.net/gallery/144292157/Aurify-by-Spotify",
    },
    {
      id: "t4",
      x: -380,
      y: 380,
      w: 250,
      h: 210,
      kind: "card",
      src: "/tidbits/alphabet.png",
      rot: 5,
      tip: "Braille craft, universal design",
      href: "https://dribbble.com/shots/18310236-ASCII-Gesture-Alphabets",
    },
    {
      id: "t5",
      x: 980,
      y: 520,
      w: 280,
      h: 230,
      kind: "card",
      src: "/tidbits/comic.png",
      rot: -7,
      tip: "Cover design (feel free to judge)",
      href: "https://dribbble.com/shots/18307192-The-Pieces-of-Expression-Book-Cover",
    },
    {
      id: "t6",
      x: 180,
      y: 480,
      w: 230,
      h: 230,
      kind: "card",
      src: "/tidbits/expression-poster.png",
      rot: 6,
      tip: "Expressionism craft",
      href: "https://dribbble.com/shots/18311185-Physical-expression-of-emotion",
    },
    {
      id: "t7",
      x: 800,
      y: -270,
      w: 230,
      h: 230,
      kind: "card",
      video: "/tidbits/spiral.mp4",
      src: "/tidbits/spiral-poster.jpg",
      rot: -9,
      tip: "Creative coding experiments",
      href: "https://crawny-cook-8e3.notion.site/Creative-Coding-b5fd807b181c4584be4f375948445ee",
    },
    {
      id: "t8",
      x: 1220,
      y: 260,
      w: 260,
      h: 150,
      kind: "card",
      video: "/tidbits/adventure.mp4",
      src: "/tidbits/adventure-poster.jpg",
      rot: 4,
      tip: "Blender art (pre-AI era built)",
      href: "https://vimeo.com/manage/videos/743102543",
    },
    {
      id: "t9",
      x: 343,
      y: 150,
      w: 240,
      h: 170,
      kind: "card",
      video: "/tidbits/paper-boat.mp4",
      src: "/tidbits/paper-boat-poster.jpg",
      rot: -5,
      tip: "Paper Boat re-branding",
      href: "https://www.behance.net/gallery/109829341/Paper-Boat-x-Soda",
    },
  ] as CanvasItem[],

  // pegboard — rebuilt from the "Peg board" frame in the Figma file
  // (design/MS7NHmuW2sxQjm35x4k501, "June - July 2026" page). Polaroids +
  // laptop-sticker cutouts pinned to a fixed Personal board (not an
  // infinite-pan canvas). x/y are percentages of the board's own
  // width/height so the layout holds regardless of the board's rendered
  // size; w/h stay px. src (image) is resolved from /public/personal/.
  // html items are the two interactive widgets shared alongside the design —
  // rendered as sandboxed iframes, hover-only (see DraggableCanvas), never
  // draggable, so they're excluded from the drag-handler wiring.
  pegboard: [
    // -- top row: Slack messages + the two shared HTML widgets --
    {
      id: "charmie", x: 2, y: 3, w: 218, kind: "slack", rot: -3,
      label: "Slack message thanking me for leading the Framer SOP",
      slack: {
        name: "charmie was here", avatar: "/personal/avatars/charmie.png", width: 467, highlight: true,
        lines: [
          ["Hello ", { mention: "channel", mine: true }, ", super excited to share that our Framer SOP is finally ready 👏🏽✨"],
          ["Huge thanks to ", { mention: "Gopi Bhatnagar", mine: true }, " for putting this together and leading this effort over the last few months."],
        ],
      },
    },
    {
      id: "soni", x: 30, y: 1, w: 262, kind: "slack", rot: 3,
      label: "Slack message with feedback before a page went live",
      slack: {
        name: "Soni", avatar: "/personal/avatars/soni.png", width: 525,
        lines: [
          [{ mention: "Gopi Bhatnagar", mine: true }, " it’s coming out very well. 🙌"],
          ["Have you tested on mobile? The first fold context can be in center."],
          ["And text casing in this section."],
          ["Post this let’s take this live. Amazing job!"],
        ],
      },
    },
    { id: "unconventional", x: 57, y: 1, w: 300, h: 125, kind: "html", html: "/personal/widgets/unconventional.html" },

    // -- second row: food/lifestyle stickers, "closing time", tote, flowers, window sill --
    // stickers scaled 1.15x, polaroids scaled 1.3x (both up from the original Figma sizes)
    { id: "coffee-hand", x: 1, y: 19, w: 109, h: 173, kind: "sticker", rot: -6, src: "/personal/coffee-hand.png" },
    { id: "sandwich", x: 15, y: 18, w: 150, h: 150, kind: "sticker", rot: 5, src: "/personal/sandwich-plate.png" },
    { id: "closing-time", x: 33, y: 16, w: 176, h: 178, kind: "polaroid", rot: -4, src: "/personal/closing-time.png", caption: "Sunset did the color grading" },
    { id: "tote-bag", x: 53, y: 14, w: 150, h: 178, kind: "sticker", rot: 12, src: "/personal/tote-bag.png" },
    { id: "flower-bouquet", x: 70, y: 16, w: 138, h: 135, kind: "sticker", rot: 7, src: "/personal/flower-bouquet.png" },
    { id: "window-sill", x: 84, y: 21, w: 221, h: 224, kind: "polaroid", rot: -20, src: "/personal/window-sill.png", caption: "Bloomin' szn" },

    // -- third row: chalkboard, mug, shoe, oatmeal bowl, Nipun's message --
    { id: "chalkboard", x: 2, y: 41, w: 152, h: 200, kind: "sticker", rot: -5, src: "/personal/chalkboard-quote.png" },
    { id: "coffee-mug", x: 19, y: 45, w: 104, h: 105, kind: "sticker", rot: 0, src: "/personal/coffee-mug.png" },
    // pouch sits centrally rather than at the very top edge, with extra y
    // clearance above it (row2 ends well before y:44) so its hover pop-out
    // fan has room instead of butting against the board's top edge.
    { id: "pouch", x: 29, y: 44, w: 190, h: 180, kind: "html", html: "/personal/widgets/pouch.html" },
    { id: "sneaker", x: 47, y: 47, w: 173, h: 95, kind: "sticker", rot: -8, src: "/personal/sneaker.png" },
    { id: "oatmeal-bowl", x: 64, y: 43, w: 161, h: 131, kind: "sticker", rot: 6, src: "/personal/oatmeal-bowl.png" },

    {
      id: "nipun", x: 37, y: 39, w: 340, kind: "slack", rot: 2,
      label: "Slack message on the Rize design collaboration and its outcomes",
      slack: {
        name: "Nipun Jain (Rize Team)", avatar: "/personal/avatars/nipun.png", width: 770,
        lines: [
          ["Good design collaboration project ", { mention: "Gopi Bhatnagar", mine: true }, ". Happy with the outcomes. Waiting for the final go live."],
          [{ mention: "Soni" }, " this is what i was discussing with you few days back, happy we could pick it and complete."],
        ],
      },
    },

    // -- fourth row: camera, paper bag, vinil's message, match day --
    { id: "instax-camera", x: 1, y: 59, w: 115, h: 122, kind: "sticker", rot: -9, src: "/personal/instax-camera.png" },
    { id: "paper-bag", x: 15, y: 57, w: 143, h: 172, kind: "polaroid", rot: 4, src: "/personal/paper-bag.png", caption: "Packed with ♡" },
    {
      id: "vinil", x: 31, y: 67, w: 289, kind: "slack", rot: -3,
      label: "Slack message thanking me for shipping optimizations to production",
      slack: {
        name: "vinil", avatar: "/personal/avatars/vinil.png", width: 603,
        lines: [
          ["🚀 ", { bold: "Optimizations are now LIVE!" }],
          ["A huge thank you to ", { mention: "Gopi Bhatnagar", mine: true }, " and ", { mention: "Satyam Mishra" }, " for the quick turnaround on these changes and for staying back in office to ensure we pushed this to production successfully 🙌"],
        ],
      },
    },
    { id: "match-day", x: 77, y: 57, w: 182, h: 195, kind: "polaroid", rot: 5, src: "/personal/match-day.jpg", caption: "Love trying new workouts" },

    // -- bottom row: studio days, cosmic sticker, dinner table, mango, lunch break --
    { id: "studio-days", x: 1, y: 79, w: 150, h: 185, kind: "polaroid", rot: -7, src: "/personal/studio-days.png", caption: "Handmade = heartmade" },
    { id: "cosmic-text", x: 16, y: 83, w: 127, h: 106, kind: "sticker", rot: 8, src: "/personal/cosmic-text.png" },
    { id: "dinner-table", x: 31, y: 81, w: 137, h: 182, kind: "polaroid", rot: -5, src: "/personal/dinner-table.png", caption: "Golden hour, golden company" },
    { id: "mango-hand", x: 51, y: 78, w: 130, h: 173, kind: "polaroid", rot: 6, src: "/personal/mango-hand.png", caption: "Sunshine, but make it edible" },
    { id: "lunch-break", x: 68, y: 77, w: 150, h: 176, kind: "polaroid", rot: -6, src: "/personal/lunch-break.png", caption: "Your gut said - thank you" },

    // -- sixth row: Nikhil's conversion-lift message --
    {
      id: "nikhil", x: 68, y: 93, w: 230, kind: "slack", rot: -2,
      label: "Slack message on conversion going from 8.9% to 19%",
      slack: {
        name: "Nikhil K", avatar: "/personal/avatars/nikhil.png", width: 433,
        lines: [["Conversion improvements from 8.9% to 19% is 🔥.\nLets take the google login on homepage live ASAP.\n", { mention: "Suhas" }, " ", { mention: "Gopi Bhatnagar", mine: true }]],
      },
    },
  ] as CanvasItem[],

  photos: [
    "/photos/hero-closeup.jpg",
    "/photos/hero-thumbsup.jpg",
    "/photos/hero-mirror.jpg",
    "/photos/hero-emoji.jpg",
  ] as string[], // avatar fan (last = front)
};

export const AVATAR_GREYS = [
  "linear-gradient(135deg,#dedede,#cfcfcf)",
  "linear-gradient(135deg,#e6e6e6,#d8d8d8)",
  "linear-gradient(135deg,#eeeeee,#e0e0e0)",
  "linear-gradient(135deg,#ababab,#909090)",
];

export const SHAPE_GREYS = [
  "linear-gradient(135deg,#e8e8e4,#d8d8d3)",
  "linear-gradient(135deg,#dcdcd7,#cbcbc5)",
  "linear-gradient(135deg,#efefeb,#dedeD8)",
  "linear-gradient(135deg,#d3d3ce,#c2c2bc)",
  "linear-gradient(135deg,#e4e4df,#d2d2cc)",
  "linear-gradient(135deg,#eaeae5,#d9d9d3)",
  "linear-gradient(135deg,#d8d8d2,#c6c6c0)",
];
