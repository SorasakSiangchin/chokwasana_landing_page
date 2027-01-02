// Edit this file to manage categories and products. No UI changes needed.

export const stoneCategories = [
  "หินกาบ",
  "โต๊ะชุด",
  "หินน้ำตก",
  "หินฟองน้ำ หรือหินมอส",
  "หินกรวด",
  "ลูกนั่ง",
  "หินโชว์",
  "หินแกรนิต",
  "หินอื่นๆ",
] as const;

export type StoneCategory = (typeof stoneCategories)[number];

export type Stone = {
  /** Unique across all stones. Used in the URL: /products/<id> */
  id: string;
  name: string;
  category: StoneCategory;
  /** Short use, size or tone. */
  description: string;
  /** Paths under /public. The first image is the cover. */
  images: string[];
  /** MP4 path under /public, shown on the detail page. */
  video?: string;
};

/*
 * Add photos to an existing product:
 *   1. Save them as public/products/<category>/<name>_details/<name>_detail_NN.jpg
 *      (NN continues from the last number: 01, 02, 03, ...).
 *   2. Raise the count in that product's photos() call.
 *
 * Add a product: save the cover as public/products/<category>/<name>.jpg,
 * then add an entry below. `npm test` reports any file or count that is off.
 */

/** The cover, then `count` numbered detail photos. */
function photos(category: StoneCategory, name: string, count: number): string[] {
  const base = `/products/${category}/${name}`;
  return [
    `${base}.jpg`,
    ...Array.from(
      { length: count },
      (_, i) => `${base}_details/${name}_detail_${String(i + 1).padStart(2, "0")}.jpg`,
    ),
  ];
}

export const stones: Stone[] = [
  {
    id: "kab-dam",
    name: "หินกาบดำ",
    category: "หินกาบ",
    description: "ปูทางเดิน กรุผนัง · แผ่นสีเทาดำ",
    images: photos("หินกาบ", "หินกาบดำ", 23),
    video: "/products/หินกาบ/หินกาบดำ_details/VDO-03.mp4",
  },
  {
    id: "kab-dam-chian-khop",
    name: "หินกาบดำเจียรขอบ",
    category: "หินกาบ",
    description: "ปูทางเดินในสวน · สีเทาดำ ขอบเจียร",
    images: photos("หินกาบ", "หินกาบดำเจียรขอบ", 15),
  },
  {
    id: "kab-phaen-bang-lueang",
    name: "หินกาบปูพื้นแผ่นบาง (ลายเหลือง)",
    category: "หินกาบ",
    description: "ปูพื้น กรุผนัง · ลายเหลือง",
    images: photos("หินกาบ", "หินกาบปูพื้นแผ่นบาง (ลายเหลือง)", 8),
  },
  {
    id: "kab-phaen-bang-dam",
    name: "หินกาบปูพื้นแผ่นบาง (สีดำ)",
    category: "หินกาบ",
    description: "ปูพื้น กรุผนัง · สีดำ",
    images: photos("หินกาบ", "หินกาบปูพื้นแผ่นบาง (สีดำ)", 0),
  },
  {
    id: "kab-yok",
    name: "หินกาบหยก",
    category: "หินกาบ",
    description: "ปูทางเดิน กรุผนัง · โทนครีมส้ม",
    images: photos("หินกาบ", "หินกาบหยก", 16),
  },
  {
    id: "to-chut-chomphu",
    name: "โต๊ะชุด (สีชมพู)",
    category: "โต๊ะชุด",
    description: "โต๊ะนั่งในสวน · สีชมพู",
    images: photos("โต๊ะชุด", "โต๊ะชุด (สีชมพู)", 1),
  },
  {
    id: "to-chut-dam",
    name: "โต๊ะชุด (สีดำ)",
    category: "โต๊ะชุด",
    description: "โต๊ะนั่งในสวน · สีดำ",
    images: photos("โต๊ะชุด", "โต๊ะชุด (สีดำ)", 4),
  },
  {
    id: "to-chut-lueang",
    name: "โต๊ะชุด (สีเหลืองลายเสือ)",
    category: "โต๊ะชุด",
    description: "โต๊ะนั่งในสวน · เหลืองลายเสือ",
    images: photos("โต๊ะชุด", "โต๊ะชุด (สีเหลืองลายเสือ)", 19),
  },
  {
    id: "to-chut-tan-dam",
    name: "โต๊ะชุดตัวตัน (สีดำ)",
    category: "โต๊ะชุด",
    description: "โต๊ะหินทรงตัน · สีดำลายขาว",
    images: photos("โต๊ะชุด", "โต๊ะชุดตัวตัน (สีดำ)", 4),
  },
  {
    id: "to-chut-tan-lueang",
    name: "โต๊ะชุดตัวตัน (สีเหลืองลายเสือ)",
    category: "โต๊ะชุด",
    description: "โต๊ะหินทรงตัน · เหลืองลายเสือ",
    images: photos("โต๊ะชุด", "โต๊ะชุดตัวตัน (สีเหลืองลายเสือ)", 11),
  },
  {
    id: "nam-tok",
    name: "หินน้ำตก",
    category: "หินน้ำตก",
    description: "จัดน้ำตก ตกแต่งสวน · น้ำตาลลายชั้น",
    images: photos("หินน้ำตก", "หินน้ำตก", 39),
    video: "/products/หินน้ำตก/หินน้ำตก_details/VDO-02.mp4",
  },
  {
    id: "fong-nam",
    name: "หินฟองน้ำ หรือหินมอส",
    category: "หินฟองน้ำ หรือหินมอส",
    description: "จัดสวน ปลูกมอส · ผิวพรุนสีครีม",
    images: photos("หินฟองน้ำ หรือหินมอส", "หินฟองน้ำ หรือหินมอส", 60),
  },
  {
    id: "kruat",
    name: "หินกรวด",
    category: "หินกรวด",
    description: "โรยสวน โรยทางเดิน · น้ำตาลคละสี",
    images: photos("หินกรวด", "หินกรวด", 15),
  },
  {
    id: "luk-nang-dam",
    name: "ลูกนั่ง (สีดำ)",
    category: "ลูกนั่ง",
    description: "ที่นั่งในสวน · สีดำลายคลื่น",
    images: photos("ลูกนั่ง", "ลูกนั่ง (สีดำ)", 7),
  },
  {
    id: "luk-nang-lueang",
    name: "ลูกนั่ง (สีเหลืองลายเสือ)",
    category: "ลูกนั่ง",
    description: "ที่นั่งในสวน · เหลืองลายเสือ",
    images: photos("ลูกนั่ง", "ลูกนั่ง (สีเหลืองลายเสือ)", 4),
  },
  {
    id: "show-cho-ru-dam",
    name: "หินโชว์เจาะรู (สีดำ)",
    category: "หินโชว์",
    description: "ตั้งโชว์ในสวน · สีดำลายขาว",
    images: photos("หินโชว์", "หินโชว์เจาะรู (สีดำ)", 25),
  },
  {
    id: "show-cho-ru-lueang",
    name: "หินโชว์เจาะรู (สีเหลือง)",
    category: "หินโชว์",
    description: "ตั้งโชว์ในสวน · สีเหลือง",
    images: photos("หินโชว์", "หินโชว์เจาะรู (สีเหลือง)", 21),
  },
  {
    id: "show-pla-bu-thong",
    name: "หินโชว์ปลาบู่ทอง (สีเหลือง)",
    category: "หินโชว์",
    description: "ตั้งโชว์ในสวน · สีเหลือง",
    images: photos("หินโชว์", "หินโชว์ปลาบู่ทอง (สีเหลือง)", 0),
  },
  {
    id: "show-mangkon",
    name: "หินโชว์มังกร (สีเหลือง)",
    category: "หินโชว์",
    description: "ตั้งโชว์ในสวน · สีเหลือง",
    images: photos("หินโชว์", "หินโชว์มังกร (สีเหลือง)", 1),
  },
  {
    id: "show-dam",
    name: "หินโชว์ (สีดำ)",
    category: "หินโชว์",
    description: "ตั้งโชว์ในสวน · สีดำลายขาว",
    images: photos("หินโชว์", "หินโชว์ (สีดำ)", 1),
  },
  {
    id: "show-hua-chai",
    name: "หินโชว์หัวใจ",
    category: "หินโชว์",
    description: "ตั้งโชว์ในสวน · ทรงหัวใจ",
    images: photos("หินโชว์", "หินโชว์หัวใจ", 2),
  },
  {
    id: "granite-klom",
    name: "หินแกรนิต (กลม)",
    category: "หินแกรนิต",
    description: "จัดสวน ตั้งโชว์ · ก้อนมนสีน้ำตาลเทา",
    images: photos("หินแกรนิต", "หินแกรนิต (กลม)", 28),
  },
  {
    id: "granite-liam",
    name: "หินแกรนิต (เหลี่ยม)",
    category: "หินแกรนิต",
    description: "จัดสวน ก่อแนวหิน · ก้อนเหลี่ยมสีเทา",
    images: photos("หินแกรนิต", "หินแกรนิต (เหลี่ยม)", 1),
  },
  {
    id: "kon-chio-dam",
    name: "หินก้อนจิ๋วธรรมชาติ (สีดำ)",
    category: "หินอื่นๆ",
    description: "โรยสวน โรยรอบต้นไม้ · สีเทาดำ",
    images: photos("หินอื่นๆ", "หินก้อนจิ๋วธรรมชาติ (สีดำ)", 6),
  },
  {
    id: "kon-khao",
    name: "หินก้อนธรรมชาติ (สีขาว)",
    category: "หินอื่นๆ",
    description: "ตกแต่งสวน · สีขาว",
    images: photos("หินอื่นๆ", "หินก้อนธรรมชาติ (สีขาว)", 1),
  },
  {
    id: "kon-dam",
    name: "หินก้อนธรรมชาติ (สีดำ)",
    category: "หินอื่นๆ",
    description: "ตกแต่งสวน · สีดำ",
    images: photos("หินอื่นๆ", "หินก้อนธรรมชาติ (สีดำ)", 4),
  },
  {
    id: "hin-thaeng",
    name: "หินแท่ง",
    category: "หินอื่นๆ",
    description: "ก่อผนัง ขอบแปลง · เทาดำแซมน้ำตาล",
    images: photos("หินอื่นๆ", "หินแท่ง", 10),
  },
];

export type CategoryPage = {
  /** Used in the URL: /categories/<slug> */
  slug: string;
  heading: string;
  /** Search result snippet. */
  description: string;
  intro: string;
  uses: string[];
};

export const categoryPages: Record<StoneCategory, CategoryPage> = {
  "หินกาบ": {
    slug: "hin-kab",
    heading: "หินกาบ ปูทางเดิน กรุผนัง",
    description: "หินกาบดำ หินกาบดำเจียรขอบ หินกาบปูพื้นแผ่นบาง และหินกาบหยก สำหรับปูทางเดินและกรุผนัง ร้านโชควาสนา กาญจนบุรี",
    intro: "หินกาบใช้ปูทางเดิน ปูพื้น และกรุผนัง มีให้เลือกหลายโทนสี",
    uses: ["ปูทางเดิน", "ปูพื้น", "กรุผนัง"],
  },
  "โต๊ะชุด": {
    slug: "to-chut",
    heading: "โต๊ะหิน โต๊ะชุดสนาม",
    description: "โต๊ะหินชุดสนามและโต๊ะหินทรงตัน สีดำ สีเหลืองลายเสือ และสีชมพู สำหรับนั่งในสวน ร้านโชควาสนา กาญจนบุรี",
    intro: "โต๊ะหินสำหรับนั่งในสวน มีทั้งโต๊ะชุดและแบบตัวตัน",
    uses: ["โต๊ะนั่งในสวน"],
  },
  "หินน้ำตก": {
    slug: "hin-nam-tok",
    heading: "หินน้ำตก จัดน้ำตกในสวน",
    description: "หินน้ำตกสีน้ำตาลลายชั้น สำหรับจัดน้ำตกและตกแต่งสวน ร้านโชควาสนา กาญจนบุรี",
    intro: "หินสำหรับจัดน้ำตกและตกแต่งสวน ผิวเป็นลายชั้นโทนน้ำตาล",
    uses: ["จัดน้ำตก", "ตกแต่งสวน"],
  },
  "หินฟองน้ำ หรือหินมอส": {
    slug: "hin-fong-nam",
    heading: "หินฟองน้ำ หินมอส จัดสวน",
    description: "หินฟองน้ำหรือหินมอส ผิวพรุนสีครีม สำหรับจัดสวนและปลูกมอส ร้านโชควาสนา กาญจนบุรี",
    intro: "หินผิวพรุนสีครีม ใช้จัดสวนและปลูกมอสบนผิวหิน",
    uses: ["จัดสวน", "ปลูกมอส"],
  },
  "หินกรวด": {
    slug: "hin-kruat",
    heading: "หินกรวดโรยสวน โรยทางเดิน",
    description: "หินกรวดโทนน้ำตาลคละสี สำหรับโรยสวนและโรยทางเดิน ร้านโชควาสนา กาญจนบุรี",
    intro: "หินกรวดสำหรับโรยสวนและทางเดิน โทนน้ำตาลคละสี",
    uses: ["โรยสวน", "โรยทางเดิน"],
  },
  "ลูกนั่ง": {
    slug: "luk-nang",
    heading: "ลูกนั่งหิน เก้าอี้หินในสวน",
    description: "ลูกนั่งหินสีดำลายคลื่นและสีเหลืองลายเสือ สำหรับเป็นที่นั่งในสวน ร้านโชควาสนา กาญจนบุรี",
    intro: "ลูกนั่งหินสำหรับเป็นที่นั่งในสวน",
    uses: ["ที่นั่งในสวน"],
  },
  "หินโชว์": {
    slug: "hin-show",
    heading: "หินโชว์ หินตั้งโชว์ในสวน",
    description: "หินโชว์เจาะรู หินโชว์ทรงหัวใจ ปลาบู่ทอง และมังกร สำหรับตั้งโชว์ในสวน ร้านโชควาสนา กาญจนบุรี",
    intro: "หินก้อนรูปทรงเฉพาะสำหรับตั้งโชว์เป็นจุดเด่นของสวน",
    uses: ["ตั้งโชว์ในสวน"],
  },
  "หินแกรนิต": {
    slug: "hin-granite",
    heading: "หินแกรนิตก้อน จัดสวน",
    description: "หินแกรนิตก้อนกลมและก้อนเหลี่ยม สำหรับจัดสวน ตั้งโชว์ และก่อแนวหิน ร้านโชควาสนา กาญจนบุรี",
    intro: "หินแกรนิตก้อนกลมและก้อนเหลี่ยม ใช้จัดสวนและก่อแนวหิน",
    uses: ["จัดสวน", "ตั้งโชว์", "ก่อแนวหิน"],
  },
  "หินอื่นๆ": {
    slug: "hin-kon-thammachat",
    heading: "หินก้อนธรรมชาติ ตกแต่งสวน",
    description: "หินก้อนธรรมชาติสีขาว สีดำ หินก้อนจิ๋ว และหินแท่ง สำหรับตกแต่งสวน โรยรอบต้นไม้ และก่อขอบแปลง ร้านโชควาสนา กาญจนบุรี",
    intro: "หินก้อนธรรมชาติและหินแท่งสำหรับตกแต่งสวน โรยรอบต้นไม้ และก่อขอบแปลง",
    uses: ["ตกแต่งสวน", "โรยรอบต้นไม้", "ก่อขอบแปลง"],
  },
};
