// Single source of truth for what we sell. Prices mirror the Fastwork listings
// (https://fastwork.co/user/whosbrandbkk); buying direct on the site is 10% off.

export const DIRECT_DISCOUNT = 0.1;

export const FASTWORK_PROFILE_URL = "https://fastwork.co/user/whosbrandbkk";
export const INQUIRY_FORM_URL = "https://forms.gle/icNE1dihduKGHDHv8";

export type Plan = {
  id: string;
  name: string;
  nameTh: string;
  /** Price on Fastwork, in THB. */
  fastworkPrice: number;
  days?: number;
  summary: string;
  features: string[];
  fastworkUrl: string;
  /** Naming packages are shown as the main pricing cards. */
  group: "naming" | "strategy";
  recommended?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "name-me-now",
    name: "Name Me Now",
    nameTh: "คิดชื่อแบรนด์",
    fastworkPrice: 2999,
    days: 4,
    summary: "5 brand names, each with the story behind it.",
    features: [
      "5 carefully crafted brand names",
      "Concept sheet: meaning, emotional tone, suggested use",
      "Duplicate-name, social handle and domain checks",
      "Call to walk you through the names",
      "1 revision round",
      "PDF of all 5 names with short descriptions",
    ],
    fastworkUrl: "https://fastwork.co/user/whosbrandbkk/branding-66179568",
    group: "naming",
  },
  {
    id: "brand-me-better",
    name: "Brand Me Better",
    nameTh: "คิดชื่อแบรนด์ + สโลแกน",
    fastworkPrice: 3999,
    days: 4,
    summary: "Everything in Name Me Now, plus slogans.",
    features: [
      "Everything in Name Me Now",
      "2 crafted slogans",
      "Duplicate-name, social handle and domain checks",
      "1 revision round",
    ],
    fastworkUrl: "https://fastwork.co/user/whosbrandbkk/branding-66179568",
    group: "naming",
    recommended: true,
  },
  {
    id: "whos-plan",
    name: "WHO'S PLAN",
    nameTh: "แผนธุรกิจฉบับกระชับ ใช้ได้จริง",
    fastworkPrice: 3999,
    summary:
      "A concise business plan that turns your idea into something investable: overview to revenue model, plus a roadmap for your first 3 months.",
    features: [],
    fastworkUrl: "https://fastwork.co/user/whosbrandbkk/business-47917250",
    group: "strategy",
  },
  {
    id: "whos-goods",
    name: "WHO'S GOODS",
    nameTh: "พัฒนาสินค้าให้เด่น แตกต่างในตลาด",
    fastworkPrice: 3999,
    summary:
      "Product strategy before you produce: which ideas to keep or drop, competitor comparison, product concept and story, selling points, and where to start.",
    features: [],
    fastworkUrl: "https://fastwork.co/user/whosbrandbkk/business-32351996",
    group: "strategy",
  },
  {
    id: "customer-psychology",
    name: "Customer Psychology",
    nameTh: "วิเคราะห์จิตวิทยาลูกค้า ทำไมซื้อ ทำไมไม่ซื้อ",
    fastworkPrice: 2999,
    summary:
      "Who your customer really is, why they buy or hesitate, and ready-to-use guidance for posts, ads and sales chat.",
    features: [],
    fastworkUrl: "https://fastwork.co/user/whosbrandbkk/content-marketing-84335865",
    group: "strategy",
  },
  {
    id: "whos-brand",
    name: "WHO'S BRAND",
    nameTh: "สร้างแบรนด์สำหรับมือใหม่",
    fastworkPrice: 5900,
    summary: "Brand building for those who know nothing. Starting from zero? Start here.",
    features: [],
    fastworkUrl: "https://fastwork.co/user/whosbrandbkk/branding-42912288",
    group: "strategy",
  },
];

export const directPrice = (plan: Plan) => Math.round(plan.fastworkPrice * (1 - DIRECT_DISCOUNT));

export const formatTHB = (n: number) => n.toLocaleString("en-US");

export const getPlan = (id: string) => PLANS.find((p) => p.id === id);
