// Past naming projects. Shown on the home page and as one page each under /work/[slug].

export type Work = {
  slug: string;
  name: string;
  category: string;
  categoryTh: string;
  tag: string;
  img: string;
  /** One-line story (English), used on the home page cards. */
  story: string;
  /** Thai page title fragment, e.g. "ตั้งชื่อแบรนด์ร้านอาหารทะเล". */
  keywordTh: string;
  overviewTh: string;
  ideaTh: string;
  whyTh: string[];
};

export const WORKS: Work[] = [
  {
    slug: "shrimp-happens",
    name: "Shrimp Happens",
    category: "Seafood Restaurant",
    categoryTh: "ร้านอาหารทะเล",
    tag: "F&B",
    img: "/work/shrimp-happens.jpg",
    story: "A play on 'shit happens'. Turns a mishap into charm for a seafood spot that refuses to take itself too seriously.",
    keywordTh: "ตั้งชื่อร้านอาหารทะเล",
    overviewTh:
      "ร้านอาหารทะเลที่อยากให้บรรยากาศเป็นกันเอง สนุก และไม่ต้องเกร็ง ชื่อต้องบอกได้ทันทีว่าขายอะไร และมีบุคลิกที่คนอยากพูดถึง",
    ideaTh:
      "เราเล่นคำจากสำนวนภาษาอังกฤษที่คนรู้จักกันดีอย่าง “shit happens” (เรื่องแบบนี้มันเกิดขึ้นได้) แล้วเปลี่ยนเป็น “Shrimp” เรื่องวุ่นๆ เลยกลายเป็นเสน่ห์ เหมือนร้านที่ยิ้มรับทุกสถานการณ์และไม่จริงจังกับตัวเองเกินไป",
    whyTh: [
      "ต่อยอดจากสำนวนที่คนคุ้นหู ได้ยินครั้งเดียวก็จำได้",
      "มีคำว่า Shrimp บอกหมวดอาหารทะเลไว้ในชื่อเลย",
      "สร้างบุคลิกขี้เล่นให้แบรนด์ทันที ต่อยอดเป็นคอนเทนต์และเมนูได้ง่าย",
    ],
  },
  {
    slug: "snugglesquid",
    name: "SnuggleSquid",
    category: "Baby Apparel",
    categoryTh: "เสื้อผ้าเด็ก",
    tag: "Lifestyle",
    img: "https://storage.googleapis.com/fastwork-static/0c90d131-59ea-4136-a0ad-02eca8014c0f.jpg",
    story: "Alliterative comfort for baby sleepwear. Squid legs become soft hugs all night long.",
    keywordTh: "ตั้งชื่อแบรนด์เสื้อผ้าเด็ก",
    overviewTh:
      "แบรนด์ชุดนอนเด็กที่อยากสื่อความนุ่ม อบอุ่น และน่ารัก ให้พ่อแม่รู้สึกว่าลูกจะได้นอนหลับสบายทั้งคืน",
    ideaTh:
      "“Snuggle” แปลว่ากอดซุก ส่วน “Squid” คือปลาหมึก ที่มีหนวดหลายเส้นเหมือนอ้อมกอดนุ่มๆ ที่โอบลูกไว้ทั้งคืน สองคำขึ้นต้นด้วยเสียง S เหมือนกัน ทำให้ชื่อมีจังหวะและพูดแล้วติดปาก",
    whyTh: [
      "เสียงสัมผัสอักษร (Snuggle–Squid) ทำให้จำง่ายและน่ารัก",
      "สื่อความรู้สึก “อ้อมกอด” ซึ่งเป็นสิ่งที่พ่อแม่อยากให้ลูกได้รับ",
      "มีมาสคอตในตัว ต่อยอดเป็นลายผ้าหรือตัวการ์ตูนได้",
    ],
  },
  {
    slug: "munchy-mood",
    name: "Munchy Mood",
    category: "Snack Brand",
    categoryTh: "ขนมขบเคี้ยว",
    tag: "CPG",
    img: "/work/munchy-mood.webp",
    story: "Cravings reframed as an emotional state. The name becomes the marketing angle.",
    keywordTh: "ตั้งชื่อแบรนด์ขนม",
    overviewTh:
      "แบรนด์ขนมขบเคี้ยวที่อยากโดดเด่นบนชั้นวางและในโลกออนไลน์ ชื่อต้องสนุก เป็นกันเอง และเชื่อมกับช่วงเวลาที่คนอยากกินขนม",
    ideaTh:
      "แทนที่จะพูดถึงรสชาติ เราพูดถึงอารมณ์ “Munchy” คืออาการอยากหาอะไรเคี้ยว เมื่อรวมกับ “Mood” ความอยากกินขนมจึงกลายเป็นอารมณ์หนึ่งที่ทุกคนเข้าใจ ชื่อนี้จึงเป็นทั้งชื่อแบรนด์และแนวคิดการตลาดในตัว",
    whyTh: [
      "เชื่อมสินค้ากับความรู้สึก ทำให้คนนึกถึงแบรนด์ทุกครั้งที่อยากกินขนม",
      "เสียง M ซ้ำกัน (Munchy–Mood) อ่านง่ายและติดหู",
      "ต่อยอดเป็นแคมเปญได้ เช่น “วันนี้ Munchy Mood แบบไหน?”",
    ],
  },
  {
    slug: "mellowding",
    name: "Mellowding",
    category: "Pudding Dessert",
    categoryTh: "ขนมพุดดิ้ง",
    tag: "Dessert",
    img: "/work/mellowding.jpg",
    story: "Mellow meets pudding. A soft, wobbly name that tastes like caramel before the first spoonful.",
    keywordTh: "ตั้งชื่อแบรนด์ขนมหวาน",
    overviewTh:
      "แบรนด์พุดดิ้งคาราเมลที่อยากให้คนรู้สึกถึงความนุ่ม ละมุน และความสุขเล็กๆ ตั้งแต่ได้ยินชื่อ ชื่อต้องน่ารัก จำง่าย และเข้ากับขนมหวานที่กินแล้วรู้สึกผ่อนคลาย",
    ideaTh:
      "เรารวมคำว่า “Mellow” ที่แปลว่านุ่มนวล ละมุน ผ่อนคลาย เข้ากับ “Pudding” จนกลายเป็น “Mellowding” คำใหม่ที่ฟังแล้วนึกถึงเนื้อพุดดิ้งที่นุ่มดุ๊กดิ๊ก ส่วนท้าย “-ding” ยังคงเสียงของพุดดิ้งไว้ ทำให้คนเดาได้ทันทีว่าขายอะไร",
    whyTh: [
      "เป็นคำที่แต่งขึ้นใหม่ ไม่ซ้ำใคร ใช้เป็นชื่อบัญชีโซเชียลและโดเมนได้ง่าย",
      "ยังมีเสียง “-ding” จากพุดดิ้ง บอกประเภทสินค้าได้โดยไม่ต้องอธิบาย",
      "คำว่า Mellow สื่อความนุ่มละมุน ตรงกับเนื้อสัมผัสและความรู้สึกของขนม",
    ],
  },
  {
    slug: "tam-lan-thong",
    name: "ตำลานทอง",
    category: "Luxury Somtum",
    categoryTh: "ส้มตำพรีเมียม",
    tag: "F&B",
    img: "/work/tam-lan-thong.webp",
    story: "Literally 'pound a million gold'. Elevates a street food icon into a fine dining destination.",
    keywordTh: "ตั้งชื่อร้านส้มตำ",
    overviewTh:
      "ร้านส้มตำระดับพรีเมียมที่ต้องการยกระดับอาหารริมทางที่คนไทยรักให้กลายเป็นประสบการณ์แบบไฟน์ไดนิ่ง โดยยังคงความเป็นไทยไว้",
    ideaTh:
      "“ตำ” คือหัวใจของส้มตำ ส่วน “ลานทอง” ชวนให้นึกถึงความมั่งคั่งเป็นล้านเป็นทอง เมื่อรวมกันจึงได้ภาพของส้มตำที่หรูหราแต่ยังฟังเป็นไทยและจำง่าย ทุกครกที่ตำจึงมีคุณค่าดั่งทอง",
    whyTh: [
      "ใช้ภาษาไทยที่ฟังสง่า เหมาะกับร้านระดับพรีเมียม",
      "มีคำว่า “ตำ” บอกประเภทอาหารชัดเจน",
      "สื่อความหรูหราโดยไม่ทิ้งรากของอาหารไทย",
    ],
  },
  {
    slug: "bye-blem",
    name: "Bye Blem",
    category: "Skincare",
    categoryTh: "ดูแลผิว",
    tag: "Beauty",
    img: "/work/bye-blem.webp",
    story: "Compresses 'goodbye blemishes' into a crisp command. Clear promise, clearer name.",
    keywordTh: "ตั้งชื่อแบรนด์สกินแคร์",
    overviewTh:
      "แบรนด์สกินแคร์ดูแลปัญหาผิว ที่อยากให้ลูกค้าเข้าใจทันทีว่าสินค้าช่วยอะไร และยังฟังดูทันสมัยเหมาะกับโซเชียล",
    ideaTh:
      "ย่อจากประโยค “Goodbye blemishes” (ลาก่อนรอยสิว รอยด่างดำ) ให้เหลือสองพยางค์ที่สั้น กระชับ และฟังเหมือนคำสั่ง “Bye Blem” จึงเป็นทั้งชื่อและคำสัญญาของแบรนด์ในเวลาเดียวกัน",
    whyTh: [
      "บอกประโยชน์ของสินค้าได้ชัดในสองพยางค์",
      "สั้น จำง่าย ใช้เป็นแฮชแท็กหรือชื่อบัญชีโซเชียลได้สะดวก",
      "น้ำเสียงมั่นใจ ช่วยสร้างความเชื่อมั่นให้ลูกค้า",
    ],
  },
  {
    slug: "la-mai-le",
    name: "ละไมเล",
    category: "Beach Resort",
    categoryTh: "รีสอร์ทริมทะเล",
    tag: "Hospitality",
    img: "/work/la-mai-le.webp",
    story: "Soft Thai syllables that feel like a sea breeze. Pure atmosphere in a single word.",
    keywordTh: "ตั้งชื่อรีสอร์ท",
    overviewTh:
      "รีสอร์ทริมทะเลที่อยากให้แขกรู้สึกผ่อนคลายตั้งแต่ได้ยินชื่อ ชื่อต้องสื่อบรรยากาศมากกว่าบอกข้อมูล",
    ideaTh:
      "“ละไม” หมายถึงความนุ่มนวล อ่อนโยน ส่วน “เล” คือทะเล เมื่อรวมกันได้เสียงที่นุ่มเหมือนลมทะเลพัดผ่าน ชื่อนี้ไม่ได้อธิบายว่ารีสอร์ทมีอะไร แต่ทำให้รู้สึกถึงบรรยากาศที่จะได้รับ",
    whyTh: [
      "เสียงไทยที่นุ่มนวล สื่อความผ่อนคลายได้ทันที",
      "สั้นเพียงสามพยางค์ ออกเสียงง่าย จำได้ทันที",
      "มีคำว่า “เล” บอกทำเลริมทะเลอย่างแนบเนียน",
    ],
  },
  {
    slug: "ao-no-ma",
    name: "Ao no Ma",
    category: "Matcha Tea",
    categoryTh: "ชาเขียวมัทฉะ",
    tag: "F&B",
    img: "https://storage.googleapis.com/fastwork-static/e7f20d2b-439d-41bd-9540-7c628738dbbc.jpg",
    story: "Japanese for 'the green room'. Minimal, deliberate, tasteful. Fits the ritual of matcha.",
    keywordTh: "ตั้งชื่อร้านชาเขียว",
    overviewTh:
      "ร้านชาเขียวมัทฉะที่ต้องการภาพลักษณ์เรียบง่าย ประณีต และเคารพต้นตำรับญี่ปุ่น เหมาะกับลูกค้าที่มองการดื่มมัทฉะเป็นพิธีกรรมเล็กๆ ของวัน",
    ideaTh:
      "“Ao no Ma” ในภาษาญี่ปุ่นหมายถึง “ห้องสีเขียว” ชวนนึกถึงพื้นที่สงบที่ได้นั่งดื่มชาอย่างตั้งใจ ชื่อเรียบ สั้น และมีความเป็นญี่ปุ่นอย่างพอดี เข้ากับวัฒนธรรมการชงมัทฉะ",
    whyTh: [
      "ภาษาญี่ปุ่นช่วยสร้างความน่าเชื่อถือให้สินค้าประเภทมัทฉะ",
      "ความหมายสื่อทั้งสีของชาและบรรยากาศของร้าน",
      "อ่านออกเสียงง่ายสำหรับคนไทย แม้ไม่รู้ภาษาญี่ปุ่น",
    ],
  },
];

export const getWork = (slug: string) => WORKS.find((w) => w.slug === slug);
