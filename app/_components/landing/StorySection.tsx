export default function StorySection() {
  return (
    <section
      id="story"
      className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:py-24"
    >
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a2775b]">
          โชควาสนา
        </p>
        <h2 className="mt-4 max-w-md font-serif text-5xl leading-[0.96] tracking-[-0.06em]">
          ความงามที่เริ่มจากธรรมชาติ
        </h2>
      </div>
      <div className="max-w-xl">
        <p className="text-lg leading-8 text-[#4f4740]">
          เราเชื่อว่าวัสดุที่ดีไม่จำเป็นต้องส่งเสียงดัง หินแต่ละก้อนมีสี
          รูปทรง และผิวสัมผัสเฉพาะตัว
          เราจึงคัดเลือกอย่างตั้งใจเพื่อให้พื้นที่ของคุณดูดีในวันนี้และอยู่กับคุณไปอีกนาน
        </p>
        <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#ddd3c8] pt-5 text-xs text-[#71665d] sm:grid-cols-3">
          <div>
            <strong className="block font-serif text-2xl text-[#1d1b19]">
              15+
            </strong>
            ปีแห่งประสบการณ์
          </div>
          <div>
            <strong className="block font-serif text-2xl text-[#1d1b19]">
              40+
            </strong>
            ชนิดของหิน
          </div>
          <div>
            <strong className="block font-serif text-2xl text-[#1d1b19]">
              100%
            </strong>
            คัดด้วยมือ
          </div>
        </div>
      </div>
    </section>
  );
}
