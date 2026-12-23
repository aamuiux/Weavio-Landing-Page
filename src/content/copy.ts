// All customer-facing copy, Bangla first, English second.
// Source: weavio/Weavio Homepage Reinvention _ Bangla & English.pdf
// Punctuation adjusted for the web (no em dashes in visible copy).

export type L = { bn: string; en: string };

export const phone = "01687-110000";
export const phoneHref = "tel:+8801687110000";
export const email = "hello@weavio.tech";

export const nav = {
  links: [
    { id: "features", bn: "ফিচারসমূহ", en: "Features" },
    { id: "why", bn: "কেন Weavio", en: "Why Weavio" },
    { id: "stories", bn: "গ্রাহকদের কথা", en: "Customer Stories" },
    { id: "pricing", bn: "মূল্য", en: "Pricing" },
    { id: "contact", bn: "যোগাযোগ", en: "Contact" },
  ],
  demo: { bn: "ফ্রি ডেমো বুক করুন", en: "Book a Free Demo" },
  talk: { bn: "সরাসরি কথা বলুন", en: "Talk to us" },
};

export const hero = {
  kicker: { bn: "বাংলাদেশের গার্মেন্টস ও টেক্সটাইল শিল্পের জন্য তৈরি ERP", en: "ERP built for Bangladesh’s garments and textile industry" },
  title: { bn: "কারখানা চলবে আপনার নিয়মে। ERP-\u2060ও তাই।", en: "Your factory. Your way of working. Your ERP." },
  body: {
    bn: "মার্চেন্ডাইজিং, প্রোডাকশন, কমার্শিয়াল, HR ও পে-\u2060রোল: কারখানার প্রতিদিনের গুরুত্বপূর্ণ সব কাজ পরিচালনা করুন একটি সহজ ও কাস্টমাইজযোগ্য ERP দিয়ে।",
    en: "Manage merchandising, production, commercial operations, HR and payroll in one easy-to-use, customizable ERP.",
  },
  fit: { bn: "আপনার কারখানার জন্য তৈরি। আপনার বাজেটের মধ্যেই।", en: "Built for your factory. Priced for your budget." },
  pricePre: { bn: "সম্পূর্ণ ERP প্যাকেজ শুরু", en: "Complete ERP from" },
  price: { bn: "৳১২,০০০", en: "BDT 12,000" },
  pricePost: { bn: "/ মাস", en: "/ month" },
  secondary: { bn: "কীভাবে কাজ করে দেখুন", en: "See How It Works" },
  facts: [
    { bn: "দেশীয় সাপোর্ট", en: "Local support" },
    { bn: "সহজ কাস্টমাইজেশন", en: "Easy customization" },
    { bn: "ক্লাউডভিত্তিক ERP", en: "Cloud-based ERP" },
  ],
};

export const credibility = {
  title: { bn: "দেশের তৈরি পোশাক শিল্পের পরিচিত প্রতিষ্ঠানগুলো কাজ করছে Weavio-এর সাথে।", en: "Trusted by familiar names in Bangladesh’s apparel industry." },
  body: { bn: "বাংলাদেশের গার্মেন্টস শিল্পের বাস্তব অভিজ্ঞতা থেকেই Weavio-এর পথচলা।", en: "Weavio has grown out of real experience with Bangladesh’s garment manufacturing industry." },
  logos: [
    { name: "Designtex Group", src: "/clients/design-tex.jpg", square: true },
    { name: "T-Design", src: "/clients/t-design.png" },
    { name: "Labib Group", src: "/clients/labib-group.png" },
    { name: "Unifill", src: "/clients/unifill.png" },
    { name: "Pretty Group", src: "/clients/pretty-group.png", square: true },
  ],
};

export const problems = {
  title: { bn: "ছবিটা কি আপনার পরিচিত?", en: "Sound familiar?" },
  lede: { bn: "কারখানায় কাজ হচ্ছে ঠিকই। কিন্তু সব খবর কি সময়মতো পাচ্ছেন?", en: "Your factory is running. But are you getting the information you need, when you need it?" },
  moments: [
    {
      time: { bn: "সকাল ৯টা", en: "9 AM" },
      head: { bn: "বায়ার জানতে চেয়েছেন অর্ডারের বর্তমান অবস্থা।", en: "A buyer asks for an order update." },
      body: { bn: "মার্চেন্ডাইজিং টিমকে ফোন দিলেন। তারা আবার প্রোডাকশন টিমের কাছ থেকে আপডেট নিচ্ছে।", en: "You call merchandising. They need to check with production first." },
      clutter: [
        { kind: "call", bn: "মার্চেন্ডাইজিং · কল", en: "Merchandising · call" },
        { kind: "call", bn: "প্রোডাকশন ফ্লোর · কল", en: "Production floor · call" },
      ],
    },
    {
      time: { bn: "দুপুর ১২টা", en: "12 PM" },
      head: { bn: "আজকের প্রোডাকশন টার্গেট কতটুকু পূরণ হয়েছে?", en: "How much of today’s production target has been achieved?" },
      body: { bn: "রিপোর্ট তৈরি হচ্ছে। Excel ফাইলটা এখনও হাতে আসেনি।", en: "The report is being prepared. The Excel file hasn’t arrived yet." },
      clutter: [
        { kind: "file", bn: "production_report_final_v3.xlsx", en: "production_report_final_v3.xlsx" },
        { kind: "msg", bn: "“আর ১০ মিনিট, স্যার”", en: "“Ten more minutes, sir”" },
      ],
    },
    {
      time: { bn: "বিকেল ৩টা", en: "3 PM" },
      head: { bn: "একটা শিপমেন্ট সামনে। সব কাজ কি ঠিক সময়ে শেষ হবে?", en: "A shipment is approaching. Will everything be ready on time?" },
      body: { bn: "আবার কয়েকটা ফোন, কয়েকটা মেসেজ, কয়েকজনের কাছ থেকে আপডেট।", en: "More calls, more messages, more updates to chase." },
      clutter: [
        { kind: "msg", bn: "কমার্শিয়াল · ৩টি নতুন মেসেজ", en: "Commercial · 3 new messages" },
        { kind: "call", bn: "ফিনিশিং · মিসড কল", en: "Finishing · missed call" },
        { kind: "file", bn: "packing_list_draft.xlsx", en: "packing_list_draft.xlsx" },
      ],
    },
    {
      time: { bn: "মাসের শেষ সপ্তাহ", en: "Last week of the month" },
      head: { bn: "হাজিরা, ওভারটাইম আর বেতনের হিসাব মেলাতে ব্যস্ত পুরো HR টিম।", en: "Your HR team is busy reconciling attendance, overtime and payroll." },
      body: { bn: "একটা ছোট গরমিল ঠিক করতেই চলে যাচ্ছে ঘণ্টার পর ঘণ্টা।", en: "Even a small discrepancy can take hours to resolve." },
      clutter: [
        { kind: "file", bn: "attendance_nov.xlsx", en: "attendance_nov.xlsx" },
        { kind: "file", bn: "OT_sheet_floor2.xlsx", en: "OT_sheet_floor2.xlsx" },
        { kind: "msg", bn: "“হিসাব মিলছে না”", en: "“The numbers don’t match”" },
      ],
    },
  ],
  close1: { bn: "কারখানায় তথ্যের অভাব নেই। সমস্যা হলো, তথ্যগুলো ছড়িয়ে আছে বিভিন্ন মানুষ, খাতা, Excel ফাইল আর সফটওয়্যারে।", en: "Your factory is not short of information. It is scattered across people, notebooks, spreadsheets and software." },
  close2: { bn: "যে সময়টা ব্যবসা বড় করার পেছনে দেওয়ার কথা, তার অনেকটাই চলে যাচ্ছে তথ্য খুঁজতে আর হিসাব মেলাতে।", en: "Time that could go into growing your business is spent finding information and reconciling records." },
  turn: { bn: "এবার এই কাজগুলো সহজ হোক।", en: "There should be an easier way." },
};

export const solution = {
  title: { bn: "এবার কারখানার গুরুত্বপূর্ণ সব বিভাগ কাজ করুক একই ERP-তে।", en: "Bring your factory’s key departments together in one ERP." },
  body1: { bn: "Weavio এমন একটি ERP, যেখানে আপনার মার্চেন্ডাইজিং, প্রোডাকশন, কমার্শিয়াল, HR এবং পে-রোলের কাজগুলো এক জায়গায় পরিচালনা করতে পারবেন।", en: "Weavio brings merchandising, production, commercial operations, HR and payroll into one system." },
  body2: { bn: "আলাদা আলাদা সফটওয়্যার আর ছড়িয়ে থাকা Excel ফাইলের ওপর নির্ভরতা কমান। তথ্য আদান-প্রদান সহজ করুন। ম্যানেজমেন্টের সিদ্ধান্ত নেওয়ার কাজটাও সহজ করে ফেলুন।", en: "Reduce reliance on disconnected software and scattered Excel files. Make information easier to share and management decisions easier to make." },
  roles: [
    { head: { bn: "মালিকদের জন্য", en: "For owners" }, body: { bn: "কারখানার সামগ্রিক কার্যক্রম সম্পর্কে স্পষ্ট ধারণা পাওয়া।", en: "Get a clearer view of how your factory is operating." } },
    { head: { bn: "ম্যানেজমেন্টের জন্য", en: "For management" }, body: { bn: "বিভিন্ন বিভাগের কাজের মধ্যে সমন্বয় করা এবং সময়মতো সিদ্ধান্ত নেওয়া।", en: "Coordinate work across departments and make timely decisions." } },
    { head: { bn: "কর্মীদের জন্য", en: "For employees" }, body: { bn: "প্রতিদিনের কাজ আরও সহজে, আরও গোছানোভাবে সম্পন্ন করা।", en: "Make everyday work easier and more organized." } },
  ],
  line: { bn: "কারখানার প্রতিটি বিভাগ নিজের কাজ করবে। কিন্তু বিচ্ছিন্নভাবে নয়।", en: "Every department does its own job. But no department needs to work in isolation." },
  cta: { bn: "Weavio কীভাবে কাজ করে দেখুন", en: "See how Weavio works" },
};

export const modules = {
  title: { bn: "অর্ডার পাওয়া থেকে শিপমেন্ট, আর হাজিরা থেকে বেতন: সবকিছুর জন্য আছে Weavio।", en: "From order to shipment, and from attendance to payroll, there’s Weavio." },
  body: { bn: "একটি গার্মেন্টস কারখানার প্রতিটি বিভাগের কাজ আলাদা। কিন্তু একটি বিভাগের কাজের সাথে আরেকটি বিভাগের সম্পর্ক রয়েছে। Weavio সেই কাজগুলোকে একটি ERP-এর আওতায় নিয়ে আসে।", en: "Each department in an apparel factory has a different role. Yet the work of one department affects the others. Weavio brings these operations together in a single ERP." },
  items: [
    { id: "merchandising", name: "Merchandising", head: { bn: "অর্ডারের খবর জানতে বারবার ফোন করতে হবে কেন?", en: "Why make call after call to track an order?" }, body: { bn: "বায়ারের অর্ডার এবং মার্চেন্ডাইজিংয়ের প্রতিদিনের কাজগুলো আরও গোছানোভাবে পরিচালনা করুন।", en: "Manage buyer orders and everyday merchandising activities in a more organized way." } },
    { id: "production", name: "Production", head: { bn: "প্রোডাকশনের খবর জানুন। সমস্যা বুঝুন। সময়মতো সিদ্ধান্ত নিন।", en: "Know your progress. Understand issues. Make timely decisions." }, body: { bn: "প্রোডাকশন কার্যক্রম ও সংশ্লিষ্ট তথ্য পরিচালনা করুন একটি নির্দিষ্ট সিস্টেমের মাধ্যমে।", en: "Manage production activities and related information in one dedicated system." } },
    { id: "commercial", name: "Commercial", head: { bn: "গুরুত্বপূর্ণ কমার্শিয়াল তথ্য আর ছড়িয়ে থাকবে না।", en: "Keep important commercial information together." }, body: { bn: "কমার্শিয়াল বিভাগের কাজ, নথিপত্র ও সংশ্লিষ্ট তথ্য আরও সুশৃঙ্খলভাবে পরিচালনা করুন।", en: "Organize commercial activities, documents and related information in a structured way." } },
    { id: "hr", name: "HR & Payroll", head: { bn: "হাজিরা থেকে বেতন: মাস শেষে হিসাবের চাপ কমান।", en: "From attendance to salary, reduce month-end pressure." }, body: { bn: "কর্মীদের তথ্য, হাজিরা, ওভারটাইম এবং বেতনসংক্রান্ত কার্যক্রম পরিচালনা করুন আরও সহজভাবে।", en: "Manage employee records, attendance, overtime and payroll activities more easily." } },
  ],
  line: { bn: "আলাদা বিভাগের জন্য আলাদা সফটওয়্যার খোঁজার দরকার নেই।", en: "No need to look for a different software product for each department." },
  cta: { bn: "আপনার কারখানার জন্য সম্পূর্ণ Weavio ERP দেখুন", en: "Explore the complete Weavio ERP for your factory" },
};

export const adapts = {
  title: { bn: "আপনার কারখানাকে সফটওয়্যারের নিয়মে চালাতে হবে কেন?", en: "Why should your factory have to work the way your software tells it to?" },
  p1: { bn: "একেকটি কারখানার কাজের ধরন একেক রকম।", en: "No two factories work exactly alike." },
  p2: { bn: "কোথাও প্রোডাকশন রিপোর্ট একভাবে তৈরি হয়, কোথাও অন্যভাবে। কোথাও একটি কাজের অনুমোদন দেন একজন, কোথাও লাগে একাধিক ব্যক্তির অনুমোদন। ম্যানেজমেন্টের তথ্যের চাহিদাও প্রতিষ্ঠানভেদে ভিন্ন।", en: "Production reports are prepared differently. Some tasks need one approval; others need several. Management teams have different reporting needs." },
  p3: { bn: "কিন্তু অনেক ERP সফটওয়্যারেই নির্দিষ্ট একটি পদ্ধতিতে কাজ করতে হয়। আপনার প্রতিষ্ঠানের প্রয়োজন অনুযায়ী পরিবর্তন করতে গেলেই শুরু হয় বাড়তি সময়, খরচ আর জটিলতা।", en: "Yet many ERP products expect your organization to follow a prescribed way of working. Customizing them to fit your business can add time, cost and complexity." },
  diff: { bn: "Weavio এখানে আলাদা।", en: "Weavio is different." },
  p4: { bn: "Weavio-এর নিজস্ব প্রযুক্তি ব্যবহার করে আপনার প্রতিষ্ঠানের প্রয়োজন অনুযায়ী সফটওয়্যারের বিভিন্ন অংশ পরিবর্তন এবং নতুন মডিউল তৈরি করা যায় দ্রুত।", en: "Weavio’s proprietary technology makes it possible to adapt parts of the software and develop new modules quickly, based on your organization’s requirements." },
  asks: [
    { bn: "নতুন ধরনের রিপোর্ট দরকার?", en: "Need a different kind of report?" },
    { bn: "কোনো ফর্মে নতুন তথ্য যোগ করতে চান?", en: "Want to add information to a form?" },
    { bn: "কাজের পদ্ধতি পরিবর্তন করতে হবে?", en: "Need to change a workflow?" },
    { bn: "প্রতিষ্ঠানের জন্য বিশেষ একটি মডিউল দরকার?", en: "Looking for a module specific to your business?" },
  ],
  talk: { bn: "আমাদের সাথে আপনার প্রয়োজন নিয়ে কথা বলুন।", en: "Talk to us about what you need." },
  line: { bn: "আপনার কারখানা যেমন, আপনার ERP-ও হোক তেমন।", en: "Your ERP should fit your factory, not the other way around." },
  tableHead: [
    { bn: "প্রচলিত ERP-এর সীমাবদ্ধতা", en: "Common limitations of traditional ERPs" },
    { bn: "Weavio-এর পদ্ধতি", en: "The Weavio approach" },
  ],
  rows: [
    [{ bn: "নির্ধারিত পদ্ধতিতে কাজ করার চাপ", en: "Pressure to follow predefined processes" }, { bn: "প্রতিষ্ঠানের কাজের ধরন অনুযায়ী পরিবর্তনের সুযোগ", en: "Flexibility to adapt to the organization’s workflows" }],
    [{ bn: "নতুন চাহিদা বাস্তবায়নে দীর্ঘ ডেভেলপমেন্ট প্রক্রিয়া হতে পারে", en: "New requirements may involve lengthy development cycles" }, { bn: "নিজস্ব স্ক্রিপ্টিং ইঞ্জিনের মাধ্যমে দ্রুত পরিবর্তনের সুবিধা", en: "Faster changes through a proprietary scripting engine" }],
    [{ bn: "ব্যবহারকারীদের জন্য জটিল ইন্টারফেস হতে পারে", en: "User interfaces can be complex" }, { bn: "সহজ ও আধুনিক ব্যবহার অভিজ্ঞতার ওপর গুরুত্ব", en: "Emphasis on a modern, easy-to-use experience" }],
    [{ bn: "কাস্টমাইজেশনের ক্ষেত্রে প্রযুক্তিগত সীমাবদ্ধতা থাকতে পারে", en: "Technical constraints can limit customization" }, { bn: "নতুন মডিউল ও ইন্টারফেস তৈরির নমনীয়তা", en: "Flexibility to develop new modules and interfaces" }],
  ] as [L, L][],
};

export const bangladesh = {
  title: { bn: "বাংলাদেশের কারখানার বাস্তবতা বুঝেই তৈরি Weavio।", en: "Built around the realities of factories in Bangladesh." },
  p1: { bn: "গাজীপুরের একটি গার্মেন্টস কারখানা, নারায়ণগঞ্জের একটি নিটওয়্যার প্রতিষ্ঠান কিংবা সাভারের একটি বড় পোশাক প্রস্তুতকারী গ্রুপ: প্রত্যেকেরই রয়েছে নিজস্ব চাহিদা, কাজের পদ্ধতি এবং চ্যালেঞ্জ।", en: "A garment factory in Gazipur, a knitwear business in Narayanganj and a large apparel manufacturing group in Savar all have their own needs, processes and challenges." },
  p2: { bn: "এসব বাস্তবতা না বুঝে শুধু একটি ERP তৈরি করলেই হয় না।", en: "Building an ERP without understanding these realities is not enough." },
  p3: { bn: "Weavio তৈরি হয়েছে বাংলাদেশের গার্মেন্টস শিল্পের অভিজ্ঞ মানুষ এবং প্রযুক্তি বিশেষজ্ঞদের সমন্বয়ে।", en: "Weavio brings together people with experience in Bangladesh’s garment industry and technology specialists." },
  places: [
    { bn: "গাজীপুর", en: "Gazipur", note: { bn: "গার্মেন্টস কারখানা", en: "Garment factory" } },
    { bn: "নারায়ণগঞ্জ", en: "Narayanganj", note: { bn: "নিটওয়্যার প্রতিষ্ঠান", en: "Knitwear business" } },
    { bn: "সাভার", en: "Savar", note: { bn: "পোশাক প্রস্তুতকারী গ্রুপ", en: "Apparel manufacturing group" } },
  ],
  pillars: [
    { head: { bn: "আমরা আপনার শিল্পের ভাষা বুঝি।", en: "We speak your industry’s language." }, body: { bn: "আপনার মার্চেন্ডাইজিং, প্রোডাকশন, কমার্শিয়াল এবং HR বিভাগের কাজের বাস্তবতা বুঝেই সফটওয়্যার তৈরি করি।", en: "We build software with an understanding of how merchandising, production, commercial and HR teams work." } },
    { head: { bn: "আমরা আপনার কাছেই আছি।", en: "We’re close to you." }, body: { bn: "কোনো সমস্যা হলে কিংবা নতুন কিছু দরকার হলে দেশীয় সাপোর্ট টিমের সাথে কথা বলতে পারবেন।", en: "When you have a problem or need something new, you can talk to a local support team." } },
    { head: { bn: "আমরা আপনার বাজেটের কথাও ভাবি।", en: "We understand your budget." }, body: { bn: "আধুনিক ERP ব্যবহার করতে বিশাল বাজেট থাকতে হবে: আমরা এই ধারণাটা বদলাতে চাই।", en: "Modern ERP software shouldn’t require a massive budget. We want to change that assumption." } },
  ],
  line: { bn: "বাংলাদেশের তৈরি পোশাক শিল্প বিশ্বজয় করেছে। এই শিল্পের প্রযুক্তিও এগিয়ে যাক।", en: "Bangladesh’s apparel industry has made its mark on the world. Its technology should move forward too." },
};

export const showcase = {
  title: { bn: "শুধু আমাদের কথা শুনবেন কেন? সফটওয়্যারটা নিজেই দেখে নিন।", en: "Don’t just take our word for it. See the software for yourself." },
  body: { bn: "একটি ERP কেমন, সেটা বোঝার সবচেয়ে ভালো উপায় হলো সেটি ব্যবহার করে দেখা। দেখে নিন Weavio-এর বিভিন্ন মডিউল, ইন্টারফেস এবং প্রতিদিনের কাজগুলো কীভাবে পরিচালনা করা হয়।", en: "The best way to understand an ERP is to see how it works. Explore Weavio’s modules, interfaces and everyday workflows." },
  tabs: [
    { id: "dashboard", name: "Dashboard", cap: { bn: "কারখানার গুরুত্বপূর্ণ তথ্যগুলো কীভাবে উপস্থাপন করা হয়, দেখে নিন।", en: "See how important factory information is presented." } },
    { id: "merchandising", name: "Merchandising", cap: { bn: "মার্চেন্ডাইজিং টিমের দৈনন্দিন কাজের অভিজ্ঞতা।", en: "Explore the daily experience of the merchandising team." } },
    { id: "production", name: "Production", cap: { bn: "প্রোডাকশন ম্যানেজমেন্টের বিভিন্ন স্ক্রিন।", en: "See the different production management screens." } },
    { id: "commercial", name: "Commercial", cap: { bn: "কমার্শিয়াল কার্যক্রম পরিচালনার ইন্টারফেস।", en: "Explore the interface for managing commercial activities." } },
    { id: "hr", name: "HR & Payroll", cap: { bn: "কর্মীদের তথ্য এবং বেতনসংক্রান্ত কার্যক্রম পরিচালনার অভিজ্ঞতা।", en: "See how employee information and payroll activities are managed." } },
  ],
  more: { bn: "স্ক্রিনশটে সব বোঝা যাচ্ছে না?", en: "Want to see more than screenshots?" },
  cta: { bn: "ফ্রি লাইভ ডেমো বুক করুন। আমাদের টিম আপনাকে পুরো সফটওয়্যারটি দেখাবে।", en: "Book a free live demo. Our team will walk you through the software." },
  sample: { bn: "নমুনা তথ্য · বাস্তব কারখানার নয়", en: "Sample data · not a real factory" },
};

export const calculator = {
  title: { bn: "সফটওয়্যারের খরচ তো জানলেন। এখন হিসাব করুন, সফটওয়্যার না থাকলে কতটা সময় খরচ হচ্ছে।", en: "You know what software costs. Now consider the time it costs to work without it." },
  p1: { bn: "প্রতিদিন রিপোর্ট তৈরি, তথ্য খোঁজা, একই তথ্য বারবার এন্ট্রি করা আর বিভিন্ন হিসাব মেলানোর পেছনে আপনার প্রতিষ্ঠানের কত কর্মঘণ্টা চলে যাচ্ছে?", en: "How many hours does your organization spend preparing reports, finding information, entering the same data repeatedly and reconciling records?" },
  p2: { bn: "একবার হিসাব করে দেখুন। আপনার কর্মীদের সময় বাঁচলে সেই সময়টা কাজে লাগাতে পারবেন আরও গুরুত্বপূর্ণ কাজে।", en: "Run the numbers for your own business. When employees save time, they can use it for more important work." },
  p3: { bn: "একটি ভালো ERP শুধু একটি সফটওয়্যার নয়। এটি আপনার প্রতিষ্ঠানের সময়কে আরও মূল্যবান করে তোলার একটি উপায়।", en: "A good ERP is not just another software product. It is a way to make your organization’s time more valuable." },
  formTitle: { bn: "আপনার প্রতিষ্ঠানের সময় ও খরচের হিসাব", en: "Estimate your organization’s time and cost" },
  inputs: {
    employees: { bn: "সংশ্লিষ্ট কর্মীর সংখ্যা", en: "Number of employees involved" },
    minutes: { bn: "প্রতিদিন সম্ভাব্য সাশ্রয় (মিনিট/কর্মী)", en: "Potential daily time saved per employee (minutes)" },
    days: { bn: "মাসে কর্মদিবস", en: "Working days per month" },
    rate: { bn: "প্রতি কর্মঘণ্টার মূল্য (৳)", en: "Value of one employee-hour (BDT)" },
    plan: { bn: "Weavio প্যাকেজ", en: "Weavio plan" },
  },
  hours: { bn: "সম্ভাব্য মাসিক সময় সাশ্রয়", en: "Potential monthly time saved" },
  hoursUnit: { bn: "ঘণ্টা", en: "hours" },
  value: { bn: "সেই সময়ের আর্থিক মূল্য", en: "Value of that time" },
  sub: { bn: "Weavio মাসিক সাবস্ক্রিপশন", en: "Weavio monthly subscription" },
  note: { bn: "এটি আপনার দেওয়া তথ্যের ওপর ভিত্তি করে একটি সম্ভাব্য হিসাব। প্রকৃত সময় সাশ্রয় বা নগদ অর্থ সাশ্রয়ের নিশ্চয়তা নয়। বাস্তবায়ন ও অন্যান্য খরচ এখানে অন্তর্ভুক্ত নয়।", en: "This estimate is based on the information you enter. It does not guarantee time savings or cash savings. Implementation and other costs are not included." },
};

export const plans = {
  title: { bn: "বড় কারখানার ERP মানেই বড় খরচ নয়।", en: "A serious ERP doesn’t have to come with a serious price tag." },
  p1: { bn: "আমরা চাই বাংলাদেশের ছোট, মাঝারি এবং বড়: সব ধরনের পোশাক প্রস্তুতকারী প্রতিষ্ঠান আধুনিক ERP ব্যবহারের সুযোগ পাক। তাই Weavio-এর মূল্য নির্ধারণ করা হয়েছে আপনার প্রতিষ্ঠানের আকার এবং বাজেটের কথা মাথায় রেখে।", en: "We want apparel manufacturers of all sizes in Bangladesh to have access to modern ERP software. Weavio is priced with the size and budget of your organization in mind." },
  p2: { bn: "আপনি পুরো ERP ব্যবহার করতে পারেন, অথবা শুধু HR ও Payroll দিয়েও শুরু করতে পারেন।", en: "Choose the complete ERP, or start with HR and Payroll alone." },
  complete: { bn: "সম্পূর্ণ ERP প্যাকেজ", en: "Complete ERP plans" },
  completeSub: "Production + Commercial + Merchandising + HR & Payroll",
  hrOnly: { bn: "শুধু HR ও Payroll দরকার?", en: "Only need HR and Payroll?" },
  monthly: { bn: "মাসিক মূল্য", en: "Monthly price" },
  employees: { bn: "কর্মী সংখ্যা", en: "Employee count" },
  erp: [
    { id: "small", name: "Small", price: 12000, priceL: { bn: "৳১২,০০০", en: "BDT 12,000" }, range: { bn: "১,০০০ কর্মী পর্যন্ত", en: "Up to 1,000" } },
    { id: "medium", name: "Medium", price: 20000, priceL: { bn: "৳২০,০০০", en: "BDT 20,000" }, range: { bn: "১,০০০–৫,০০০ কর্মী", en: "1,000–5,000" } },
    { id: "large", name: "Large", price: 30000, priceL: { bn: "৳৩০,০০০", en: "BDT 30,000" }, range: { bn: "৫,০০০+ কর্মী", en: "5,000+" } },
  ],
  hr: [
    { id: "hr-small", name: "Small", price: 3500, priceL: { bn: "৳৩,৫০০", en: "BDT 3,500" }, range: { bn: "৫০ কর্মী পর্যন্ত", en: "Up to 50" } },
    { id: "hr-medium", name: "Medium", price: 5000, priceL: { bn: "৳৫,০০০", en: "BDT 5,000" }, range: { bn: "৫১–১০০ কর্মী", en: "51–100" } },
    { id: "hr-large", name: "Large", price: 7500, priceL: { bn: "৳৭,৫০০", en: "BDT 7,500" }, range: { bn: "১০০+ কর্মী", en: "100+" } },
  ],
  ctaPlan: { bn: "এই প্যাকেজ নিয়ে কথা বলুন", en: "Talk to Us About This Plan" },
  ctaHr: { bn: "আমাদের সাথে কথা বলুন", en: "Talk to Us" },
  includes: { bn: "প্রতিটি প্যাকেজে থাকছে", en: "Every plan includes" },
  includeItems: [
    { bn: "ভ্যাট ও ট্যাক্স অন্তর্ভুক্ত", en: "VAT and tax" },
    { bn: "২৪/৭ সাপোর্ট", en: "24/7 support" },
    { bn: "বিনামূল্যে সফটওয়্যার আপডেট", en: "Free software updates" },
    { bn: "Employee Database", en: "Employee database" },
  ],
};

export const stories = {
  title: { bn: "যারা প্রতিদিন কারখানা চালান, তাদের কাছ থেকেই শুনুন।", en: "Hear from the people who run factories every day." },
  p1: { bn: "একটি সফটওয়্যার সম্পর্কে তার নির্মাতারা অনেক কথাই বলতে পারেন। কিন্তু সফটওয়্যারটি বাস্তবে কতটা কাজে আসে, সেটা সবচেয়ে ভালো বলতে পারবেন যারা প্রতিদিন ব্যবহার করেন।", en: "The makers of a software product can tell you a lot about it. But the people who use it every day can tell you how useful it really is." },
  p2: { bn: "জেনে নিন বাংলাদেশের বিভিন্ন গার্মেন্টস প্রতিষ্ঠান কেন Weavio বেছে নিয়েছে এবং তাদের প্রতিদিনের কাজে Weavio কীভাবে ভূমিকা রাখছে।", en: "Discover why apparel businesses in Bangladesh chose Weavio and how it fits into their everyday work." },
  // Quotes as published on weavio.tech (English originals). Attribution to be confirmed by the client.
  quotes: [
    { company: "Pretty Group", img: "/stories/pretty-group.jpg", quote: "Weavio has increased our efficiency by threefold. The onboarding curve was low and our whole team quickly got accustomed to using the software. Our whole operation cycle, from day to day activities to bigger picture organization, is housed in one single software. I 100% recommend it if you are trying to improve your production’s efficiency." },
    { company: "Matrix Sweater", img: "/stories/matrix-sweater.jpg", quote: "We at Matrix Sweaters Ltd have tried a couple of other softwares that left us unsatisfied. It’s been a while with Weavio and we think we are all set and satisfied." },
    { company: "Aman Knittings", img: "/stories/aman-knittings.jpg", quote: "Just found the right software for us. Weavio is simple and just what we need to keep us organized and competent." },
  ],
  quoteNote: { bn: "উক্তিগুলো গ্রাহকদের নিজস্ব ভাষায় (ইংরেজিতে) প্রকাশিত।", en: "Quotes as given by customers." },
};

export const steps = {
  title: { bn: "নতুন ERP নেওয়া নিয়ে চিন্তায় আছেন? চলুন, ধাপে ধাপে শুরু করি।", en: "Thinking about a new ERP? Let’s take it one step at a time." },
  p1: { bn: "একটি চালু কারখানায় নতুন সফটওয়্যার নিয়ে আসার সিদ্ধান্ত সহজ নয়।", en: "Introducing new software into a running factory is a big decision." },
  p2: { bn: "আগের তথ্যগুলোর কী হবে? কর্মীরা নতুন সফটওয়্যার ব্যবহার করতে পারবেন তো? প্রতিদিনের কাজে কোনো সমস্যা হবে না তো? এসব প্রশ্ন নিয়েই প্রথমে আমাদের সাথে বসুন।", en: "What happens to your existing data? Will your employees be able to use the new software? Will it disrupt day-to-day operations? Let’s start by talking through those questions." },
  items: [
    { head: { bn: "আপনার কারখানা সম্পর্কে জানি", en: "Understand your factory" }, body: { bn: "আপনার প্রতিষ্ঠানের বর্তমান কাজের পদ্ধতি, ব্যবহৃত সফটওয়্যার এবং সমস্যাগুলো নিয়ে কথা বলি।", en: "Discuss your current workflows, software and operational challenges with our team." } },
    { head: { bn: "আপনাকে Weavio দেখাই", en: "See Weavio in action" }, body: { bn: "আপনার প্রতিষ্ঠানের প্রয়োজন অনুযায়ী সফটওয়্যারের বিভিন্ন মডিউল এবং কাজের পদ্ধতি দেখাই।", en: "Explore the modules and workflows relevant to your organization’s needs." } },
    { head: { bn: "বাস্তবায়নের পরিকল্পনা করি", en: "Plan the implementation" }, body: { bn: "প্রয়োজনীয় কাস্টমাইজেশন, পুরোনো তথ্য স্থানান্তর, কর্মীদের প্রশিক্ষণ এবং বাস্তবায়নের সময়সূচি নিয়ে পরিকল্পনা করি।", en: "Discuss the required customization, data migration, employee training and implementation schedule." } },
    { head: { bn: "Weavio দিয়ে কাজ শুরু করুন", en: "Start working with Weavio" }, body: { bn: "সম্মত পরিকল্পনা অনুযায়ী আপনার প্রতিষ্ঠানকে Weavio ব্যবহারের জন্য প্রস্তুত করি।", en: "Prepare your organization to use Weavio according to the agreed plan." } },
  ],
  stepWord: { bn: "ধাপ", en: "Step" },
  line: { bn: "সবকিছুর শুরু একটি আলোচনার মাধ্যমে।", en: "It all starts with a conversation." },
  cta: { bn: "আজই ফ্রি ডেমো বুক করুন", en: "Book a free demo today" },
};

export const faq = {
  title: { bn: "Weavio নেওয়ার আগে যা জানতে চাইতে পারেন", en: "What you might want to know before choosing Weavio" },
  items: [
    { q: { bn: "Weavio কী?", en: "What is Weavio?" }, a: { bn: "Weavio বাংলাদেশের গার্মেন্টস, টেক্সটাইল এবং পোশাক প্রস্তুতকারী প্রতিষ্ঠানের জন্য তৈরি একটি ERP সফটওয়্যার। এর মাধ্যমে মার্চেন্ডাইজিং, প্রোডাকশন, কমার্শিয়াল, HR ও পে-রোলের কার্যক্রম পরিচালনা করা যায়।", en: "Weavio is an ERP built for garment, textile and apparel manufacturers in Bangladesh. It helps manage merchandising, production, commercial operations, HR and payroll." } },
    { q: { bn: "আমাদের কারখানার কাজের পদ্ধতি অন্যদের থেকে আলাদা। Weavio কি কাস্টমাইজ করা যাবে?", en: "Our factory works differently from others. Can Weavio be customized?" }, a: { bn: "হ্যাঁ। Weavio-এর নিজস্ব প্রযুক্তির মাধ্যমে আপনার প্রতিষ্ঠানের প্রয়োজন অনুযায়ী বিভিন্ন ইন্টারফেস, কার্যপ্রক্রিয়া ও মডিউল পরিবর্তনের সুযোগ রয়েছে। আপনার নির্দিষ্ট চাহিদা নিয়ে আমাদের সাথে আলোচনা করুন।", en: "Yes. Weavio’s proprietary technology allows its interfaces, workflows and modules to be adapted to an organization’s needs. Talk to us about your specific requirements." } },
    { q: { bn: "Weavio ব্যবহার করতে কত টাকা খরচ হবে?", en: "How much does Weavio cost?" }, a: { bn: "সম্পূর্ণ ERP প্যাকেজের মাসিক মূল্য শুরু ১২,০০০ টাকা থেকে। শুধু HR ও Payroll প্যাকেজের মূল্য শুরু ৩,৫০০ টাকা থেকে।", en: "Complete ERP plans start at BDT 12,000 per month. HR and Payroll-only plans start at BDT 3,500 per month." } },
    { q: { bn: "আমি কি শুধু HR ও Payroll ব্যবহার করতে পারব?", en: "Can we use just HR and Payroll?" }, a: { bn: "হ্যাঁ। সম্পূর্ণ ERP নেওয়া ছাড়াও আলাদাভাবে HR ও Payroll প্যাকেজ নেওয়ার সুযোগ রয়েছে।", en: "Yes. HR and Payroll are available as a separate package, without purchasing the complete ERP." } },
    { q: { bn: "আমরা বর্তমানে অন্য একটি ERP ব্যবহার করছি। Weavio-তে আসতে পারব?", en: "We already use another ERP. Can we move to Weavio?" }, a: { bn: "আপনার বর্তমান সফটওয়্যার, তথ্য এবং কাজের পদ্ধতি পর্যালোচনা করে আমাদের টিম আপনার সাথে স্থানান্তরের সম্ভাব্য পরিকল্পনা নিয়ে আলোচনা করবে।", en: "Our team will review your existing software, data and workflows and discuss a potential migration plan with you." } },
    { q: { bn: "আমাদের সব কর্মী প্রযুক্তিতে দক্ষ নন। তারা কি Weavio ব্যবহার করতে পারবেন?", en: "Not all our employees are comfortable with technology. Can they use Weavio?" }, a: { bn: "Weavio তৈরি করা হয়েছে সহজ ব্যবহার অভিজ্ঞতার ওপর গুরুত্ব দিয়ে। ডেমোতে আপনার টিমকে সফটওয়্যারটি ব্যবহার করে দেখার সুযোগ দিন।", en: "Weavio is designed with ease of use in mind. Invite your team to experience the software during a demo." } },
    { q: { bn: "আমাদের নিজস্ব সার্ভার লাগবে কি?", en: "Do we need our own server?" }, a: { bn: "Weavio একটি ক্লাউডভিত্তিক ERP। আপনার প্রতিষ্ঠানের বিশেষ হোস্টিং বা অবকাঠামোগত চাহিদা থাকলে আমাদের সাথে আলোচনা করুন।", en: "Weavio is a cloud-based ERP. Talk to us if your organization has specific hosting or infrastructure requirements." } },
    { q: { bn: "কোনো সমস্যা হলে সাপোর্ট পাব কি?", en: "Will we get support if something goes wrong?" }, a: { bn: "হ্যাঁ। Weavio-এর দেশীয় সাপোর্ট টিম রয়েছে। প্রকাশিত সাবস্ক্রিপশন প্যাকেজগুলোতে ২৪/৭ সাপোর্ট অন্তর্ভুক্ত।", en: "Yes. Weavio has a local support team. The published subscription plans include 24/7 support." } },
    { q: { bn: "নেওয়ার আগে সফটওয়্যারটি দেখতে পারব?", en: "Can we see the software before making a decision?" }, a: { bn: "অবশ্যই। আমাদের সাথে একটি ফ্রি ডেমো বুক করুন। আপনার প্রতিষ্ঠানের প্রয়োজন অনুযায়ী আমরা সফটওয়্যারটি দেখাব।", en: "Of course. Book a free demo and our team will show you the software based on your organization’s needs." } },
  ],
  more: { bn: "আমার আরও কিছু প্রশ্ন আছে।", en: "I have more questions." },
  moreBody: { bn: "সরাসরি আমাদের সাথে কথা বলুন।", en: "Talk to us directly." },
};

export const finale = {
  kicker: { bn: "আপনার কারখানার পরবর্তী অধ্যায়", en: "Your factory’s next chapter" },
  title: { bn: "কারখানা বড় করার চিন্তা করুন। কারখানা পরিচালনার কাজটা সহজ করে দিক Weavio।", en: "Focus on growing your factory. Let Weavio make running it easier." },
  p1: { bn: "আপনার প্রতিষ্ঠানের জন্য Weavio কতটা উপযোগী, সেটা একবার দেখেই সিদ্ধান্ত নিন।", en: "See for yourself whether Weavio is the right fit for your organization." },
  p2: { bn: "আমাদের টিমের সাথে বসুন। আপনার কারখানার কথা বলুন। সফটওয়্যারটি দেখুন।", en: "Meet our team. Tell us about your factory. Explore the software." },
  price: { bn: "সম্পূর্ণ ERP মাত্র ৳১২,০০০ থেকে।", en: "Complete ERP from just BDT 12,000/month." },
  call: { bn: "অথবা সরাসরি কল করুন", en: "Or call us directly" },
  formTitle: { bn: "আপনার জন্য একটি ডেমোর ব্যবস্থা করি", en: "Let’s arrange a demo for you." },
  formSub: { bn: "আপনার সম্পর্কে কিছু তথ্য দিন। আমাদের টিম যোগাযোগ করবে।", en: "Tell us a little about yourself. Our team will get in touch." },
  fields: {
    name: { label: { bn: "আপনার নাম", en: "Your name" }, ph: { bn: "পূর্ণ নাম", en: "Full name" } },
    company: { label: { bn: "প্রতিষ্ঠানের নাম", en: "Company name" }, ph: { bn: "কারখানা বা প্রতিষ্ঠানের নাম", en: "Factory or company name" } },
    mobile: { label: { bn: "মোবাইল নম্বর", en: "Mobile number" }, ph: { bn: "01XXXXXXXXX", en: "01XXXXXXXXX" } },
    title: { label: { bn: "পদবি", en: "Job title" }, ph: { bn: "আপনার পদবি", en: "Your job title" } },
    size: { label: { bn: "প্রতিষ্ঠানের কর্মী সংখ্যা", en: "Number of employees" }, opts: [{ bn: "১,০০০ বা কম", en: "1,000 or fewer" }, { bn: "১,০০১–৫,০০০", en: "1,001–5,000" }, { bn: "৫,০০০ এর বেশি", en: "More than 5,000" }] },
    interest: { label: { bn: "কোন বিষয়ে আগ্রহী?", en: "What are you interested in?" }, opts: [{ bn: "সম্পূর্ণ ERP", en: "Complete ERP" }, { bn: "HR & Payroll", en: "HR & Payroll" }, { bn: "কাস্টমাইজেশন", en: "Customization" }, { bn: "অন্যান্য", en: "Other" }] },
    notes: { label: { bn: "বিশেষ কোনো চাহিদা থাকলে জানাতে পারেন", en: "Any specific requirements?" }, ph: { bn: "ঐচ্ছিক", en: "Optional" } },
  },
  submit: { bn: "ডেমো বুক করুন", en: "Book a Demo" },
  sending: { bn: "পাঠানো হচ্ছে", en: "Sending" },
  required: { bn: "এই তথ্যটি দরকার", en: "This is required" },
  badMobile: { bn: "১১ সংখ্যার মোবাইল নম্বর দিন, 01 দিয়ে শুরু", en: "Enter an 11-digit mobile number starting with 01" },
  done: { bn: "ধন্যবাদ। আমাদের টিম শিগগিরই আপনার সাথে যোগাযোগ করবে।", en: "Thank you. Our team will get in touch soon." },
  error: { bn: "পাঠানো যায়নি। আবার চেষ্টা করুন অথবা সরাসরি কল করুন।", en: "We couldn’t send that. Try again or call us directly." },
};

export const footer = {
  about: { bn: "বাংলাদেশের গার্মেন্টস ও টেক্সটাইল শিল্পের জন্য তৈরি আধুনিক, সহজ এবং কাস্টমাইজযোগ্য ERP।", en: "Modern, easy-to-use and customizable ERP built for Bangladesh’s garments and textile industry." },
  motto: { bn: "আপনার কারখানা। আপনার নিয়ম। আপনার ERP।", en: "Your factory. Your rules. Your ERP." },
  softwareTitle: { bn: "আমাদের সফটওয়্যার", en: "Our software" },
  software: ["Production Management", "Merchandising Management", "Commercial Management", "HR & Payroll"],
  aboutTitle: { bn: "Weavio সম্পর্কে", en: "About Weavio" },
  aboutLinks: [
    { href: "#why", bn: "কেন Weavio", en: "Why Weavio" },
    { href: "#stories", bn: "আমাদের গ্রাহক", en: "Our Customers" },
    { href: "#pricing", bn: "মূল্য ও প্যাকেজ", en: "Pricing and Plans" },
    { href: "#demo", bn: "ডেমো বুক করুন", en: "Book a Demo" },
    { href: "#contact", bn: "যোগাযোগ", en: "Contact" },
  ],
  talkTitle: { bn: "আমাদের সাথে কথা বলুন", en: "Talk to us" },
  address: "Sel Rose N Dale, 116 Kazi Nazrul Islam Avenue, Dhaka 1205, Bangladesh",
  rights: { bn: "© ২০২৬ Weavio. সর্বস্বত্ব সংরক্ষিত।", en: "© 2026 Weavio. All rights reserved." },
};
