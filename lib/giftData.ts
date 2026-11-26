// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// Each key is the URL slug: /gift/aya → id = "aya"
// ============================================================

export interface GiftData {
  name: string;           // Recipient name
  senderName?: string;    // Signature at the bottom of the letter
  envelopeImage: string;  // Path inside /public — the envelope image
  message: string;        // The letter message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #38bdf8)
}

// ============================================================
// CUSTOMER DATA
// ============================================================
const defaultGift: GiftData = {
  name: "Omar",
  senderName: "",
  envelopeImage: "/images/envelope-aya.png",          // صورة الظرف
  accentColor: "#38bdf8",                             // اللون الأزرق الفاتح المتوافق مع التصميم الجديد
  musicUrl: "",                                       // رابط الموسيقى هنا
  message: `A little something for you, Omar ♡

Three years of memories, laughs, and little moments that will always mean so much to me. I’m truly grateful for every second we shared.

I’m sorry for every time I hurt you or made you feel bad. I never wanted that, and no matter how many times we argued or stopped talking, I never stopped caring about you.

I really wish things could go back to the way they used to be. I want us to be okay again, to talk, laugh, and be close like before. Even if we’re not in a relationship, I still want us to have a good connection and never feel like strangers to each other.

You still mean so much to me, and I genuinely hope we can find our way back to each other, in whatever way makes us both happy.

For all the memories, and hopefully many more ♡`,
};

const giftData: Record<string, GiftData> = {
  omar: defaultGift,
  aya: defaultGift,
};

export default giftData;