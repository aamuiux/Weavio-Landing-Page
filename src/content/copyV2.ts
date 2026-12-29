// Version 2 copy, Bangla first, English second.
// Source: weavio/Weavio_Homepage_Reinvention_V2_Bangla_English.pdf (sections 01 to 17,
// contextual CTAs, demo booking experience and the report customization example).
// Punctuation adjusted for the web: no em dashes or exclamation marks in visible copy.

import type { L } from "./copy";

export { phone, phoneHref, email } from "./copy";
export const phoneL: L = { bn: "০১৬৮৭-১১০০০০", en: "01687-110000" };

/* 01 navigation */
export const nav = {
  features: { bn: "ফিচারসমূহ", en: "Features" },
  why: { bn: "কেন Weavio", en: "Why Weavio" },
  stories: { bn: "গ্রাহকদের কথা", en: "Customer Stories" },
  pricing: { bn: "মূল্য", en: "Pricing" },
  contact: { bn: "যোগাযোগ", en: "Contact" },
  demo: { bn: "ফ্রি ডেমো বুক করুন", en: "Book a Free Demo" },
  talk: { bn: "সরাসরি কথা বলুন", en: "Talk to us" },
  call: { bn: "কল করুন", en: "Call us" },
};

/* 02 hero */
export const hero = {
  kicker: { bn: "বাংলাদেশের গার্মেন্টস ও টেক্সটাইল শিল্পের জন্য তৈরি ERP", en: "ERP built for Bangladesh’s apparel & textile industry" },
  title: {
    lead: { bn: "কারখানা চলবে ", en: "Your factory runs " },
    mine: { bn: "আপনার ", en: "" },
    flips: [
      { bn: "নিয়মে।", en: "your way." },
      { bn: "পকেটে।", en: "your pocket." },
      { bn: "নির্দেশে।", en: "your command." },
    ],
    end: { bn: "ERP-\u2060ও তাই।", en: "So does your ERP." },
  },
  body: {
    bn: "মার্চেন্ডাইজিং, প্রোডাকশন, কমার্শিয়াল, HR ও পে-\u2060রোল — কারখানার প্রতিদিনের গুরুত্বপূর্ণ সব কাজ পরিচালনা করুন একটি সহজ ও কাস্টমাইজযোগ্য ERP দিয়ে।",
    en: "Merchandising, production, commercial, HR and payroll: manage all of your factory’s essential daily work in one simple, customizable ERP.",
  },
  fit: { bn: "আপনার কারখানার জন্য তৈরি। আপনার বাজেটের মধ্যেই।", en: "Built for your factory. Priced for your budget." },
  price: { bn: "সম্পূর্ণ ERP প্যাকেজ শুরু ৳১২,০০০ / মাস", en: "Complete ERP from BDT 12,000 / month" },
  primary: { bn: "ফ্রি ডেমো বুক করুন", en: "Book a Free Demo" },
  secondary: { bn: "কীভাবে কাজ করে দেখুন", en: "See How It Works" },
  facts: [
    { bn: "দেশীয় সাপোর্ট", en: "Local support" },
    { bn: "দ্রুত কাস্টমাইজেশনের সুবিধা", en: "Rapid customization" },
    { bn: "ক্লাউডভিত্তিক ERP", en: "Cloud-based ERP" },
  ],
  overview: { bn: "কারখানার সারসংক্ষেপ", en: "Factory overview" },
  stats: [
    { l: { bn: "চলমান অর্ডার", en: "Active orders" }, v: 24 },
    { l: { bn: "আজকের প্রোডাকশন", en: "Today’s production" }, v: 8240, unit: { bn: "পিস", en: "pieces" } },
    { l: { bn: "পর্যালোচনার জন্য অর্ডার", en: "Orders to review" }, v: 3, warn: true },
    { l: { bn: "আজ উপস্থিত কর্মী", en: "Employees present" }, v: 1248 },
  ],
  linesTitle: { bn: "প্রোডাকশনের অবস্থা", en: "Production overview" },
  lines: [
    { name: "Line A", pct: 86 },
    { name: "Line B", pct: 72 },
    { name: "Line C", pct: 94 },
    { name: "Line D", pct: 65 },
  ],
};

/* 03 customer credibility */
export const credibility = {
  title: { bn: "বাংলাদেশের পোশাক শিল্পের পরিচিত প্রতিষ্ঠানগুলোর সাথে আমাদের পথচলা।", en: "Working alongside familiar names in Bangladesh’s apparel industry." },
  body: { bn: "দেশের তৈরি পোশাক শিল্পের বাস্তব অভিজ্ঞতা থেকেই তৈরি হয়েছে Weavio।", en: "Built on real experience with the people and businesses behind Bangladesh’s garment manufacturing industry." },
  next: { bn: "পরের নামটা হোক আপনার কারখানার", en: "Your factory could be next" },
};

/* 04 the problem */
export const problem = {
  kicker: { bn: "একটি পরিচিত দৃশ্য", en: "Sound familiar?" },
  title: { bn: "বায়ার অর্ডারের আপডেট চেয়েছেন। উত্তরটা কি আপনার কাছে আছে?", en: "Your buyer wants an order update. Do you have the answer?" },
  // the PDF's story, one sentence per stop, with the time it costs (times are illustrative)
  steps: [
    { who: { bn: "বায়ার", en: "Buyer" }, kind: "mail", time: { bn: "১০:০২", en: "10:02" }, text: { bn: "বায়ার জানতে চান, অর্ডারটি সময়মতো শিপ হবে কি না।", en: "The buyer wants to know if the order will ship on time." } },
    { who: { bn: "মার্চেন্ডাইজিং", en: "Merchandising" }, kind: "phone", time: { bn: "১০:০৫", en: "10:05" }, text: { bn: "মার্চেন্ডাইজারকে ফোন দিলেন। তিনি প্রোডাকশন টিমের কাছ থেকে খবর নিচ্ছেন।", en: "You call merchandising. They need an update from production." } },
    { who: { bn: "প্রোডাকশন", en: "Production" }, kind: "sheet", time: { bn: "১০:৪০", en: "10:40" }, text: { bn: "প্রোডাকশন টিম Excel ফাইল আপডেট করছে।", en: "Production is updating a spreadsheet." } },
    { who: { bn: "কমার্শিয়াল", en: "Commercial" }, kind: "ship", time: { bn: "১১:১৫", en: "11:15" }, text: { bn: "কমার্শিয়াল বিভাগ থেকে শিপমেন্টের তথ্য এখনও আসেনি।", en: "Commercial hasn’t sent the latest shipment information yet." } },
    { who: { bn: "বায়ার এখনও অপেক্ষায়", en: "The buyer is still waiting" }, kind: "clock", time: { bn: "১১:৩০", en: "11:30" }, text: { bn: "একটা সাধারণ প্রশ্নের উত্তর পেতেই কথা বলতে হচ্ছে কয়েকজনের সঙ্গে।", en: "One simple question. Several phone calls." } },
  ],
  everyday: { bn: "আর এটাই যদি প্রতিদিনের চিত্র হয়?", en: "And what if this happens every day?" },
  elapsed: { bn: "১ ঘণ্টা ২৮ মিনিট পার। বায়ার এখনও উত্তর পাননি।", en: "1 hr 28 min later, still no answer." },
  pains: [
    { head: { bn: "তথ্য পেতে দেরি", en: "Delayed information" }, body: { bn: "সিদ্ধান্ত নেওয়ার সময় সঠিক রিপোর্টটি হাতে থাকে না।", en: "The report you need isn’t ready when you need to make a decision." } },
    { head: { bn: "Excel-\u2060এর ওপর নির্ভরতা", en: "Spreadsheet overload" }, body: { bn: "একই তথ্য বারবার এন্ট্রি করতে হয়, আবার হিসাবও মেলাতে হয়।", en: "Teams repeatedly enter, update and reconcile the same information." } },
    { head: { bn: "বিভাগগুলোর মধ্যে সমন্বয়ের অভাব", en: "Disconnected departments" }, body: { bn: "একটি বিভাগের কাজ কোথায় আটকে আছে, অন্য বিভাগ সময়মতো জানতে পারে না।", en: "One department doesn’t know where another department’s work stands." } },
    { head: { bn: "সফটওয়্যার আছে, সমাধান নেই", en: "Software that doesn’t fit" }, body: { bn: "ERP থাকলেও অনেক কাজ করতে হয় সফটওয়্যারের বাইরে।", en: "You have an ERP, but too much work still happens outside it." } },
  ],
  close1: { bn: "আপনার কারখানায় তথ্যের অভাব নেই। তথ্যগুলোকে এক জায়গায় এনে কাজে লাগানোর সুযোগটাই আসল বিষয়।", en: "Your factory isn’t short of information. The challenge is bringing that information together and making it useful." },
  close2: { bn: "ব্যবসা পরিচালনার চেয়ে ব্যবসার খবর জোগাড় করতেই যেন বেশি সময় না যায়।", en: "Running your business shouldn’t mean spending half your time finding out what’s happening in it." },
};

/* 05 see Weavio in action */
export const order = {
  kicker: { bn: "একটি অর্ডারের গল্প", en: "Follow an order" },
  title: { bn: "চলুন, এবার একই প্রশ্নের উত্তর Weavio দিয়ে খুঁজে দেখি।", en: "Now, let’s answer the same question with Weavio." },
  body: { bn: "ধরুন, একটি বায়ারের ৮,০০০ পিস পোশাকের অর্ডার চলছে। আপনি জানতে চাচ্ছেন, কাজ কতদূর এগিয়েছে।", en: "Imagine your factory is working on a buyer’s order for 8,000 garments. You want to know how far production has progressed." },
  head: { bn: "অর্ডারের সারসংক্ষেপ", en: "Order overview" },
  status: { bn: "প্রোডাকশন চলছে", en: "In production" },
  qty: { bn: "অর্ডারের পরিমাণ", en: "Order quantity" },
  done: { bn: "সম্পন্ন", en: "Completed" },
  left: { bn: "বাকি", en: "Remaining" },
  pct: { bn: "সম্পন্ন", en: "complete" },
  depts: [
    { name: "Merchandising", state: { bn: "নিশ্চিত", en: "Confirmed" }, tone: "done", text: { bn: "বায়ারের অর্ডারের তথ্য।", en: "Review the buyer’s order information." } },
    { name: "Production", state: { bn: "চলছে", en: "In progress" }, tone: "live", text: { bn: "কত পিস তৈরি হয়েছে, কত পিস বাকি।", en: "Review completed and remaining quantities." } },
    { name: "Commercial", state: { bn: "পরবর্তী ধাপ", en: "Up next" }, tone: "next", text: { bn: "শিপমেন্ট-সংক্রান্ত তথ্য পর্যালোচনা করুন।", en: "Review shipment-related information." } },
  ],
  // sample order; the four lines add up to 6,200 of 8,000 and match the spreadsheet in the problem scene
  details: {
    view: { bn: "বিস্তারিত", en: "Details" },
    buyer: {
      name: "Sample Buyer Ltd.",
      mail: "orders@samplebuyer.example",
      fields: [
        { l: { bn: "পণ্য", en: "Item" }, v: { bn: "পোলো শার্ট", en: "Polo shirt" } },
        { l: { bn: "পরিমাণ", en: "Quantity" }, v: { bn: "৮,০০০ পিস", en: "8,000 pcs" } },
        { l: { bn: "রং ও সাইজ", en: "Colours and sizes" }, v: { bn: "৪ রং, S থেকে XL", en: "4 colours, S to XL" } },
        { l: { bn: "স্যাম্পল", en: "Sample" }, v: { bn: "অনুমোদিত", en: "Approved" } },
        { l: { bn: "শিপমেন্ট", en: "Ship date" }, v: { bn: "বুধবার", en: "Wednesday" } },
        { l: { bn: "শেষ বার্তা", en: "Last message" }, v: { bn: "আজ ১০:০২", en: "Today, 10:02" } },
      ],
    },
    lines: [
      { name: "Line A", plan: 2150, done: 1980 },
      { name: "Line B", plan: 2000, done: 1240 },
      { name: "Line C", plan: 1950, done: 1560 },
      { name: "Line D", plan: 1900, done: 1420 },
    ],
    papers: {
      fields: [
        { l: { bn: "শিপমেন্ট", en: "Ship date" }, v: { bn: "বুধবার", en: "Wednesday" } },
        { l: { bn: "পোর্ট", en: "Port" }, v: { bn: "চট্টগ্রাম", en: "Chattogram" } },
        { l: { bn: "পরিমাণ", en: "Quantity" }, v: { bn: "৮,০০০ পিস", en: "8,000 pcs" } },
      ],
      docs: [
        { name: "Commercial invoice", ok: true, state: { bn: "তৈরি", en: "Ready" } },
        { name: "Packing list", ok: false, state: { bn: "খসড়া", en: "Draft" } },
        { name: "Vessel booking", ok: false, state: { bn: "অপেক্ষায়", en: "Pending" } },
        { name: "Bill of lading", ok: false, state: { bn: "শিপমেন্টের পর", en: "After shipment" } },
      ],
    },
  },
  asked: { bn: "বায়ারের প্রশ্ন ১০:০২-এ। উত্তর একই স্ক্রিনে।", en: "Buyer asked at 10:02. The answer is on one screen." },
  why: { bn: "একটি অর্ডারের তথ্য কোথায় খুঁজতে হবে, তা নিয়ে প্রতিবার নতুন করে ভাবতে হবে কেন?", en: "Why should finding an order update involve so much work?" },
  first: { bn: "যে তথ্য দরকার, সেই তথ্য সহজে পাওয়াই হওয়া উচিত একটি ERP-\u2060এর প্রথম কাজ।", en: "The first job of your ERP should be making the information you need easier to access." },
  bring: { bn: "নিজের কারখানার একটি অর্ডার নিয়ে Weavio-\u2060এর ডেমো দেখুন।", en: "Bring an order from your own factory. Let’s walk through it together." },
  cta: { bn: "আমার কারখানার জন্য ডেমো চাই", en: "Request a Personalized Demo" },
};

/* 06 the Weavio ecosystem */
export const ecosystem = {
  title: { bn: "কারখানার বিভাগগুলো আলাদা। তাদের কাজগুলো আলাদা নয়।", en: "Different departments. One connected factory." },
  p1: { bn: "মার্চেন্ডাইজিংয়ের একটি অর্ডারের ওপর নির্ভর করে প্রোডাকশনের কাজ। প্রোডাকশনের অগ্রগতির সঙ্গে সম্পর্ক রয়েছে শিপমেন্টের। আর পুরো কার্যক্রমের পেছনে রয়েছে আপনার জনবল।", en: "Production depends on merchandising. Shipment preparation depends on production progress. And behind every operation are the people who make it happen." },
  p2: { bn: "Weavio এই গুরুত্বপূর্ণ বিভাগগুলোর কাজকে একটি ERP-\u2060এর আওতায় নিয়ে আসে।", en: "Weavio brings your key factory departments together in one ERP." },
  hub: { bn: "একটি ERP-\u2060তে কারখানার গুরুত্বপূর্ণ সব বিভাগ", en: "Your core factory operations in one ERP" },
  roles: [
    { head: { bn: "মালিকদের জন্য", en: "For owners" }, body: { bn: "কারখানার গুরুত্বপূর্ণ কার্যক্রম সম্পর্কে আরও স্পষ্ট ধারণা।", en: "A clearer picture of your factory’s operations." } },
    { head: { bn: "ম্যানেজমেন্টের জন্য", en: "For management" }, body: { bn: "বিভাগগুলোর মধ্যে সমন্বয় এবং সময়মতো সিদ্ধান্ত নেওয়ার সুবিধা।", en: "Better coordination and more timely decisions." } },
    { head: { bn: "কর্মীদের জন্য", en: "For employees" }, body: { bn: "প্রতিদিনের কাজ আরও সহজে এবং গোছানোভাবে করার সুযোগ।", en: "A simpler, more organized way to work." } },
  ],
  line: { bn: "কারখানার প্রতিটি বিভাগ নিজের কাজ করবে। কিন্তু বিচ্ছিন্নভাবে নয়।", en: "Every department does its own job. None should have to work in isolation." },
};

/* 07 the Weavio difference */
export const custom = {
  kicker: { bn: "একটি ERP, যা আপনার ব্যবসার সাথে বদলাতে পারে", en: "An ERP that evolves with your business" },
  title: { bn: "সব কারখানা তো এক নিয়মে চলে না। তাহলে সব কারখানার ERP কেন এক নিয়মে চলবে?", en: "No two factories work alike. Why should their ERPs?" },
  p1: { bn: "একেকটি কারখানার কাজের পদ্ধতি একেক রকম।", en: "Every factory has its own way of working." },
  p2: { bn: "আপনার ম্যানেজমেন্ট যে প্রোডাকশন রিপোর্ট দেখতে চায়, অন্য প্রতিষ্ঠানের ম্যানেজমেন্ট হয়তো সেটি চায় না। আপনার একটি ফর্মে এমন কিছু তথ্য দরকার হতে পারে, যা অন্য কারখানার জন্য একেবারেই অপ্রয়োজনীয়।", en: "Your management may need a different production report. Your team might require additional information on an existing form. Your factory may have workflows that another factory doesn’t need." },
  p3: { bn: "অনেক ERP-\u2060তে এই ছোট ছোট পরিবর্তন করতেও বড় ডেভেলপমেন্টের কাজ হয়ে দাঁড়ায়।", en: "With many conventional ERP systems, even relatively small changes can turn into significant development projects." },
  built: { bn: "Weavio তৈরি হয়েছে এই সমস্যাটি মাথায় রেখে।", en: "Weavio was built with a different approach." },
  asks: [
    { head: { bn: "নতুন ধরনের রিপোর্ট দরকার?", en: "Need a different report?" }, body: { bn: "আপনার প্রতিষ্ঠানের প্রয়োজন অনুযায়ী রিপোর্ট তৈরির সুযোগ।", en: "Adapt reporting to your management’s requirements." } },
    { head: { bn: "ইন্টারফেস পরিবর্তন করতে চান?", en: "Need a different interface?" }, body: { bn: "প্রয়োজন অনুযায়ী ফর্ম ও স্ক্রিন কাস্টমাইজ করার সুবিধা।", en: "Customize forms and screens around your team’s needs." } },
    { head: { bn: "কাজের পদ্ধতি বদলেছে?", en: "Changing a business process?" }, body: { bn: "নতুন প্রয়োজন অনুযায়ী সফটওয়্যারের সংশ্লিষ্ট অংশ পরিবর্তনের সুযোগ।", en: "Adapt the relevant parts of the ERP as your workflows evolve." } },
    { head: { bn: "একটি নতুন মডিউল দরকার?", en: "Need an entirely new module?" }, body: { bn: "Weavio-\u2060এর নিজস্ব প্রযুক্তির মাধ্যমে নতুন মডিউল দ্রুত তৈরির সুবিধা।", en: "Extend Weavio using its built-in development capabilities." } },
  ],
  techHead: { bn: "এর পেছনের প্রযুক্তি", en: "The technology behind the flexibility" },
  tech1: { bn: "Weavio-\u2060এর নিজস্ব Scripting Engine সফটওয়্যারের বিভিন্ন অংশ দ্রুত পরিবর্তন এবং নতুন ফিচার তৈরিতে আমাদের ডেভেলপমেন্ট টিমকে সাহায্য করে।", en: "Weavio’s proprietary Scripting Engine enables our development team to adapt interfaces, build new functionality and extend the platform more rapidly." },
  tech2: { bn: "ফলে প্রতিটি নতুন চাহিদাকে আলাদা একটি বড় সফটওয়্যার প্রকল্প বানানোর প্রয়োজন হয় না।", en: "Not every new business requirement needs to become a major software development project." },
  example: { bn: "উদাহরণ: একটি প্রোডাকশন রিপোর্ট কাস্টমাইজ করা", en: "Example: customizing a production report" },
  standard: { bn: "সাধারণ রিপোর্ট", en: "Standard report" },
  customized: { bn: "কাস্টমাইজড রিপোর্ট", en: "Customized report" },
  asker: { bn: "ম্যানেজমেন্টের চাহিদা", en: "What management asked for" },
  request: { bn: "কোন লাইন টার্গেট থেকে কত পিছিয়ে, রিপোর্টে সেটাও দেখতে চাই।", en: "I also want to see how far each line is from its target." },
  made: { bn: "পিস তৈরি", en: "pcs made" },
  target: { bn: "টার্গেট", en: "Target" },
  toGo: { bn: "পিস বাকি", en: "pcs to go" },
  beforeNote: { bn: "কত পিস হয়েছে জানা গেল। টার্গেট পূরণ হলো কি?", en: "You know what was made. Was the target met?" },
  afterNote: { bn: "কোন লাইনে নজর দিতে হবে, এক দেখাতেই পরিষ্কার।", en: "One look tells you which line needs attention." },
  yours: { bn: "আপনার রিপোর্ট। আপনার চাহিদা।", en: "Your report. Your requirements." },
  rows: [
    { line: "A", out: 1200, target: 1400 },
    { line: "B", out: 950, target: 1100 },
    { line: "C", out: 1350, target: 1500 },
  ],
  statement: { bn: "আপনার কারখানাকে ERP-\u2060এর সাথে মানিয়ে নিতে হবে না। ERP-\u2060কে আপনার কারখানার সাথে মানিয়ে নেওয়ার সুযোগ থাকবে।", en: "Your software should adapt to your business. Not the other way around." },
  cta: { bn: "আপনার বিশেষ চাহিদা নিয়ে আমাদের সাথে কথা বলুন", en: "Discuss Your Custom Requirements" },
  fine: { bn: "কাস্টমাইজেশনের সময়, পরিধি ও খরচ নির্ভর করে নির্দিষ্ট চাহিদার ওপর। সাবস্ক্রিপশনে সীমাহীন কাস্টমাইজেশন অন্তর্ভুক্ত নয়।", en: "Customization timelines, scope and costs depend on individual requirements. Unlimited customization is not included in the subscription." },
};

/* 08 core ERP modules */
export const modules = {
  title: { bn: "অর্ডার থেকে শিপমেন্ট। হাজিরা থেকে বেতন।", en: "From buyer orders to shipments. From attendance to payroll." },
  body: { bn: "কারখানার প্রতিটি বিভাগের দৈনন্দিন কাজের জন্য রয়েছে Weavio-\u2060এর বিশেষায়িত মডিউল।", en: "Specialized modules for the teams that keep your factory running." },
  items: [
    {
      id: "merchandising",
      name: "Merchandising",
      head: { bn: "অর্ডারের খবর থাকবে হাতের কাছে।", en: "Stay on top of every order." },
      body: { bn: "বায়ারের অর্ডার ও মার্চেন্ডাইজিংয়ের দৈনন্দিন কাজগুলো একটি নির্দিষ্ট সিস্টেমে পরিচালনা করুন।", en: "Manage buyer orders and day-to-day merchandising activities in one organized system." },
      points: [
        { bn: "অর্ডার-সংক্রান্ত তথ্য আরও গোছানোভাবে রাখুন।", en: "Keep order information organized." },
        { bn: "মার্চেন্ডাইজিংয়ের কাজের অগ্রগতি জানুন।", en: "Review merchandising progress." },
        { bn: "অন্য বিভাগের সাথে তথ্য আদান-প্রদান সহজ করুন।", en: "Make information easier to share across teams." },
      ],
      link: { bn: "Merchandising মডিউল দেখুন", en: "Explore Merchandising" },
    },
    {
      id: "production",
      name: "Production",
      head: { bn: "প্রোডাকশনের খবর জানুন। সময়মতো সিদ্ধান্ত নিন।", en: "Know how production is progressing." },
      body: { bn: "প্রোডাকশন বিভাগের কাজ এবং সংশ্লিষ্ট তথ্য একটি সিস্টেমে পরিচালনা করুন।", en: "Manage production activities and information through a dedicated system." },
      points: [
        { bn: "প্রোডাকশনের অগ্রগতি সম্পর্কে ধারণা রাখুন।", en: "Review production progress." },
        { bn: "প্রোডাকশন রিপোর্ট সহজে পর্যালোচনা করুন।", en: "Access relevant production reports." },
        { bn: "কোথায় আরও মনোযোগ দেওয়া দরকার, তা বুঝুন।", en: "Understand where attention is needed." },
      ],
      link: { bn: "Production মডিউল দেখুন", en: "Explore Production" },
    },
    {
      id: "commercial",
      name: "Commercial",
      head: { bn: "কমার্শিয়াল বিভাগের গুরুত্বপূর্ণ তথ্য আর ছড়িয়ে থাকবে না।", en: "Keep commercial operations organized." },
      body: { bn: "কমার্শিয়াল কার্যক্রম এবং সংশ্লিষ্ট নথিপত্র ও তথ্য আরও সুশৃঙ্খলভাবে পরিচালনা করুন।", en: "Bring commercial activities, documents and relevant information together." },
      points: [
        { bn: "কমার্শিয়াল তথ্য এক জায়গায় রাখুন।", en: "Organize essential commercial records." },
        { bn: "প্রয়োজনীয় তথ্য সহজে খুঁজে নিন।", en: "Make information easier to retrieve." },
        { bn: "অর্ডার ও শিপমেন্ট-সংক্রান্ত কাজের সমন্বয় সহজ করুন।", en: "Improve coordination around orders and shipments." },
      ],
      link: { bn: "Commercial মডিউল দেখুন", en: "Explore Commercial" },
    },
    {
      id: "hr",
      name: "HR & Payroll",
      head: { bn: "মাস শেষে বেতনের হিসাব নিয়ে চাপ কমান।", en: "Make month-end less complicated." },
      body: { bn: "কর্মীদের তথ্য, হাজিরা, ওভারটাইম ও পে-⁠রোলের কাজ আরও গোছানোভাবে পরিচালনা করুন।", en: "Manage employee records, attendance, overtime and payroll activities more efficiently." },
      points: [
        { bn: "কর্মীদের তথ্য একটি সিস্টেমে রাখুন।", en: "Organize employee information." },
        { bn: "হাজিরা ও ওভারটাইমের হিসাব পরিচালনা করুন।", en: "Manage attendance and overtime records." },
        { bn: "পে-⁠রোল প্রস্তুতের কাজ সহজ করুন।", en: "Simplify payroll preparation." },
      ],
      link: { bn: "HR & Payroll মডিউল দেখুন", en: "Explore HR & Payroll" },
    },
  ],
  line: { bn: "আলাদা আলাদা বিভাগের জন্য আলাদা সফটওয়্যার খোঁজার প্রয়োজন নেই।", en: "Stop looking for separate software for every department." },
  cta: { bn: "সম্পূর্ণ Weavio ERP-\u2060এর ফ্রি ডেমো নিন", en: "Explore the complete Weavio ERP" },
};

/* 09 user experience */
export const ux = {
  title: { bn: "ERP শক্তিশালী হবে। ব্যবহার করা কঠিন হবে কেন?", en: "Powerful enough for management. Simple enough for everyday work." },
  body: { bn: "ভালো সফটওয়্যার শুধু ম্যানেজমেন্টের জন্য নয়। যারা প্রতিদিন সফটওয়্যারটি ব্যবহার করেন, তাদের জন্যও ভালো হতে হবে।", en: "An ERP shouldn’t just work for the people who buy it. It should work for the people who use it every day." },
  features: [
    { head: { bn: "সহজ ইন্টারফেস", en: "Modern interfaces" }, body: { bn: "কাজের জন্য প্রয়োজনীয় তথ্য সহজে খুঁজে পাওয়ার ওপর গুরুত্ব।", en: "Designed around finding information and completing tasks." } },
    { head: { bn: "গোছানো কাজের পদ্ধতি", en: "Organized workflows" }, body: { bn: "প্রতিদিনের কাজের জন্য তৈরি নির্দিষ্ট স্ক্রিন ও ফর্ম।", en: "Dedicated screens and forms for everyday operations." } },
    { head: { bn: "ক্লাউডভিত্তিক সফটওয়্যার", en: "Cloud-based ERP" }, body: { bn: "অনুমোদিত ব্যবহারকারীদের জন্য সুবিধাজনক অ্যাক্সেস।", en: "Convenient access for authorized users." } },
    { head: { bn: "দেশীয় সাপোর্ট", en: "Local support" }, body: { bn: "প্রয়োজনের সময় কথা বলার জন্য রয়েছে আমাদের টিম।", en: "A team you can speak to when you need help." } },
  ],
  see: {
    title: { bn: "শুধু আমাদের কথা শুনবেন কেন? সফটওয়্যারটা নিজেই দেখে নিন।", en: "Don’t just take our word for it. See the software for yourself." },
    p1: { bn: "একটি ERP কেমন, সেটা বোঝার সবচেয়ে ভালো উপায় হলো সেটি ব্যবহার করে দেখা।", en: "The best way to understand an ERP is to use it." },
    p2: { bn: "দেখে নিন Weavio-\u2060এর বিভিন্ন মডিউল, ইন্টারফেস এবং প্রতিদিনের কাজগুলো কীভাবে পরিচালনা করা হয়।", en: "Explore Weavio’s modules, its interface and how everyday work is managed." },
  },
  explore: { bn: "Weavio-\u2060এর ইন্টারফেস দেখুন", en: "Explore the Weavio Interface" },
  hint: { bn: "বাঁ পাশের মডিউলে ক্লিক করে দেখুন", en: "Click a module on the left" },
  tabs: [
    { id: "dashboard", name: "Dashboard", cap: { bn: "কারখানার গুরুত্বপূর্ণ তথ্য এক নজরে।", en: "Your factory’s key figures at a glance." } },
    { id: "merchandising", name: "Merchandising", cap: { bn: "বায়ারের অর্ডার, স্টাইল ও শিপ তারিখ।", en: "Buyer orders, styles and ship dates." } },
    { id: "production", name: "Production", cap: { bn: "বুক, পিস রেট ও প্রতিদিনের এন্ট্রি।", en: "Books, piece rates and daily entries." } },
    { id: "commercial", name: "Commercial", cap: { bn: "LC, BTB ও রপ্তানি নথি।", en: "LCs, BTBs and export documents." } },
    { id: "hr", name: "HR & Payroll", cap: { bn: "হাজিরা, ওভারটাইম ও বেতন শিট।", en: "Attendance, overtime and salary sheets." } },
  ],
  team: { bn: "আপনার টিম নিজেরাই ব্যবহার করে দেখুক। তার পর সিদ্ধান্ত নিন।", en: "Let the people who will actually use the software experience it before you make a decision." },
  teamCta: { bn: "টিমসহ ডেমো বুক করুন", en: "Book a Demo for Your Team" },
};

/* 10 built for Bangladesh */
export const bangladesh = {
  title: { bn: "বাংলাদেশের পোশাক শিল্প। বাংলাদেশের বাস্তবতা। বাংলাদেশের ERP।", en: "The world knows Bangladesh for apparel. We know Bangladesh’s apparel industry." },
  p1: { bn: "গাজীপুরের একটি গার্মেন্টস কারখানা, নারায়ণগঞ্জের একটি নিটওয়্যার প্রতিষ্ঠান কিংবা সাভারের একটি বড় পোশাক প্রস্তুতকারী গ্রুপ: সবার কাজের পদ্ধতি ও চ্যালেঞ্জ এক নয়।", en: "A garment factory in Gazipur, a knitwear business in Narayanganj and a large apparel group in Savar all have their own processes, requirements and challenges." },
  p2: { bn: "এই বাস্তবতা বুঝেই তৈরি হয়েছে Weavio।", en: "Weavio was built around these realities." },
  places: [
    { key: "gazipur", bn: "গাজীপুর", en: "Gazipur", note: { bn: "গার্মেন্টস কারখানা", en: "Garment factory" } },
    { key: "narayanganj", bn: "নারায়ণগঞ্জ", en: "Narayanganj", note: { bn: "নিটওয়্যার প্রতিষ্ঠান", en: "Knitwear business" } },
    { key: "savar", bn: "সাভার", en: "Savar", note: { bn: "পোশাক প্রস্তুতকারী গ্রুপ", en: "Apparel group" } },
  ],
  pillars: [
    { head: { bn: "আমরা আপনার শিল্পের ভাষা বুঝি।", en: "We understand your industry." }, body: { bn: "মার্চেন্ডাইজিং, প্রোডাকশন, কমার্শিয়াল, হাজিরা, ওভারটাইম ও পে-⁠রোল: এগুলো আমাদের কাছে শুধু সফটওয়্যারের মডিউল নয়। এগুলো আপনার প্রতিদিনের ব্যবসার অংশ।", en: "Merchandising, production, commercial operations, attendance and payroll aren’t simply software features. They’re the everyday activities that keep your business moving." } },
    { head: { bn: "আমরা আপনার কাছেই আছি।", en: "We’re close to you." }, body: { bn: "আপনার প্রয়োজন, সমস্যা বা নতুন কোনো চাহিদা নিয়ে সরাসরি আমাদের দেশীয় টিমের সাথে কথা বলতে পারবেন।", en: "Discuss challenges, requirements and new ideas directly with a local team." } },
    { head: { bn: "আমরা আপনার বাজেটের কথাও ভাবি।", en: "We understand your economics." }, body: { bn: "আধুনিক ERP শুধু বড় বাজেটের প্রতিষ্ঠানগুলোর জন্য হবে: আমরা এই ধারণাটা বদলাতে চাই।", en: "We believe modern ERP technology should be accessible to more than just manufacturers with large software budgets." } },
  ],
  line1: { bn: "বাংলাদেশের পোশাক শিল্প বিশ্ববাজারে নিজের জায়গা তৈরি করেছে।", en: "Bangladesh’s apparel manufacturers compete on the world stage." },
  line2: { bn: "এই শিল্পের জন্য তৈরি প্রযুক্তিও হোক উন্নত, সহজ এবং সাশ্রয়ী।", en: "They deserve technology that is modern, practical and affordable." },
};

/* 11 business value */
export const value = {
  title: { bn: "ERP-\u2060এর খরচ তো হিসাব করছেন। কিন্তু ERP না থাকার খরচ কত?", en: "You know what an ERP costs. What does working without the right ERP cost?" },
  p1: { bn: "রিপোর্ট তৈরি, তথ্য খুঁজে বের করা, একই তথ্য একাধিকবার এন্ট্রি করা, বিভিন্ন বিভাগের হিসাব মেলানো: প্রতিদিন এসব কাজে কত সময় যাচ্ছে?", en: "Preparing reports. Searching for information. Updating multiple spreadsheets. Reconciling records across departments. How much time does your business spend on these tasks every month?" },
  p2: { bn: "চলুন, আপনার প্রতিষ্ঠানের জন্য একটি সম্ভাব্য হিসাব করি।", en: "Let’s run the numbers." },
  formTitle: { bn: "সম্ভাব্য সময় সাশ্রয়ের হিসাব", en: "Estimate your potential time savings" },
  inputs: {
    employees: { bn: "সংশ্লিষ্ট কর্মীর সংখ্যা", en: "Employees involved" },
    minutes: { bn: "প্রতিদিন সম্ভাব্য সাশ্রয় (মিনিট)", en: "Potential daily savings (minutes)" },
    days: { bn: "মাসে কর্মদিবস", en: "Working days per month" },
    rate: { bn: "প্রতি কর্মঘণ্টার মূল্য (৳)", en: "Value per employee-hour (BDT)" },
    plan: { bn: "Weavio প্যাকেজ", en: "Weavio subscription" },
  },
  hours: { bn: "মাসে সম্ভাব্য সময় সাশ্রয়", en: "Potential monthly time saved" },
  hoursUnit: { bn: "ঘণ্টা", en: "hrs" },
  compare: { bn: "এবার পাশাপাশি মিলিয়ে দেখুন", en: "Now put them side by side" },
  units: { people: { bn: "জন", en: "people" }, minutes: { bn: "মিনিট", en: "min" }, days: { bn: "দিন", en: "days" }, perHour: { bn: "/ ঘণ্টা", en: "/ hour" }, hour: { bn: "মিনিটে ১ ঘণ্টা", en: "min in an hour" } },
  worth: { bn: "সময়ের আনুমানিক মূল্য", en: "Estimated value of time saved" },
  barValue: { bn: "সম্ভাব্য সাশ্রয় করা সময়ের মূল্য", en: "Potential time value" },
  barSub: { bn: "Weavio-\u2060এর মাসিক সাবস্ক্রিপশন", en: "Weavio monthly subscription" },
  note: { bn: "এটি আপনার দেওয়া তথ্যের ভিত্তিতে একটি সম্ভাব্য হিসাব। প্রকৃত সময় বা নগদ অর্থ সাশ্রয়ের নিশ্চয়তা নয়। বাস্তবায়ন ও অন্যান্য খরচ অন্তর্ভুক্ত নয়।", en: "Illustrative estimation based on your inputs, not a guarantee of actual time or cash savings. Implementation and other costs are excluded." },
  close: { bn: "যে সময়টা তথ্য খুঁজতে চলে যাচ্ছে, সেই সময়টা যদি ব্যবসার আরও গুরুত্বপূর্ণ কাজে দেওয়া যেত?", en: "Imagine putting that time back into your business. A better ERP should make your organization’s time more valuable." },
};

/* 12 pricing */
export const pricing = {
  kicker: { bn: "সবার জন্য আধুনিক ERP", en: "Practical pricing. Serious software." },
  title: { bn: "আপনার কারখানা বড় হতে পারে। ERP-\u2060এর বিল বড় হতেই হবে, এমন নয়।", en: "A big factory doesn’t need a big ERP bill." },
  body: { bn: "বাংলাদেশের ছোট, মাঝারি এবং বড় পোশাক প্রস্তুতকারী প্রতিষ্ঠানগুলোর জন্য আমরা Weavio-\u2060এর মূল্য নির্ধারণ করেছি তাদের আকার ও বাজেটের কথা মাথায় রেখে।", en: "Access modern ERP technology at a price designed around the size and economics of your business." },
  complete: { bn: "সম্পূর্ণ ERP প্যাকেজ", en: "Complete ERP" },
  completeSub: "Merchandising + Production + Commercial + HR & Payroll",
  perMonth: { bn: "/ মাস", en: "/ month" },
  plans: [
    { id: "small", name: "Small", price: 12000, priceL: { bn: "৳১২,০০০", en: "BDT 12,000" }, band: { bn: "১,০০০ জন পর্যন্ত কর্মী", en: "Up to 1,000 employees" }, fit: { bn: "ছোট কারখানা ও পোশাক প্রস্তুতকারী প্রতিষ্ঠানের জন্য।", en: "For smaller factories and apparel manufacturers." } },
    { id: "medium", name: "Medium", price: 20000, priceL: { bn: "৳২০,০০০", en: "BDT 20,000" }, band: { bn: "১,০০১–৫,০০০ জন কর্মী", en: "1,001–5,000 employees" }, fit: { bn: "বর্ধনশীল পোশাক প্রস্তুতকারী প্রতিষ্ঠানের জন্য।", en: "For growing apparel manufacturing businesses." } },
    { id: "large", name: "Large", price: 30000, priceL: { bn: "৳৩০,০০০", en: "BDT 30,000" }, band: { bn: "৫,০০০ জনের বেশি কর্মী", en: "More than 5,000 employees" }, fit: { bn: "বড় পোশাক প্রস্তুতকারী প্রতিষ্ঠানগুলোর জন্য।", en: "For larger apparel manufacturing enterprises." } },
  ],
  includes: [
    { bn: "সম্পূর্ণ ERP প্যাকেজ", en: "Complete ERP suite" },
    { bn: "VAT ও Tax অন্তর্ভুক্ত", en: "VAT and tax included" },
    { bn: "Employee Database", en: "Employee database" },
    { bn: "২৪/৭ সাপোর্ট", en: "24/7 support" },
    { bn: "ফ্রি সফটওয়্যার আপডেট", en: "Free software updates" },
  ],
  planCta: { bn: "এই প্যাকেজ সম্পর্কে জানুন", en: "Discuss This Plan" },
  hrTitle: { bn: "আপাতত শুধু HR ও Payroll দরকার?", en: "Only need HR and Payroll?" },
  hrBody: { bn: "সম্পূর্ণ ERP না নিয়েও শুরু করতে পারেন।", en: "You don’t need to purchase the entire ERP to get started." },
  hrHead: [
    { bn: "প্যাকেজ", en: "Plan" },
    { bn: "কর্মীর সংখ্যা", en: "Employee count" },
    { bn: "মাসিক মূল্য", en: "Monthly price" },
  ],
  hr: [
    { name: "Small", band: { bn: "৫০ জন পর্যন্ত", en: "Up to 50" }, priceL: { bn: "৳৩,৫০০", en: "BDT 3,500" } },
    { name: "Medium", band: { bn: "৫১–১০০ জন", en: "51–100" }, priceL: { bn: "৳৫,০০০", en: "BDT 5,000" } },
    { name: "Large", band: { bn: "১০০ জনের বেশি", en: "More than 100" }, priceL: { bn: "৳৭,৫০০", en: "BDT 7,500" } },
  ],
  unsure: { bn: "কোন প্যাকেজটি আপনার প্রতিষ্ঠানের জন্য উপযুক্ত, বুঝতে পারছেন না?", en: "Not sure which plan is right for you?" },
  help: { bn: "আমাদের সাথে কথা বলুন। আপনার চাহিদা অনুযায়ী সঠিক প্যাকেজটি বেছে নিতে সাহায্য করব।", en: "Let’s discuss your requirements and find the right fit for your business." },
  helpCta: { bn: "আপনার কারখানার জন্য প্যাকেজ বেছে নিন", en: "Find the Right Plan for Your Factory" },
};

/* 13 customer stories */
export const stories = {
  title: { bn: "Weavio নিয়ে আমাদের কথা তো শুনলেন। এবার শুনুন যারা ব্যবহার করছেন, তাদের কথা।", en: "Don’t just take our word for it. Hear from the people running factories." },
  body: { bn: "একটি ERP কতটা কাজে আসে, সেটি সবচেয়ে ভালো বলতে পারবেন যারা প্রতিদিন কারখানার কাজে সফটওয়্যারটি ব্যবহার করেন।", en: "The people who use Weavio every day are best placed to explain how it fits into their business." },
  items: [
    {
      company: "Aman Knittings",
      img: "/stories/aman-knittings.jpg",
      logo: undefined,
      head: { bn: "সহজ ও গোছানো সফটওয়্যারের অভিজ্ঞতা", en: "A simpler way to stay organized" },
      body: { bn: "তাদের দৈনন্দিন কাজ সংগঠিত রাখার ক্ষেত্রে Weavio-\u2060এর ব্যবহারযোগ্যতা সম্পর্কে জানুন।", en: "Discover their experience with Weavio’s usability and its role in organizing everyday operations." },
      quote: "Just found the right software for us. Weavio is simple and just what we need to keep us organized and competent.",
    },
    {
      company: "Matrix Sweater",
      img: "/stories/matrix-sweater.jpg",
      logo: undefined,
      head: { bn: "একটি উপযুক্ত সফটওয়্যার খুঁজে পাওয়ার অভিজ্ঞতা", en: "Finding the right software for their business" },
      body: { bn: "অন্য সফটওয়্যার ব্যবহারের পর Weavio বেছে নেওয়ার অভিজ্ঞতা সম্পর্কে জানুন।", en: "Learn about their experience of evaluating other software before choosing Weavio." },
      quote: "We at Matrix Sweaters Ltd have tried a couple of other softwares that left us unsatisfied. It’s been a while with Weavio and we think we are all set and satisfied.",
    },
    {
      company: "Pretty Group",
      img: "/stories/pretty-group.jpg",
      logo: "/clients/pretty-group.png",
      head: { bn: "দৈনন্দিন কার্যক্রম এক সফটওয়্যারের আওতায় আনা", en: "Bringing daily operations together" },
      body: { bn: "টিমের সফটওয়্যারের সাথে মানিয়ে নেওয়া ও কার্যক্রম পরিচালনার অভিজ্ঞতা সম্পর্কে জানুন।", en: "Discover their team’s experience adopting Weavio and organizing their operational activities." },
      quote: "Weavio has increased our efficiency by threefold. The onboarding curve was low and our whole team quickly got accustomed to using the software. Our whole operation cycle, from day to day activities to bigger picture organization, is housed in one single software.",
    },
  ],
};

/* 14 implementation and onboarding */
export const start = {
  title: { bn: "নতুন ERP নেওয়া মানেই কি কারখানার সবকিছু বদলে ফেলতে হবে?", en: "Changing your ERP doesn’t have to mean changing everything." },
  p1: { bn: "একটি চলমান কারখানায় নতুন সফটওয়্যার নিয়ে আসার ক্ষেত্রে অনেক বিষয় ভাবতে হয়।", en: "Introducing new software into a running factory is a significant decision." },
  questions: [
    { bn: "পুরোনো তথ্যের কী হবে?", en: "What happens to your existing data?" },
    { bn: "কর্মীরা নতুন সফটওয়্যার শিখতে পারবেন তো?", en: "How will your employees learn the software?" },
    { bn: "বর্তমান কাজের পদ্ধতির সাথে সফটওয়্যারটি মানিয়ে নেওয়া যাবে তো?", en: "Can it accommodate your established processes?" },
  ],
  p2: { bn: "চলুন, ধাপে ধাপে এগোই।", en: "Let’s work through these questions together." },
  steps: [
    { head: { bn: "আপনার কারখানাকে বুঝি", en: "Understand your factory" }, body: { bn: "আপনার বর্তমান সফটওয়্যার, কাজের পদ্ধতি এবং সমস্যাগুলো নিয়ে প্রথমে কথা বলব।", en: "Discuss the way your business works today, including existing software, challenges and requirements." } },
    { head: { bn: "আপনার কাজের সাথে মিলিয়ে ডেমো দেখাই", en: "Experience Weavio in action" }, body: { bn: "আপনার টিম যে ধরনের কাজ করে, সেসব কাজ Weavio-\u2060তে কীভাবে করা যায়, তা দেখব।", en: "Walk through the workflows and modules relevant to your business." } },
    { head: { bn: "প্রয়োজন অনুযায়ী পরিকল্পনা করি", en: "Plan your implementation" }, body: { bn: "কাস্টমাইজেশন, পুরোনো তথ্য স্থানান্তর, প্রশিক্ষণ, খরচ এবং বাস্তবায়নের সময়সূচি ঠিক করি।", en: "Agree on customization requirements, data migration, training, timelines and costs." } },
    { head: { bn: "টিমকে প্রস্তুত করি", en: "Prepare your team" }, body: { bn: "সম্মত পরিকল্পনা অনুযায়ী আপনার ব্যবহারকারীদের সফটওয়্যার ব্যবহারের জন্য প্রস্তুত করি।", en: "Help your users get ready to work with Weavio according to the agreed implementation plan." } },
    { head: { bn: "Weavio দিয়ে কাজ শুরু করুন", en: "Start working with Weavio" }, body: { bn: "সফটওয়্যার চালু করার পরেও আপনার প্রয়োজন অনুযায়ী আমাদের সাপোর্ট টিমের সাথে যোগাযোগ রাখুন।", en: "Stay connected with our support team as you introduce the software into your operations." } },
  ],
  noRush: { bn: "প্রথমেই ERP কেনার সিদ্ধান্ত নেওয়ার প্রয়োজন নেই।", en: "You don’t have to decide on a new ERP today." },
  first: { bn: "আগে দেখুন Weavio আপনার কারখানার জন্য কতটা উপযুক্ত।", en: "Start by finding out whether Weavio is right for your factory." },
  cta: { bn: "ফ্রি ডেমো বুক করুন", en: "Book a Free Demo" },
};

/* 15 FAQ */
export const faq = {
  title: { bn: "Weavio নিয়ে আপনার কিছু প্রশ্ন থাকতে পারে।", en: "Everything you might want to know before choosing Weavio." },
  items: [
    { q: { bn: "Weavio কী?", en: "What is Weavio?" }, a: { bn: "Weavio বাংলাদেশের গার্মেন্টস, টেক্সটাইল ও পোশাক প্রস্তুতকারী প্রতিষ্ঠানের জন্য তৈরি একটি ERP। এর মাধ্যমে মার্চেন্ডাইজিং, প্রোডাকশন, কমার্শিয়াল, HR ও পে-⁠রোলের কাজ পরিচালনা করা যায়।", en: "Weavio is an ERP built for garment, textile and apparel manufacturers in Bangladesh. It helps businesses manage merchandising, production, commercial operations, HR and payroll." } },
    { q: { bn: "আমাদের কারখানার কাজের পদ্ধতি অন্যদের থেকে আলাদা। Weavio কি কাস্টমাইজ করা যাবে?", en: "Can Weavio be customized for our factory?" }, a: { bn: "হ্যাঁ। Weavio-\u2060এর নিজস্ব Scripting Engine সফটওয়্যারের ইন্টারফেস, নির্দিষ্ট কাজের পদ্ধতি এবং মডিউল প্রয়োজন অনুযায়ী পরিবর্তনের সুযোগ দেয়। আপনার চাহিদা নিয়ে আমাদের সাথে কথা বলুন।", en: "Yes. Weavio’s proprietary scripting engine enables our development team to adapt interfaces, workflows and modules around specific organizational requirements." } },
    { q: { bn: "Weavio-\u2060এর খরচ কত?", en: "How much does Weavio cost?" }, a: { bn: "সম্পূর্ণ ERP প্যাকেজ মাসে ৳১২,০০০ থেকে শুরু। শুধু HR ও Payroll নিতে চাইলে মাসে ৳৩,৫০০ থেকে শুরু করতে পারেন।", en: "Complete ERP subscriptions start at BDT 12,000 per month. HR and Payroll-only subscriptions start at BDT 3,500 per month." } },
    { q: { bn: "আমাদের কারখানায় আগে থেকেই ERP আছে। Weavio-\u2060তে আসা যাবে?", en: "We already have an ERP. Can we move to Weavio?" }, a: { bn: "আপনার বর্তমান ERP, তথ্য এবং কাজের পদ্ধতি পর্যালোচনা করে আমাদের টিম একটি সম্ভাব্য মাইগ্রেশন পরিকল্পনা নিয়ে আলোচনা করবে।", en: "Our team can review your current system, business processes and data to discuss an appropriate migration plan." } },
    { q: { bn: "আমাদের সব কর্মী প্রযুক্তিতে দক্ষ নন। তারা কি ব্যবহার করতে পারবেন?", en: "Will our employees be able to use Weavio?" }, a: { bn: "Weavio সহজ ব্যবহার অভিজ্ঞতার ওপর গুরুত্ব দিয়ে তৈরি। সিদ্ধান্ত নেওয়ার আগে আপনার টিমকে ডেমোতে অংশ নেওয়ার সুযোগ দিন। প্রয়োজনীয় প্রশিক্ষণের পরিকল্পনাও আলোচনা করা যাবে।", en: "Weavio is designed around ease of use. We encourage your team to experience the software during a demo and discuss any necessary training requirements." } },
    { q: { bn: "Weavio ব্যবহারের জন্য নিজস্ব সার্ভার প্রয়োজন হবে?", en: "Do we need our own server?" }, a: { bn: "Weavio ক্লাউডভিত্তিক ERP। আপনার প্রতিষ্ঠানের বিশেষ হোস্টিং বা অবকাঠামোগত চাহিদা থাকলে আমাদের জানান।", en: "Weavio is a cloud-based ERP. If you have particular hosting or infrastructure requirements, please discuss them with our team." } },
    { q: { bn: "কাস্টমাইজেশন করতে কত সময় লাগে?", en: "How quickly can Weavio be customized?" }, a: { bn: "আমাদের নিজস্ব প্রযুক্তি দ্রুত পরিবর্তন করতে সাহায্য করে। তবে কাজের ধরন ও জটিলতা অনুযায়ী নির্দিষ্ট সময় ও খরচ নির্ধারণ করা হবে।", en: "Our scripting engine enables faster development of changes and new functionality. Specific timelines and costs depend on the complexity and scope of your requirements." } },
    { q: { bn: "সফটওয়্যার চালু করতে কত সময় লাগবে?", en: "How long does implementation take?" }, a: { bn: "প্রতিষ্ঠানের আকার, মডিউল, তথ্য স্থানান্তর এবং কাস্টমাইজেশনের পরিমাণের ওপর সময় নির্ভর করবে। প্রাথমিক আলোচনার পর বাস্তবায়ন পরিকল্পনা করা হবে।", en: "Implementation timelines depend on your organization’s size, selected modules, migration requirements and customization needs." } },
    { q: { bn: "আমাদের তথ্যের নিরাপত্তা কীভাবে নিশ্চিত করা হবে?", en: "How will our business data be protected?" }, a: { bn: "আপনার প্রতিষ্ঠানের ডেটা অ্যাক্সেস, হোস্টিং, ব্যাকআপ ও নিরাপত্তা-সংক্রান্ত চাহিদা নিয়ে বাস্তবায়নের আগে আমাদের টিমের সাথে আলোচনা করুন।", en: "Discuss your organization’s requirements for access control, hosting, backups and data security with our team before implementation." } },
    { q: { bn: "সফটওয়্যার চালু করার পর সাপোর্ট পাব কি?", en: "Will we receive support after implementation?" }, a: { bn: "বর্তমান প্রকাশিত প্যাকেজগুলোতে ২৪/৭ সাপোর্ট ও সফটওয়্যার আপডেট অন্তর্ভুক্ত রয়েছে। সাপোর্টের বিস্তারিত শর্ত আমাদের টিমের কাছ থেকে জেনে নিন।", en: "Our published subscription plans include 24/7 support and software updates. Contact us for the applicable support terms." } },
    { q: { bn: "কেনার আগে সফটওয়্যারটি দেখতে পারব?", en: "Can we see the software before making a decision?" }, a: { bn: "অবশ্যই। আপনার প্রতিষ্ঠানের প্রয়োজন অনুযায়ী Weavio-\u2060এর একটি ফ্রি ডেমোর ব্যবস্থা করতে আমাদের সাথে যোগাযোগ করুন।", en: "Absolutely. Book a free demo and let our team walk through the software based on your organization’s requirements." } },
  ],
  more: { bn: "আরও কোনো প্রশ্ন আছে?", en: "Have more questions?" },
  moreBody: { bn: "সরাসরি আমাদের সাথে কথা বলুন।", en: "Talk to our team." },
};

/* 16 final conversion + demo booking */
export const finale = {
  kicker: { bn: "আপনার কারখানার পরবর্তী অধ্যায়", en: "Your factory’s next chapter" },
  title: { bn: "কারখানার খবর জোগাড় করতে নয়, কারখানাকে আরও এগিয়ে নিতে সময় দিন।", en: "Spend less time chasing updates. More time moving your business forward." },
  p1: { bn: "আপনার প্রতিষ্ঠান কীভাবে কাজ করে, আমাদের জানান।", en: "Tell us how your factory works." },
  p2: { bn: "আমরা দেখাব, Weavio কীভাবে সেই কাজগুলো সহজ করতে পারে।", en: "We’ll show you how Weavio can make running it easier." },
  price: { bn: "সম্পূর্ণ ERP মাত্র ৳১২,০০০/মাস থেকে।", en: "Complete ERP from just BDT 12,000/month." },
  call: { bn: "অথবা সরাসরি কথা বলুন", en: "Or talk to us directly" },
  motto: { bn: "আপনার কারখানা। আপনার নিয়ম। আপনার ERP।", en: "Your factory. Your rules. Your ERP." },
  formTitle: { bn: "চলুন, আপনার কারখানা নিয়ে কথা বলি।", en: "Let’s talk about your factory." },
  formSub: { bn: "আপনার প্রতিষ্ঠানের প্রয়োজন অনুযায়ী আমরা একটি ফ্রি ডেমোর ব্যবস্থা করব।", en: "We’ll arrange a free demo around your organization’s requirements." },
  fields: {
    name: { label: { bn: "আপনার নাম", en: "Your name" }, ph: { bn: "পূর্ণ নাম", en: "Full name" } },
    company: { label: { bn: "প্রতিষ্ঠানের নাম", en: "Company name" }, ph: { bn: "কারখানা বা প্রতিষ্ঠানের নাম", en: "Factory or company name" } },
    mobile: { label: { bn: "মোবাইল নম্বর", en: "Mobile number" }, ph: { bn: "01XXXXXXXXX", en: "01XXXXXXXXX" } },
    title: { label: { bn: "পদবি", en: "Job title" }, ph: { bn: "আপনার পদবি", en: "Your job title" } },
    size: {
      label: { bn: "প্রতিষ্ঠানের কর্মী সংখ্যা", en: "Number of employees" },
      ph: { bn: "নির্বাচন করুন", en: "Select" },
      opts: [
        { bn: "১,০০০ বা কম", en: "1,000 or fewer" },
        { bn: "১,০০১–৫,০০০", en: "1,001–5,000" },
        { bn: "৫,০০০ এর বেশি", en: "More than 5,000" },
      ],
    },
    interest: {
      label: { bn: "কোন বিষয়ে আগ্রহী?", en: "What are you interested in?" },
      ph: { bn: "নির্বাচন করুন", en: "Select" },
      opts: [
        { bn: "সম্পূর্ণ ERP", en: "Complete ERP" },
        { bn: "HR & Payroll", en: "HR & Payroll" },
        { bn: "কাস্টমাইজেশন", en: "Customization" },
        { bn: "অন্যান্য", en: "Other" },
      ],
    },
    notes: { label: { bn: "বিশেষ কোনো চাহিদা থাকলে জানাতে পারেন", en: "Any specific requirements?" }, ph: { bn: "ঐচ্ছিক", en: "Optional" } },
  },
  submit: { bn: "ডেমো বুক করুন", en: "Book a Demo" },
  after: { bn: "আমাদের টিম আপনার সাথে যোগাযোগ করবে।", en: "Our team will get in touch with you." },
  sending: { bn: "পাঠানো হচ্ছে", en: "Sending" },
  required: { bn: "এই তথ্যটি দরকার", en: "This is required" },
  badMobile: { bn: "১১ সংখ্যার মোবাইল নম্বর দিন, 01 দিয়ে শুরু", en: "Enter an 11-digit mobile number starting with 01" },
  thanks: { bn: "ধন্যবাদ। আপনার ডেমোর অনুরোধটি আমরা পেয়েছি।", en: "Thank you. We’ve received your demo request." },
  thanksBody: { bn: "আপনার প্রতিষ্ঠানের প্রয়োজন নিয়ে কথা বলার জন্য আমাদের টিম আপনার সাথে যোগাযোগ করবে।", en: "Our team will be in touch to discuss your organization’s requirements and arrange your personalized demonstration." },
  error: { bn: "পাঠানো যায়নি। আবার চেষ্টা করুন অথবা সরাসরি কল করুন।", en: "We couldn’t send that. Try again or call us directly." },
};

/* 17 footer */
export const footer = {
  about: { bn: "বাংলাদেশের গার্মেন্টস ও টেক্সটাইল শিল্পের জন্য তৈরি সহজ, আধুনিক ও কাস্টমাইজযোগ্য ERP।", en: "Modern, easy-to-use and customizable ERP built for Bangladesh’s apparel and textile industry." },
  software: { bn: "আমাদের সফটওয়্যার", en: "Our software" },
  aboutTitle: { bn: "Weavio সম্পর্কে", en: "About Weavio" },
  aboutLinks: [
    { href: "#custom", bn: "কেন Weavio", en: "Why Weavio" },
    { href: "#stories", bn: "গ্রাহকদের কথা", en: "Customer Stories" },
    { href: "#pricing", bn: "মূল্য ও প্যাকেজ", en: "Pricing & Plans" },
    { href: "#faq", bn: "সাপোর্ট ও যোগাযোগ", en: "Support & Contact" },
  ],
  contact: { bn: "যোগাযোগ করুন", en: "Talk to us" },
  address: "Sel Rose N Dale, 116 Kazi Nazrul Islam Avenue, Dhaka 1205, Bangladesh",
  rights: { bn: "© ২০২৬ Weavio. সর্বস্বত্ব সংরক্ষিত।", en: "© 2026 Weavio. All rights reserved." },
};
