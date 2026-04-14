/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const PASSWORD = "Inumchards102";

export type Category = 
  | "FUN / ICE BREAKER"
  | "SPICY / BOLD"
  | "DEEP / REAL TALK"
  | "DRINK CARDS"
  | "ACTION CARDS"
  | "CHAOS / GROUP"
  | "RELATIONSHIP / LIFE"
  | "RANDOM / FUNNY"
  | "FINAL / WILD"
  | "BONUS";

export interface Card {
  id: number;
  category: Category;
  title: string;
  description: string;
  icon?: string;
}

export const CATEGORY_COLORS: Record<Category, string> = {
  "FUN / ICE BREAKER": "from-blue-400 to-cyan-500",
  "SPICY / BOLD": "from-orange-500 to-red-600",
  "DEEP / REAL TALK": "from-purple-500 to-indigo-600",
  "DRINK CARDS": "from-yellow-400 to-orange-500",
  "ACTION CARDS": "from-green-400 to-emerald-600",
  "CHAOS / GROUP": "from-pink-500 to-rose-600",
  "RELATIONSHIP / LIFE": "from-red-400 to-pink-500",
  "RANDOM / FUNNY": "from-teal-400 to-blue-500",
  "FINAL / WILD": "from-gray-700 to-black",
  "BONUS": "from-amber-400 to-yellow-600",
};

export const CARDS: Card[] = [
  // FUN / ICE BREAKER
  { id: 1, category: "FUN / ICE BREAKER", title: "Kwento Mo", description: "Share your funniest memory ever." },
  { id: 2, category: "FUN / ICE BREAKER", title: "Cringe Reveal", description: "Tell your most embarrassing moment." },
  { id: 3, category: "FUN / ICE BREAKER", title: "First Love", description: "Describe your first crush." },
  { id: 4, category: "FUN / ICE BREAKER", title: "Weh?", description: "Tell one unbelievable story—group decides if true." },
  { id: 5, category: "FUN / ICE BREAKER", title: "Talent Check", description: "Show a hidden talent." },
  { id: 6, category: "FUN / ICE BREAKER", title: "Acting Pro", description: "Act like you’re heartbroken for 10 seconds." },
  { id: 7, category: "FUN / ICE BREAKER", title: "Dance Break", description: "Dance for 15 seconds." },
  { id: 8, category: "FUN / ICE BREAKER", title: "Singer Yarn", description: "Sing a sad song with feelings." },
  { id: 9, category: "FUN / ICE BREAKER", title: "Laugh Trip", description: "Fake laugh until someone joins you." },
  { id: 10, category: "FUN / ICE BREAKER", title: "Imitate", description: "Copy someone in the group." },

  // SPICY / BOLD
  { id: 11, category: "SPICY / BOLD", title: "Confess Now", description: "Say who your current crush is." },
  { id: 12, category: "SPICY / BOLD", title: "Message Sent", description: "Text “I miss you” to someone." },
  { id: 13, category: "SPICY / BOLD", title: "Call Time", description: "Call a random contact on speaker." },
  { id: 14, category: "SPICY / BOLD", title: "Truth Bomb", description: "Say something you’ve never told anyone here." },
  { id: 15, category: "SPICY / BOLD", title: "Red Flag", description: "Admit your toxic trait." },
  { id: 16, category: "SPICY / BOLD", title: "Green Flag", description: "Say your best relationship trait." },
  { id: 17, category: "SPICY / BOLD", title: "Ex Check", description: "Do you still miss your ex? Explain." },
  { id: 18, category: "SPICY / BOLD", title: "TOTGA", description: "Share your TOTGA story." },
  { id: 19, category: "SPICY / BOLD", title: "Date Pick", description: "Who here would you date?" },
  { id: 20, category: "SPICY / BOLD", title: "Honest Rating", description: "Rate everyone’s vibe 1–10 😆" },

  // DEEP / REAL TALK
  { id: 21, category: "DEEP / REAL TALK", title: "Silent Battle", description: "Share something you’re struggling with." },
  { id: 22, category: "DEEP / REAL TALK", title: "Pagod Ka Na Ba?", description: "Rate your life (1–10) and explain." },
  { id: 23, category: "DEEP / REAL TALK", title: "Unsaid Words", description: "What do you wish you could say to someone?" },
  { id: 24, category: "DEEP / REAL TALK", title: "Biggest Regret", description: "What do you regret the most?" },
  { id: 25, category: "DEEP / REAL TALK", title: "Miss Mo Ba?", description: "Who do you miss right now?" },
  { id: 26, category: "DEEP / REAL TALK", title: "Fear Check", description: "What scares you the most?" },
  { id: 27, category: "DEEP / REAL TALK", title: "Dream Life", description: "Describe your ideal life." },
  { id: 28, category: "DEEP / REAL TALK", title: "Lost Moment", description: "When did you feel lost?" },
  { id: 29, category: "DEEP / REAL TALK", title: "Strong Ka Ba?", description: "When did you last feel weak?" },
  { id: 30, category: "DEEP / REAL TALK", title: "Truth Inside", description: "What truth are you avoiding?" },

  // DRINK CARDS
  { id: 31, category: "DRINK CARDS", title: "Shot Now", description: "Take 1 shot." },
  { id: 32, category: "DRINK CARDS", title: "Double Trouble", description: "Take 2 shots." },
  { id: 33, category: "DRINK CARDS", title: "Buddy Shot", description: "Pick someone to drink with you." },
  { id: 34, category: "DRINK CARDS", title: "Pass It", description: "Give a shot to anyone." },
  { id: 35, category: "DRINK CARDS", title: "Group Shot", description: "Everyone drinks." },
  { id: 36, category: "DRINK CARDS", title: "Last to Drink", description: "Last person drinks twice." },
  { id: 37, category: "DRINK CARDS", title: "No Hands", description: "Drink without using hands." },
  { id: 38, category: "DRINK CARDS", title: "Waterfall", description: "Start drinking, others follow." },
  { id: 39, category: "DRINK CARDS", title: "Left Drinks", description: "Person on your left drinks." },
  { id: 40, category: "DRINK CARDS", title: "Right Drinks", description: "Person on your right drinks." },

  // ACTION CARDS
  { id: 41, category: "ACTION CARDS", title: "Model Walk", description: "Do a runway walk." },
  { id: 42, category: "ACTION CARDS", title: "Baby Talk", description: "Talk like a baby for 1 round." },
  { id: 43, category: "ACTION CARDS", title: "Accent Mode", description: "Speak in a fake accent." },
  { id: 44, category: "ACTION CARDS", title: "Freeze", description: "Freeze for 10 seconds." },
  { id: 45, category: "ACTION CARDS", title: "Animal Mode", description: "Act like an animal." },
  { id: 46, category: "ACTION CARDS", title: "Slow Motion", description: "Move in slow motion." },
  { id: 47, category: "ACTION CARDS", title: "Mirror Me", description: "Copy the player before you." },
  { id: 48, category: "ACTION CARDS", title: "One Word", description: "Talk using one word only (1 round)." },
  { id: 49, category: "ACTION CARDS", title: "No Smile", description: "Don’t smile for 1 round." },
  { id: 50, category: "ACTION CARDS", title: "Clap Game", description: "Clap randomly—others must follow." },

  // CHAOS / GROUP
  { id: 51, category: "CHAOS / GROUP", title: "Switch Seats", description: "Everyone changes seats." },
  { id: 52, category: "CHAOS / GROUP", title: "Truth Chain", description: "Everyone says 1 truth." },
  { id: 53, category: "CHAOS / GROUP", title: "Point Someone", description: "Point who is most likely to cheat 😆" },
  { id: 54, category: "CHAOS / GROUP", title: "Vote Out", description: "Group picks someone to drink." },
  { id: 55, category: "CHAOS / GROUP", title: "Most Likely", description: "Who is most likely to get rich?" },
  { id: 56, category: "CHAOS / GROUP", title: "Secret Vote", description: "Vote secretly—loser drinks." },
  { id: 57, category: "CHAOS / GROUP", title: "Laugh Punish", description: "First to laugh drinks." },
  { id: 58, category: "CHAOS / GROUP", title: "Silence Game", description: "First to speak drinks." },
  { id: 59, category: "CHAOS / GROUP", title: "Eye Contact", description: "First to break eye contact drinks." },
  { id: 60, category: "CHAOS / GROUP", title: "Group Dare", description: "Group gives 1 challenge." },

  // RELATIONSHIP / LIFE
  { id: 61, category: "RELATIONSHIP / LIFE", title: "Hard Truth", description: "Say something you learned the hard way." },
  { id: 62, category: "RELATIONSHIP / LIFE", title: "Advice Drop", description: "Give life advice." },
  { id: 63, category: "RELATIONSHIP / LIFE", title: "Pain Share", description: "Share something that hurt you." },
  { id: 64, category: "RELATIONSHIP / LIFE", title: "Move On?", description: "Have you moved on? Explain." },
  { id: 65, category: "RELATIONSHIP / LIFE", title: "Trust Issue", description: "Do you trust people easily?" },
  { id: 66, category: "RELATIONSHIP / LIFE", title: "Self Love", description: "What do you love about yourself?" },
  { id: 67, category: "RELATIONSHIP / LIFE", title: "Insecure?", description: "What’s your biggest insecurity?" },
  { id: 68, category: "RELATIONSHIP / LIFE", title: "Lesson Learned", description: "Biggest lesson in life." },
  { id: 69, category: "RELATIONSHIP / LIFE", title: "Future You", description: "Where do you see yourself in 5 years?" },
  { id: 70, category: "RELATIONSHIP / LIFE", title: "Worth It?", description: "Was your past worth it?" },

  // RANDOM / FUNNY
  { id: 71, category: "RANDOM / FUNNY", title: "What If", description: "If you were rich, what would you do?" },
  { id: 72, category: "RANDOM / FUNNY", title: "Zombie Mode", description: "How would you survive zombies?" },
  { id: 73, category: "RANDOM / FUNNY", title: "Superpower", description: "What power do you want?" },
  { id: 74, category: "RANDOM / FUNNY", title: "Time Travel", description: "Past or future?" },
  { id: 75, category: "RANDOM / FUNNY", title: "Island", description: "3 things you’ll bring?" },
  { id: 76, category: "RANDOM / FUNNY", title: "Food Only", description: "Eat 1 food forever?" },
  { id: 77, category: "RANDOM / FUNNY", title: "Dream Job", description: "What’s your dream job?" },
  { id: 78, category: "RANDOM / FUNNY", title: "Lottery", description: "What if you win tomorrow?" },
  { id: 79, category: "RANDOM / FUNNY", title: "Famous Ka", description: "If you were famous?" },
  { id: 80, category: "RANDOM / FUNNY", title: "Secret Wish", description: "Your hidden wish?" },

  // FINAL / WILD
  { id: 81, category: "FINAL / WILD", title: "Truth or Shot", description: "Answer or drink." },
  { id: 82, category: "FINAL / WILD", title: "Dare or Shot", description: "Do dare or drink." },
  { id: 83, category: "FINAL / WILD", title: "Wild Card", description: "Create your own challenge." },
  { id: 84, category: "FINAL / WILD", title: "King Card", description: "You control next 2 rounds." },
  { id: 85, category: "FINAL / WILD", title: "All Drink", description: "Everyone drinks now." },
  { id: 86, category: "FINAL / WILD", title: "Shot King", description: "Pick 3 people to drink." },
  { id: 87, category: "FINAL / WILD", title: "Chaos Pick", description: "Swap drinks with someone." },
  { id: 88, category: "FINAL / WILD", title: "Final Confess", description: "Say one truth you’ve been hiding." },
  { id: 89, category: "FINAL / WILD", title: "Last Round", description: "Everyone shares something real." },
  { id: 90, category: "FINAL / WILD", title: "All In", description: "Everyone drinks—no excuses." },

  // BONUS
  { id: 91, category: "BONUS", title: "Phone Check", description: "Show last photo." },
  { id: 92, category: "BONUS", title: "Chat Reveal", description: "Show last message." },
  { id: 93, category: "BONUS", title: "Search History", description: "Read one search 😆" },
  { id: 94, category: "BONUS", title: "Screenshot", description: "Last screenshot reveal." },
  { id: 95, category: "BONUS", title: "Gallery Scroll", description: "Scroll—stop—show." },
  { id: 96, category: "BONUS", title: "Call Log", description: "Who’s last call?" },
  { id: 97, category: "BONUS", title: "Top Contact", description: "Explain top contact." },
  { id: 98, category: "BONUS", title: "App Time", description: "Most used app?" },
  { id: 99, category: "BONUS", title: "Secret App", description: "Hidden app? 😏" },
  { id: 100, category: "BONUS", title: "End Game", description: "Say: “Worth it ba?” then drink 🍻" },
];
