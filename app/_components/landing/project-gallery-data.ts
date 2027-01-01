export type GalleryItem = {
  id: string;
  image: string;
  alt: string;
  title: string;
  detail: string;
};

export const projectGalleryItems: GalleryItem[] = [
  {
    id: "stone-yard",
    image: "/stone-pebbles.png",
    alt: "ภาพตัวอย่างพื้นที่จัดแสดงหินและวัสดุตกแต่งสวน",
    title: "พื้นที่จัดแสดงหิน",
    detail: "ตัวอย่างหินหลากหลายชนิดสำหรับงานจัดสวน",
  },
  {
    id: "natural-stone-display",
    image: "/stone-hero.png",
    alt: "ภาพตัวอย่างหินธรรมชาติหลายสีและหลายรูปทรง",
    title: "สีสันและผิวสัมผัสจากธรรมชาติ",
    detail: "ไอเดียเลือกหินให้เข้ากับบรรยากาศของพื้นที่",
  },
  {
    id: "decorative-pebbles",
    image: "/images/background-the-best.jpeg",
    alt: "ภาพตัวอย่างหินกรวดธรรมชาติคละสี",
    title: "หินกรวดคละสี",
    detail: "ตัวอย่างวัสดุสำหรับเติมรายละเอียดให้สวน",
  },
];
