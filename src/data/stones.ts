// Edit this file to manage categories and products. No UI changes needed.

export const stoneCategories = [
  "หินกาบ",
  "โต๊ะชุด",
  "หินน้ำตก",
  "หินฟองน้ำ หรือหินมอส",
  "หินกรวด",
  "ลูกนั่ง",
  "หินฟอร์ม",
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

// Put photos in public/products/<category>/, then add entries like this:
// {
//   id: "kab-01",
//   name: "หินกาบเขียว",
//   category: "หินกาบ",
//   description: "ปูทางเดิน กรุผนัง · แผ่น 20–40 ซม.",
//   images: ["/products/หินกาบ/cover.jpg", "/products/หินกาบ/cover_details/1.jpg"],
// },
export const stones: Stone[] = [
  {
    id: "kab-dam",
    name: "หินกาบดำ",
    category: "หินกาบ",
    description: "ปูทางเดิน กรุผนัง · แผ่นสีเทาดำ",
    images: [
      "/products/หินกาบ/หินกาบดำ.jpg",
    ],
    video: "/products/หินกาบ/หินกาบดำ_details/VDO-03.mp4",
  },
  {
    id: "kab-pakchong-lueang",
    name: "หินกาบปากช่อง (ลายเหลือง)",
    category: "หินกาบ",
    description: "ปูทางเดิน กรุผนัง · ลายเหลือง",
    images: [
      "/products/หินกาบ/หินกาบปากช่อง (ลายเหลือง).jpg",
      "/products/หินกาบ/หินกาบปากช่อง(ลายเหลือง)_details/S__36782186.jpg",
    ],
  },
  {
    id: "kab-pakchong-dam",
    name: "หินกาบปากช่อง (สีดำ)",
    category: "หินกาบ",
    description: "ปูทางเดิน กรุผนัง · สีดำ",
    images: [
      "/products/หินกาบ/หินกาบปากช่อง (สีดำ).jpg",
    ],
  },
  {
    id: "kab-yok",
    name: "หินกาบหยก",
    category: "หินกาบ",
    description: "ปูทางเดิน กรุผนัง · โทนครีมส้ม",
    images: [
      "/products/หินกาบ/หินกาบหยก.jpg",
      "/products/หินกาบ/หินกาบหยก_details/57949.jpg",
      "/products/หินกาบ/หินกาบหยก_details/S__36782167.jpg",
      "/products/หินกาบ/หินกาบหยก_details/S__36782171.jpg",
      "/products/หินกาบ/หินกาบหยก_details/S__36782172.jpg",
    ],
  },
  {
    id: "kab-thaeng",
    name: "หินกาบแท่ง",
    category: "หินกาบ",
    description: "ก่อผนัง ขอบแปลง · เทาดำแซมน้ำตาล",
    images: [
      "/products/หินกาบ/หินกาบแท่ง.jpg",
      "/products/หินกาบ/หินกาบแท่ง_details/S__36782099_0.jpg",
      "/products/หินกาบ/หินกาบแท่ง_details/S__36782100_0.jpg",
      "/products/หินกาบ/หินกาบแท่ง_details/S__36782101_0.jpg",
      "/products/หินกาบ/หินกาบแท่ง_details/S__36782102_0.jpg",
      "/products/หินกาบ/หินกาบแท่ง_details/S__36782104_0.jpg",
      "/products/หินกาบ/หินกาบแท่ง_details/S__36782106_0.jpg",
      "/products/หินกาบ/หินกาบแท่ง_details/S__36782107_0.jpg",
      "/products/หินกาบ/หินกาบแท่ง_details/S__36782108_0.jpg",
      "/products/หินกาบ/หินกาบแท่ง_details/S__36782109_0.jpg",
      "/products/หินกาบ/หินกาบแท่ง_details/S__36782110_0.jpg",
    ],
  },
  {
    id: "to-chut-dam",
    name: "โต๊ะชุด (สีดำ)",
    category: "โต๊ะชุด",
    description: "โต๊ะนั่งในสวน · สีดำ",
    images: [
      "/products/โต๊ะชุด/โต๊ะชุด (สีดำ).jpg",
      "/products/โต๊ะชุด/โต๊ะชุด(สีดำ)_details/LINE_ALBUM_หิน_270101_24.jpg",
      "/products/โต๊ะชุด/โต๊ะชุด(สีดำ)_details/LINE_ALBUM_หิน_270101_41.jpg",
    ],
  },
  {
    id: "to-chut-lueang",
    name: "โต๊ะชุด (สีเหลืองลายเสือ)",
    category: "โต๊ะชุด",
    description: "โต๊ะนั่งในสวน · เหลืองลายเสือ",
    images: [
      "/products/โต๊ะชุด/โต๊ะชุด (สีเหลือลายเสือ).jpg",
      "/products/โต๊ะชุด/โต๊ะชุด(สีเหลือลายเสือ)_details/LINE_ALBUM_หิน_270101_39.jpg",
      "/products/โต๊ะชุด/โต๊ะชุด(สีเหลือลายเสือ)_details/LINE_ALBUM_หิน_270101_56.jpg",
      "/products/โต๊ะชุด/โต๊ะชุด(สีเหลือลายเสือ)_details/LINE_ALBUM_หิน_270101_59.jpg",
      "/products/โต๊ะชุด/โต๊ะชุด(สีเหลือลายเสือ)_details/LINE_ALBUM_หิน_270101_88.jpg",
    ],
  },
  {
    id: "to-chut-tan-dam",
    name: "โต๊ะชุดตัวตัน (สีดำ)",
    category: "โต๊ะชุด",
    description: "โต๊ะหินทรงตัน · สีดำลายขาว",
    images: [
      "/products/โต๊ะชุด/โต๊ะชุดตัวตัน (สีดำ).jpg",
    ],
  },
  {
    id: "to-chut-tan-lueang",
    name: "โต๊ะชุดตัวตัน (สีเหลืองลายเสือ)",
    category: "โต๊ะชุด",
    description: "โต๊ะหินทรงตัน · เหลืองลายเสือ",
    images: [
      "/products/โต๊ะชุด/โต๊ะชุดตัวตัน (สีเหลือลายเสือ).jpg",
      "/products/โต๊ะชุด/โต๊ะชุดตัวตัน(สีเหลือลายเสือ)_details/LINE_ALBUM_หิน_270101_25.jpg",
      "/products/โต๊ะชุด/โต๊ะชุดตัวตัน(สีเหลือลายเสือ)_details/LINE_ALBUM_หิน_270101_40.jpg",
      "/products/โต๊ะชุด/โต๊ะชุดตัวตัน(สีเหลือลายเสือ)_details/LINE_ALBUM_หิน_270101_61.jpg",
    ],
  },
  {
    id: "nam-tok",
    name: "หินน้ำตก",
    category: "หินน้ำตก",
    description: "จัดน้ำตก ตกแต่งสวน · น้ำตาลลายชั้น",
    images: [
      "/products/หินน้ำตก/หินน้ำตก.jpg",
      "/products/หินน้ำตก/หินน้ำตก_details/57913.jpg",
      "/products/หินน้ำตก/หินน้ำตก_details/LINE_ALBUM_หิน_270101_24.jpg",
      "/products/หินน้ำตก/หินน้ำตก_details/LINE_ALBUM_หิน_270101_25.jpg",
      "/products/หินน้ำตก/หินน้ำตก_details/LINE_ALBUM_หิน_270101_39.jpg",
      "/products/หินน้ำตก/หินน้ำตก_details/LINE_ALBUM_หิน_270101_40.jpg",
      "/products/หินน้ำตก/หินน้ำตก_details/LINE_ALBUM_หิน_270101_41.jpg",
      "/products/หินน้ำตก/หินน้ำตก_details/LINE_ALBUM_หิน_270101_42.jpg",
      "/products/หินน้ำตก/หินน้ำตก_details/LINE_ALBUM_หิน_270101_46.jpg",
      "/products/หินน้ำตก/หินน้ำตก_details/LINE_ALBUM_หิน_270101_47.jpg",
      "/products/หินน้ำตก/หินน้ำตก_details/LINE_ALBUM_หิน_270101_48.jpg",
    ],
    video: "/products/หินน้ำตก/VDO-02.mp4",
  },
  {
    id: "fong-nam",
    name: "หินฟองน้ำ หรือหินมอส",
    category: "หินฟองน้ำ หรือหินมอส",
    description: "จัดสวน ปลูกมอส · ผิวพรุนสีครีม",
    images: [
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำ หรือหินมอส.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/57921.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/57922.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/57923.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/LINE_ALBUM_หิน_270101_34.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/LINE_ALBUM_หิน_270101_35.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/LINE_ALBUM_หิน_270101_36.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782084_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782085_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782087_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782088_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782089_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782090_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782091_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782092_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782093_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782095_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782096_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782097_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782098_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782124_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782125_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782126_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782128_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782129_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782130_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782131_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782132_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782133_0.jpg",
      "/products/หินฟองน้ำ หรือหินมอส/หินฟองน้ำหรือหินมอส_details/S__36782135_0.jpg",
    ],
  },
  {
    id: "kruat",
    name: "หินกรวด",
    category: "หินกรวด",
    description: "โรยสวน โรยทางเดิน · น้ำตาลคละสี",
    images: [
      "/products/หินกรวด/หินกรวด.jpg",
      "/products/หินกรวด/หินกรวด_details/57915.jpg",
      "/products/หินกรวด/หินกรวด_details/S__24150021.jpg",
      "/products/หินกรวด/หินกรวด_details/S__24150025.jpg",
      "/products/หินกรวด/หินกรวด_details/S__24150026.jpg",
      "/products/หินกรวด/หินกรวด_details/S__24166404.jpg",
      "/products/หินกรวด/หินกรวด_details/S__24166405.jpg",
      "/products/หินกรวด/หินกรวด_details/S__24166406.jpg",
      "/products/หินกรวด/หินกรวด_details/S__24166408.jpg",
      "/products/หินกรวด/หินกรวด_details/S__24166410.jpg",
      "/products/หินกรวด/หินกรวด_details/S__36782117_0.jpg",
      "/products/หินกรวด/หินกรวด_details/S__36782118_0.jpg",
      "/products/หินกรวด/หินกรวด_details/S__36782119_0.jpg",
      "/products/หินกรวด/หินกรวด_details/S__36782120_0.jpg",
      "/products/หินกรวด/หินกรวด_details/S__36782121_0.jpg",
      "/products/หินกรวด/หินกรวด_details/S__36782122_0.jpg",
    ],
  },
  {
    id: "luk-nang-dam",
    name: "ลูกนั่ง (สีดำ)",
    category: "ลูกนั่ง",
    description: "ที่นั่งในสวน · สีดำลายคลื่น",
    images: [
      "/products/ลูกนั่ง/ลูกนั่ง (สีดำ).jpg",
    ],
  },
  {
    id: "luk-nang-lueang",
    name: "ลูกนั่ง (สีเหลืองลายเสือ)",
    category: "ลูกนั่ง",
    description: "ที่นั่งในสวน · เหลืองลายเสือ",
    images: [
      "/products/ลูกนั่ง/ลูกนั่ง (สีเหลืองลายเสือ).jpg",
    ],
  },
  {
    id: "form-dam",
    name: "หินฟอร์ม (สีดำ)",
    category: "หินฟอร์ม",
    description: "ตั้งโชว์ในสวน · สีดำลายขาว",
    images: [
      "/products/หินฟอร์ม/หินฟอร์ม (สึดำ).jpg",
      "/products/หินฟอร์ม/หินฟอร์ม(สึดำ)_details/LINE_ALBUM_หิน_270101_11.jpg",
      "/products/หินฟอร์ม/หินฟอร์ม(สึดำ)_details/LINE_ALBUM_หิน_270101_12.jpg",
      "/products/หินฟอร์ม/หินฟอร์ม(สึดำ)_details/LINE_ALBUM_หิน_270101_13.jpg",
      "/products/หินฟอร์ม/หินฟอร์ม(สึดำ)_details/S__36782113_0.jpg",
      "/products/หินฟอร์ม/หินฟอร์ม(สึดำ)_details/S__36782115_0.jpg",
    ],
  },
  {
    id: "form-lueang",
    name: "หินฟอร์ม (สีเหลือง)",
    category: "หินฟอร์ม",
    description: "ตั้งโชว์ในสวน · สีเหลือง",
    images: [
      "/products/หินฟอร์ม/หินฟอร์ม (สึเหลือง).jpg",
      "/products/หินฟอร์ม/หินฟอร์ม(สึเหลือง)_details/LINE_ALBUM_หิน_270101_2.jpg",
      "/products/หินฟอร์ม/หินฟอร์ม(สึเหลือง)_details/LINE_ALBUM_หิน_270101_3.jpg",
      "/products/หินฟอร์ม/หินฟอร์ม(สึเหลือง)_details/LINE_ALBUM_หิน_270101_4.jpg",
      "/products/หินฟอร์ม/หินฟอร์ม(สึเหลือง)_details/LINE_ALBUM_หิน_270101_5.jpg",
      "/products/หินฟอร์ม/หินฟอร์ม(สึเหลือง)_details/LINE_ALBUM_หิน_270101_7.jpg",
      "/products/หินฟอร์ม/หินฟอร์ม(สึเหลือง)_details/LINE_ALBUM_หิน_270101_65.jpg",
    ],
  },
  {
    id: "form-pla-bu-thong",
    name: "หินฟอร์มปลาบู่ทอง (สีเหลือง)",
    category: "หินฟอร์ม",
    description: "ตั้งโชว์ในสวน · สีเหลือง",
    images: [
      "/products/หินฟอร์ม/หินฟอร์มปลาบู่ทอง (สีเหลือง).jpg",
    ],
  },
  {
    id: "form-mangkon",
    name: "หินฟอร์มมังกร (สีเหลือง)",
    category: "หินฟอร์ม",
    description: "ตั้งโชว์ในสวน · สีเหลือง",
    images: [
      "/products/หินฟอร์ม/หินฟอร์มมังกร (สีเหลือง).jpg",
      "/products/หินฟอร์ม/หินฟอร์มมังกร(สีเหลือง)_details/LINE_ALBUM_หิน_270101_9.jpg",
    ],
  },
  {
    id: "granite-klom",
    name: "หินแกรนิต (กลม)",
    category: "หินแกรนิต",
    description: "จัดสวน ตั้งโชว์ · ก้อนมนสีน้ำตาลเทา",
    images: [
      "/products/หินแกรนิต/หินแกรนิต (กลม).jpg",
      "/products/หินแกรนิต/หินแกรนิต(กลม)_details/LINE_ALBUM_หิน_270101_17.jpg",
      "/products/หินแกรนิต/หินแกรนิต(กลม)_details/LINE_ALBUM_หิน_270101_18.jpg",
      "/products/หินแกรนิต/หินแกรนิต(กลม)_details/LINE_ALBUM_หิน_270101_19.jpg",
      "/products/หินแกรนิต/หินแกรนิต(กลม)_details/LINE_ALBUM_หิน_270101_63.jpg",
    ],
  },
  {
    id: "granite-liam",
    name: "หินแกรนิต (เหลี่ยม)",
    category: "หินแกรนิต",
    description: "จัดสวน ก่อแนวหิน · ก้อนเหลี่ยมสีเทา",
    images: [
      "/products/หินแกรนิต/หินแกรนิต (เหลี่ยม).jpg",
      "/products/หินแกรนิต/หินแกรนิต(เหลี่ยม)_details/LINE_ALBUM_หิน_270101_44.jpg",
    ],
  },
  {
    id: "kon-chio-dam",
    name: "หินก้อนจิ๋วธรรมชาติ (สีดำ)",
    category: "หินอื่นๆ",
    description: "โรยสวน โรยรอบต้นไม้ · สีเทาดำ",
    images: [
      "/products/หินอื่นๆ/หินก้อนจิ๋วธรรมชาติ (สีดำ).jpg",
      "/products/หินอื่นๆ/หินก้อนจิ๋วธรรมชาติ(สีดำ)_details/LINE_ALBUM_หิน_270101_26.jpg",
      "/products/หินอื่นๆ/หินก้อนจิ๋วธรรมชาติ(สีดำ)_details/LINE_ALBUM_หิน_270101_50.jpg",
      "/products/หินอื่นๆ/หินก้อนจิ๋วธรรมชาติ(สีดำ)_details/LINE_ALBUM_หิน_270101_51.jpg",
      "/products/หินอื่นๆ/หินก้อนจิ๋วธรรมชาติ(สีดำ)_details/S__23912491.jpg",
      "/products/หินอื่นๆ/หินก้อนจิ๋วธรรมชาติ(สีดำ)_details/S__23912492.jpg",
      "/products/หินอื่นๆ/หินก้อนจิ๋วธรรมชาติ(สีดำ)_details/S__23912494.jpg",
    ],
  },
  {
    id: "kon-khao",
    name: "หินก้อนธรรมชาติ (สีขาว)",
    category: "หินอื่นๆ",
    description: "ตกแต่งสวน · สีขาว",
    images: [
      "/products/หินอื่นๆ/หินก้อนธรรมชาติ (สีขาว).jpg",
      "/products/หินอื่นๆ/หินก้อนธรรมชาติ(สีขาว)_details/57920.jpg",
    ],
  },
  {
    id: "kon-dam",
    name: "หินก้อนธรรมชาติ (สีดำ)",
    category: "หินอื่นๆ",
    description: "ตกแต่งสวน · สีดำ",
    images: [
      "/products/หินอื่นๆ/หินก้อนธรรมชาติ (สีดำ).jpg",
      "/products/หินอื่นๆ/หินก้อนธรรมชาติ(สีดำ)_details/57909.jpg",
      "/products/หินอื่นๆ/หินก้อนธรรมชาติ(สีดำ)_details/LINE_ALBUM_หิน_270101_14.jpg",
      "/products/หินอื่นๆ/หินก้อนธรรมชาติ(สีดำ)_details/LINE_ALBUM_หิน_270101_15.jpg",
      "/products/หินอื่นๆ/หินก้อนธรรมชาติ(สีดำ)_details/LINE_ALBUM_หิน_270101_28.jpg",
    ],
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
    description: "หินกาบดำ หินกาบปากช่อง หินกาบหยก และหินกาบแท่ง สำหรับปูทางเดินและกรุผนัง ร้านโชควาสนา กาญจนบุรี",
    intro: "หินกาบใช้ปูทางเดิน กรุผนัง และก่อขอบแปลง มีให้เลือกหลายโทนสี",
    uses: ["ปูทางเดิน", "กรุผนัง", "ก่อขอบแปลง"],
  },
  "โต๊ะชุด": {
    slug: "to-chut",
    heading: "โต๊ะหิน โต๊ะชุดสนาม",
    description: "โต๊ะหินชุดสนามและโต๊ะหินทรงตัน สีดำและสีเหลืองลายเสือ สำหรับนั่งในสวน ร้านโชควาสนา กาญจนบุรี",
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
  "หินฟอร์ม": {
    slug: "hin-form",
    heading: "หินฟอร์ม หินตั้งโชว์ในสวน",
    description: "หินฟอร์มสีดำและสีเหลือง รวมหินฟอร์มปลาบู่ทองและมังกร สำหรับตั้งโชว์ในสวน ร้านโชควาสนา กาญจนบุรี",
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
    description: "หินก้อนธรรมชาติสีขาว สีดำ และหินก้อนจิ๋ว สำหรับตกแต่งและโรยรอบต้นไม้ ร้านโชควาสนา กาญจนบุรี",
    intro: "หินก้อนธรรมชาติสำหรับตกแต่งสวนและโรยรอบต้นไม้",
    uses: ["ตกแต่งสวน", "โรยรอบต้นไม้"],
  },
};
