// Kothabot পেমেন্ট কনফিগ — নম্বর, নাম বা QR ছবি বদলাতে শুধু এই ফাইল বদলান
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
    qr: "/1795916878148_100.JPG",
    trx: "রেফারেন্স / ট্রানজেকশন নম্বর", sndL: "আপনার ফোন নম্বর বা অ্যাকাউন্টের নাম", ph: "01XXXXXXXX"
  },
  hlb: {
    group: "মালয়েশিয়া (রিঙ্গিত)", label: "Hong Leong Bank", cur: "MYR",
    num: "13951106562", name: "নাম: HOSSAN AMIR (Hong Leong Bank)",
    how: "Hong Leong Bank অ্যাকাউন্টে ট্রান্সফার করুন (অন্য ব্যাংক থেকে DuitNow বা Interbank Transfer-ও চলবে):",
    qr: "/1795917111342.jpg",
    trx: "রেফারেন্স / ট্রানজেকশন নম্বর", sndL: "আপনার ফোন নম্বর বা অ্যাকাউন্টের নাম", ph: "01XXXXXXXX"
  },
  shopeepay: {
    group: "মালয়েশিয়া (রিঙ্গিত)", label: "ShopeePay", cur: "MYR",
    num: "45873500505715", name: "নাম: AMIR ****** (ShopeePay)",
    how: "ShopeePay অ্যাকাউন্ট নম্বরে টাকা পাঠান:",
    qr: "/no_markReactNative-snapshot-image_10.png",
    trx: "রেফারেন্স / ট্রানজেকশন নম্বর", sndL: "আপনার ফোন নম্বর বা অ্যাকাউন্টের নাম", ph: "01XXXXXXXX"
  }
};

// নিরাপত্তা-জাল: ড্যাশবোর্ড ফাইলে QR-এর জায়গা না থাকলে এখান থেকে QR দেখানো হবে
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("qrWrap")) return;
  var pay = document.querySelector(".pay"), sel = document.getElementById("method");
  if (!pay || !sel) return;
  var wrap = document.createElement("div");
  wrap.style.cssText = "display:none;margin-top:12px;text-align:center";
  var note = document.createElement("div");
  note.style.cssText = "font-size:14px;margin-bottom:6px";
  note.textContent = "অথবা QR স্ক্যান করে পাঠান:";
  var img = document.createElement("img");
  img.alt = "QR কোড";
  img.style.cssText = "max-width:260px;width:100%;border-radius:10px;border:1px solid #fbcfe8;background:#fff";
  wrap.appendChild(note); wrap.appendChild(img); pay.appendChild(wrap);
  setInterval(function () {
    var m = window.PAY_METHODS[sel.value];
    if (m && m.qr) {
      if (img.getAttribute("src") !== m.qr) img.src = m.qr;
      wrap.style.display = "block";
    } else { wrap.style.display = "none"; }
  }, 300);
});
