export type VideoItem = {
  id: string;
  /**
   * YouTube or Vimeo link, or an MP4/WebM/OGG/MOV file (https or /public path).
   * Items with an empty or unsupported url are hidden; the whole section is
   * hidden when none can play.
   */
  url: string;
  thumbnail: string;
  title: string;
  detail: string;
};

export const videoGalleryItems: VideoItem[] = [
  {
    id: "shop-promo",
    url: "",
    thumbnail: "/stone-pebbles.png",
    title: "แนะนำร้านโชควาสนา",
    detail: "พาชมร้านและหินที่มีให้เลือก",
  },
  {
    id: "garden-project",
    url: "",
    thumbnail: "/stone-hero.png",
    title: "ไอเดียจัดสวนด้วยหิน",
    detail: "ตัวอย่างการใช้หินตกแต่งสวน",
  },
  {
    id: "stone-selection",
    url: "",
    thumbnail: "/images/background-the-best.jpeg",
    title: "เลือกหินให้เหมาะกับพื้นที่",
    detail: "แนะนำหินที่เข้ากับพื้นที่แต่ละแบบ",
  },
];
