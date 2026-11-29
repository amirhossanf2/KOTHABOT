// Kothabot পেমেন্ট কনফিগ — নম্বর বা নাম বদলাতে শুধু এই ফাইল বদলান
window.PAY_METHODS = {
  bkash: {
    group: "বাংলাদেশ (টাকা)", label: "বিকাশ", cur: "BDT",
    num: "01708934001", name: "",
    how: "বিকাশ থেকে Send Money করে এই নম্বরে টাকা পাঠান:",
    trx: "বিকাশ TrxID", sndL: "যে নম্বর থেকে টাকা পাঠিয়েছেন", ph: "01XXXXXXXXX"
  },
  nagad: {
    group: "বাংলাদেশ (টাকা)", label: "নগদ", cur: "BDT",
    num: "01708934001", name: "",
    how: "নগদ থেকে Send Money করে এই নম্বরে টাকা পাঠান:",
    trx: "নগদ TrxID", sndL: "যে নম্বর থেকে টাকা পাঠিয়েছেন", ph: "01XXXXXXXXX"
  },
  tng: {
    group: "মালয়েশিয়া (রিঙ্গিত)", label: "Touch 'n Go eWallet", cur: "MYR",
    num: "170603234475", name: "নাম: HOSSAN AMIR",
    how: "Touch 'n Go eWallet অ্যাকাউন্ট নম্বরে টাকা পাঠান:",
    trx: "রেফারেন্স / ট্রানজেকশন নম্বর", sndL: "আপনার ফোন নম্বর বা অ্যাকাউন্টের নাম", ph: "01XXXXXXXX"
  },
  hlb: {
    group: "মালয়েশিয়া (রিঙ্গিত)", label: "Hong Leong Bank", cur: "MYR",
    num: "13951106562", name: "নাম: HOSSAN AMIR (Hong Leong Bank)",
    how: "Hong Leong Bank অ্যাকাউন্টে ট্রান্সফার করুন (অন্য ব্যাংক থেকে DuitNow বা Interbank Transfer-ও চলবে):",
    trx: "রেফারেন্স / ট্রানজেকশন নম্বর", sndL: "আপনার ফোন নম্বর বা অ্যাকাউন্টের নাম", ph: "01XXXXXXXX"
  },
  shopeepay: {
    group: "মালয়েশিয়া (রিঙ্গিত)", label: "ShopeePay", cur: "MYR",
    num: "45873500505715", name: "নাম: AMIR ****** (ShopeePay)",
    how: "ShopeePay অ্যাকাউন্ট নম্বরে টাকা পাঠান:",
    trx: "রেফারেন্স / ট্রানজেকশন নম্বর", sndL: "আপনার ফোন নম্বর বা অ্যাকাউন্টের নাম", ph: "01XXXXXXXX"
  }
};
