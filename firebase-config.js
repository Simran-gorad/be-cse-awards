// ============================================================
// STEP 1: Go to https://firebase.google.com
// STEP 2: Create a project (free)
// STEP 3: Add a Web App
// STEP 4: Copy your config here 👇
// ============================================================

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAty5g4qa8nTRWyRJh4zLVwUhwxroi3msI",
  authDomain: "be-cse-awards.firebaseapp.com",
  databaseURL: "https://be-cse-awards-default-rtdb.firebaseio.com",
  projectId: "be-cse-awards",
  storageBucket: "be-cse-awards.firebasestorage.app",
  messagingSenderId: "584531183444",
  appId: "1:584531183444:web:2d0f0656b8ad3134fdeac"
};

// ============================================================
// THEME CONFIG — change colors here to retheme everything
// ============================================================
const THEME = {
  bg:         "#0a0a0f",       // main background
  surface:    "#13131f",       // card/panel background
  border:     "#2a1a3e",       // border color
  accent:     "#c9a84c",       // gold accent
  accentGlow: "#c9a84c44",     // gold glow (semi-transparent)
  danger:     "#8b0000",       // blood red
  dangerGlow: "#8b000066",
  text:       "#f0e6d3",       // warm white text
  textMuted:  "#7a6a5a",       // muted text
  crown:      "#ffd700",       // crown/winner gold
  silver:     "#aaa",          // second place
  bronze:     "#cd7f32",       // third place
};

// ============================================================
// AWARDS CONFIG — edit, add, remove awards here
// ============================================================
const AWARDS = [
  {
    id: "ishq_wala_love",
    title: "Ishq Wala Love 💘",
    subtitle: "Best Couple of BE CSE",
    description: "Four years of engineering... and they found something more important than CGPA.",
    mode: "nominees", // "nominees" or "open"
    nominees: [
      { id: "n1", name: "Grishma 💗 Sahil" },
      { id: "n2", name: "Prachi 💗 Soham" },
      { id: "n3", name: "Pankaj 💗 Anushka" },
      { id: "n4", name: "Pankaj 💗 Samarth" },
    ]
  },
  {
    id: "flirt_master",
    title: "The Redirect 😏",
    subtitle: "Most Flirting Skills in BE CSE",
    description: "You know. I know. We know.",
    mode: "open",
  },
  {
    id: "anna_daata",
    title: "Anna Daata 🍱",
    subtitle: "Person Whose Assignments Fed the Most People",
    description: "Humanity's greatest benefactor. The real MVP. The reason 50+ people passed.",
    mode: "open"
  },
  {
    id: "topper",
    title: "Topper Ka Topper 🧠",
    subtitle: "Biggest Nerd of BE CSE",
    description: "While we were sleeping, they were studying. While we were studying, they were sleeping — because they were already done.",
    mode: "open"
  },
    {
    id: "creative_cheater",
    title: "The Artist 🎨",
    subtitle: "Best at Cheating Creatively in Exams",
    description: "Innovation. Ingenuity. No ethical boundaries whatsoever. A true engineer.",
    mode: "nominees",
     nominees: [
      { id: "n1", name: "Dhrumil Dholakia" },
      { id: "n2", name: "Sumeet Bhagat" },
      { id: "n3", name: "Nishant Ghare" },
      { id: "n4", name: "Sahil Bhambedkar" },
    ]
  },
  {
    id: "proxy_king",
    title: "Proxy King/Queen 👻",
    subtitle: "Most Proxies Given in 4 Years",
    description: "A ghost. A legend. A saint. Their attendance was 75% but they were never actually there.",
    mode: "nominees",
   nominees: [
      { id: "n1", name: "Dhrumil Dholakia" },
      { id: "n2", name: "Priyanshu Thombare" },
      { id: "n3", name: "Krish Trivedi" },
    ]
  },
  {
    id: "raat_ka_raja",
    title: "Raat Ka Raja/Rani 🌙",
    subtitle: "Only Studied Night Before Exams and Still Passed",
    description: "3 AM. Red Bull. 10 years of syllabus. Somehow... a passing grade. Inspirational.",
    mode: "open"
  },
  {
    id: "neend_devta",
    title: "Neend Ka Devta 😴",
    subtitle: "Most Likely to Sleep in Lectures",
    description: "The lecture hall was their bedroom. The bench was their pillow. The professor was their white noise.",
    mode: "open"
  },
    {
    id: "sweetest_person",
    title: "The Sweetest Person 🌻",
    subtitle: "Sweetest Person in BE CSE",
    description: "The Sweet. Jolly. Retriever Energy. Full on Daisies and lilies in the garden energy.",
    mode: "nominees",
     nominees: [
      { id: "n1", name: "Nijral Chaudhary" },
      { id: "n2", name: "Ponvishal Nadar" },
      { id: "n3", name: "Shahana Sayyed" },
      { id: "n4", name: "Siddesh" },
      { id: "n5", name: "Anoushka Ingle" },
    ]
  },
  {
    id: "gyan_baba",
    title: "Gyan Baba 🗣️",
    subtitle: "Person With the Most Unnecessary Opinions",
    description: "Nobody asked. They answered anyway. Every time. For four years.",
    mode: "open"
  },
  {
    id: "zero_fucks",
    title: "Nonchalant Energy😶", 
    subtitle: "Most Nonchalant One",
    description: "Exams? Cool. Backlogs? Whatever. Life falling apart? *shrugs* It's fine.",
    mode: "nominees",
    nominees: [
      { id: "n1", name: "Amey Shelar" },
      { id: "n2", name: "Soham Kadam" },
      { id: "n3", name: "Ajay Kumbhar" },
      { id: "n4", name: "Shreyash Gardi" },
      { id: "n5", name: "Prarambhi" },
      { id: "n6", name: "Aayush Jadhav" },
    ]
  },
  {
    id: "harry_potter",
    title: "Harry Potter ⚡",
    subtitle: "Person Who Made Everything About Themselves",
    description: "The Chosen One. The Main Character. Every story somehow ended up being about them.",
    mode: "open"
  },

  {
  id: "background_character",
  title: "The Background Character 🎭",
  subtitle: "Was Here 4 Years, Still a Mystery",
  description: "Attended every lecture. Submitted every assignment. And yet — who are they? Nobody knows. Nobody asked. They preferred it that way.",
  mode: "open"
},
  {
    id: "ninad_bakra",
    title: "Ninad Sir Ka Favorite Bakra 🐐",
    subtitle: "Most Likely to Get Roasted by Ninad Sir",
    description: "Sir knew their name. Sir knew their face. Sir had opinions about their entire existence.",
    mode: "nominees",
    nominees: [
      { id: "n1", name: "Sahil Bhambedkar" },
      { id: "n2", name: "Sharvi Sawant" },
      { id: "n3", name: "Piyush Parate" },
      { id: "n4", name: "Parth Lagishetty" },
      { id: "n5", name: "Aaryan Parab" },
    ]
  },
  {
    id: "suhas_bakra",
    title: "Suhas Sir Ka Favorite Bakra... After Sahil 🐐",
    subtitle: "Most Likely to Get Roasted by Suhas Sir... Except for Sahil",
    description: "Sir knew their name. Sir knew their face. Sir had opinions about their entire existence.",
    mode: "nominees",
    nominees: [
      { id: "n1", name: "Mandar Kolpe" },
      { id: "n2", name: "Sumeet Bhagat" },
      { id: "n3", name: "Sharvi Sawant" },
      { id: "n4", name: "Brett D'souza" },
      { id: "n5", name: "Nishant Ghare" },
    ]
  },
  {
    id: "grace_marks",
    title: "Ek Aur Chance 🙏",
    subtitle: "Person Who Asked for Grace Marks with Zero Shame",
    description: "Knocked on the professor's door with the confidence of someone who studied. They did not study.",
    mode: "open"
  },

  {
    id: "linkedin_star",
    title: "LinkedIn Superstar, Reality Unknown 💼",
    subtitle: "Most Impressive LinkedIn vs Most Chaotic Real Life",
    description: "On LinkedIn: 'Passionate engineer | 5 internships | Leadership skills'. In reality: hasn't submitted an assignment since 2022.",
    mode: "open"
  },

  {
  id: "borrowed_forgotten",
  title: "Borrowed & Forgotten 💸",
  subtitle: "Most Likely to Borrow and Never Return",
  description: "Money. Notes. Charger. Umbrella. Dignity. Gone. They took it all and somehow it's your fault for asking back.",
  mode: "open"
},
    {
    id: "back_bitch",
    title: "Back Bitching Champion 🐍",
    subtitle: "Person who is most likely to talk behind someone's back but say it to their face",
    description: "'Oh I was just talking about you, but in a good way!' *proceeds to say something shady*",
    mode: "open"
  },
];

