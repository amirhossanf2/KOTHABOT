// Kothabot ভাষা ফাইল: বাংলা (bn), English (en), Bahasa Malaysia (ms)
// প্রতিটি লেখা: "কী": [বাংলা, English, Malay]
(function () {
  var T = {
    err: ["সমস্যা: ", "Problem: ", "Masalah: "],

    // হোম পাতা
            h_title: ["Kothabot কথাবট - ব্যবসার জন্য AI চ্যাট সহকারী (Messenger ও ওয়েবসাইট)", "Kothabot - AI Chat Assistant for Messenger & Website", "Kothabot - Pembantu Sembang AI untuk Messenger & Laman Web"],
    h_login: ["লগইন", "Log in", "Log masuk"],
    h_hero1: ["আপনার ব্যবসার হয়ে AI উত্তর দেবে, দিনরাত ২৪ ঘণ্টা", "AI replies to your customers for you, 24 hours a day", "AI membalas pelanggan anda, 24 jam sehari"],
        h_hero2: ["Facebook Messenger আর আপনার ওয়েবসাইটে গ্রাহকের মেসেজের উত্তর নিজে নিজেই চলে যায়। WhatsApp শীঘ্রই আসছে।", "Customer messages on Facebook Messenger and your website are answered automatically. WhatsApp is coming soon.", "Mesej pelanggan di Facebook Messenger dan laman web anda dibalas secara automatik. WhatsApp akan datang."],
    h_start: ["শুরু করুন", "Get started", "Mulakan"],
    h_how: ["কীভাবে কাজ করে", "How it works", "Cara ia berfungsi"],
    h_s1t: ["অ্যাকাউন্ট খুলুন", "Create an account", "Buat akaun"],
    h_s1d: ["ইমেইল দিয়ে এক মিনিটে অ্যাকাউন্ট খুলুন।", "Sign up with your email in a minute.", "Daftar dengan e-mel anda dalam seminit."],
    h_s2t: ["ব্যবসার তথ্য দিন", "Add your business info", "Masukkan maklumat perniagaan"],
    h_s2d: ["পণ্য, দাম, ঠিকানা আর সাধারণ প্রশ্নের উত্তর লিখে রাখুন।", "Enter your products, prices, address and common questions.", "Isi produk, harga, alamat dan soalan lazim."],
    h_s3t: ["চ্যানেল যুক্ত করুন", "Connect your channels", "Sambungkan saluran"],
        h_s3d: ["Messenger পেজ আর ওয়েবসাইট চ্যাট যুক্ত করুন। WhatsApp শীঘ্রই আসছে।", "Connect your Messenger page and website chat. WhatsApp is coming soon.", "Sambungkan halaman Messenger dan sembang web. WhatsApp akan datang."],
    h_s4t: ["AI উত্তর দেবে", "AI replies for you", "AI membalas untuk anda"],
    h_s4d: ["আপনার তথ্য দেখে AI গ্রাহককে নিজে উত্তর দেয়।", "AI answers customers using your information.", "AI menjawab pelanggan berdasarkan maklumat anda."],
    h_plans: ["প্যাকেজ", "Packages", "Pakej"],
    h_month: ["/ মাস", "/ month", "/ bulan"],
            h_ch1: ["১টি চ্যানেল (আপনার পছন্দ)", "1 channel of your choice", "1 saluran pilihan anda"],
    h_ch2: ["২টি চ্যানেল (আপনার পছন্দ)", "2 channels of your choice", "2 saluran pilihan anda"],
    h_chall: ["সব চ্যানেল", "All channels", "Semua saluran"],
    h_m500: ["৫০০ মেসেজ", "500 messages", "500 mesej"],
    h_m2000: ["২,০০০ মেসেজ", "2,000 messages", "2,000 mesej"],
    h_m1000: ["১,০০০ মেসেজ", "1,000 messages", "1,000 mesej"],
    h_m5000: ["৫,০০০ মেসেজ", "5,000 messages", "5,000 mesej"],
    h_m10000: ["১০,০০০ মেসেজ", "10,000 messages", "10,000 mesej"],
    h_best: ["সেরা", "Best value", "Terbaik"],
    h_buy: ["নিন", "Choose", "Pilih"],
    h_meta: [
      "WhatsApp-এর মেসেজ ফি Meta আলাদাভাবে নেয়। এটা প্যাকেজের দামের বাইরে, সরাসরি আপনার কার্ড থেকে কাটে। প্রতিটি WhatsApp নম্বরে প্রতি মাসের প্রথম ১,০০০ উত্তর Meta-র পক্ষ থেকে বিনামূল্যে, এরপর সামান্য ফি।",
      "WhatsApp message fees are charged separately by Meta, outside the package price, directly to your card. Meta gives the first 1,000 replies per WhatsApp number each month free, with a small fee after that.",
      "Yuran mesej WhatsApp dikenakan oleh Meta secara berasingan, di luar harga pakej, terus daripada kad anda. Meta memberi 1,000 balasan pertama setiap bulan untuk setiap nombor WhatsApp secara percuma, selepas itu dikenakan yuran kecil."
    ],

    // লগইন পাতা
    a_title: ["Kothabot - লগইন", "Kothabot - Log in", "Kothabot - Log masuk"],
    a_tab_in: ["লগইন", "Log in", "Log masuk"],
    a_tab_up: ["নতুন অ্যাকাউন্ট", "New account", "Akaun baharu"],
    a_email: ["ইমেইল", "Email", "E-mel"],
    a_pw: ["পাসওয়ার্ড", "Password", "Kata laluan"],
    a_pwhint: ["কমপক্ষে ৬ অক্ষর", "At least 6 characters", "Sekurang-kurangnya 6 aksara"],
    a_btn_in: ["লগইন করুন", "Log in", "Log masuk"],
    a_btn_up: ["অ্যাকাউন্ট খুলুন", "Create account", "Buat akaun"],
    a_wait: ["অপেক্ষা করুন...", "Please wait...", "Sila tunggu..."],
    a_confirm: [
      "আপনার ইমেইলে একটা কনফার্মেশন লিংক পাঠানো হয়েছে। লিংকে ট্যাপ করে অ্যাকাউন্ট চালু করুন।",
      "A confirmation link has been sent to your email. Tap the link to activate your account.",
      "Pautan pengesahan telah dihantar ke e-mel anda. Ketik pautan itu untuk mengaktifkan akaun anda."
    ],

    // ড্যাশবোর্ড
    d_title: ["Kothabot - ড্যাশবোর্ড", "Kothabot - Dashboard", "Kothabot - Papan pemuka"],
    d_logout: ["লগআউট", "Log out", "Log keluar"],
    d_loading: ["লোড হচ্ছে...", "Loading...", "Memuatkan..."],
    d_welcome: ["স্বাগতম, {email}", "Welcome, {email}", "Selamat datang, {email}"],
    d_sub_on: ["আপনার প্যাকেজ চালু আছে: {plan}", "Your package is active: {plan}", "Pakej anda aktif: {plan}"],
    d_sub_off: ["এখনো কোনো প্যাকেজ চালু নেই।", "No active package yet.", "Belum ada pakej aktif."],
    d_biz_h: ["আপনার ব্যবসার তথ্য", "Your business information", "Maklumat perniagaan anda"],
    d_biz_name: ["ব্যবসার নাম", "Business name", "Nama perniagaan"],
    d_biz_desc: [
      "বিবরণ: কী বিক্রি করেন, পণ্য ও দাম, খোলা-বন্ধের সময়, ঠিকানা, ডেলিভারি",
      "Description: what you sell, products and prices, opening hours, address, delivery",
      "Penerangan: apa yang dijual, produk dan harga, waktu operasi, alamat, penghantaran"
    ],
    d_biz_desc_ph: [
      "যেমন: আমরা টি-শার্ট বিক্রি করি। সাদা টি-শার্ট RM 35, কালো RM 38। সকাল ১০টা থেকে রাত ৮টা খোলা। ঠিকানা: ...",
      "Example: We sell t-shirts. White RM 35, black RM 38. Open 10am-8pm. Address: ...",
      "Contoh: Kami jual baju-T. Putih RM 35, hitam RM 38. Buka 10 pagi-8 malam. Alamat: ..."
    ],
    d_biz_faq: [
      "সাধারণ প্রশ্ন ও উত্তর (ঐচ্ছিক)",
      "Common questions and answers (optional)",
      "Soalan lazim dan jawapan (pilihan)"
    ],
    d_web: [
      "আপনার ওয়েবসাইটের লিংক (ঐচ্ছিক)",
      "Your website link (optional)",
      "Pautan laman web anda (pilihan)"
    ],
    d_web_hint: [
      "ওয়েবসাইট থাকলে লিংক দিয়ে \"তথ্য আনুন\" চাপুন। AI সাইট পড়ে নিচের বিবরণের ঘরে লিখে দেবে। তারপর আপনি দেখে ঠিক করে সংরক্ষণ করুন।",
      "If you have a website, paste the link and press \"Import info\". The AI reads the site and writes the description for you. Then check it, fix it and save.",
      "Jika ada laman web, tampal pautan dan tekan \"Ambil maklumat\". AI akan baca laman itu dan tulis penerangan. Kemudian semak, betulkan dan simpan."
    ],
    d_web_btn: ["তথ্য আনুন", "Import info", "Ambil maklumat"],
    d_web_busy: [
      "সাইট পড়া হচ্ছে, এক মিনিট পর্যন্ত লাগতে পারে...",
      "Reading your site, this can take up to a minute...",
      "Membaca laman web, mungkin mengambil masa sehingga seminit..."
    ],
    d_web_done: [
      "তথ্য এসেছে। নিচের বিবরণ দেখে, ভুল থাকলে ঠিক করে সংরক্ষণ করুন ✓",
      "Info imported. Check the description below, fix any mistakes and save ✓",
      "Maklumat diambil. Semak penerangan di bawah, betulkan kesilapan dan simpan ✓"
    ],
    d_web_bad: [
      "https:// দিয়ে শুরু হওয়া ঠিক লিংক দিন।",
      "Enter a valid link starting with https://",
      "Masukkan pautan sah bermula dengan https://"
    ],
    d_web_replace: [
      "বিবরণের ঘরে আগের লেখা আছে। নতুন তথ্য দিয়ে বদলাবেন?",
      "The description already has text. Replace it with the imported info?",
      "Penerangan sudah ada teks. Gantikan dengan maklumat yang diambil?"
    ],
    d_web_warn: [
      "AI-এর আনা তথ্য ভুল বা পুরোনো হতে পারে। সংরক্ষণের আগে প্রতিটা দাম নিজে মিলিয়ে নিন।",
      "AI-imported info can be wrong or out of date. Check every price yourself before saving.",
      "Maklumat dari AI mungkin salah atau lapuk. Semak setiap harga sendiri sebelum simpan."
    ],
    d_pg: [
      "Facebook Page ID (Messenger বটের জন্য)",
      "Facebook Page ID (for the Messenger bot)",
      "ID Halaman Facebook (untuk bot Messenger)"
    ],
    d_pg_hint: [
      "Page ID কোথায় পাবেন: আপনার Facebook Page → About → Page transparency → Page ID। শুধু সংখ্যা।",
      "Where to find it: your Facebook Page → About → Page transparency → Page ID. Numbers only.",
      "Di mana nak cari: Halaman Facebook anda → About → Page transparency → Page ID. Nombor sahaja."
    ],
    d_pg_bad: [
      "Page ID শুধু সংখ্যা হতে হবে (৫ থেকে ২০ অঙ্ক)।",
      "Page ID must be numbers only (5 to 20 digits).",
      "ID Halaman mesti nombor sahaja (5 hingga 20 digit)."
    ],
    d_pg_dup: [
      "এই Page ID অন্য একটা অ্যাকাউন্টে আগে থেকেই আছে।",
      "This Page ID is already used by another account.",
      "ID Halaman ini sudah digunakan oleh akaun lain."
    ],
    d_web_err: [
      "সাইট থেকে তথ্য আনা যায়নি: ",
      "Could not import from the site: ",
      "Tidak dapat ambil maklumat dari laman: "
    ],
    d_save: ["সংরক্ষণ করুন", "Save", "Simpan"],
    d_saving: ["সংরক্ষণ হচ্ছে...", "Saving...", "Menyimpan..."],
    d_saved: ["সংরক্ষণ হয়েছে ✓", "Saved ✓", "Disimpan ✓"],
    d_pay_h: ["প্যাকেজ ও পেমেন্ট", "Package and payment", "Pakej dan pembayaran"],
    d_need_biz: [
      "আগে ওপরে ব্যবসার তথ্য সংরক্ষণ করুন, তারপর পেমেন্ট করতে পারবেন।",
      "Save your business information above first, then you can pay.",
      "Simpan maklumat perniagaan di atas dahulu, kemudian anda boleh membayar."
    ],
    d_plan: ["প্যাকেজ বেছে নিন", "Choose a package", "Pilih pakej"],
    d_method: ["কোন মাধ্যমে পাঠাবেন", "Pay using", "Bayar melalui"],
    d_amount: ["টাকার পরিমাণ: {amt}", "Amount: {amt}", "Jumlah: {amt}"],
    d_bdt: ["{n} টাকা", "{n} BDT", "{n} BDT"],
    d_per_month: ["/মাস", "/month", "/bulan"],
    d_or_qr: ["অথবা QR স্ক্যান করে পাঠান:", "Or scan the QR code to pay:", "Atau imbas kod QR untuk membayar:"],
    d_myr_note: [
      "টাকা পাঠানোর পর পেমেন্টের স্ক্রিনশট নিচে আপলোড করুন। স্ক্রিনশটে অ্যামাউন্ট আর সময় দেখা যেতে হবে।",
      "After paying, upload a screenshot of the payment below. The amount and time must be visible.",
      "Selepas membayar, muat naik tangkapan skrin pembayaran di bawah. Jumlah dan masa mesti kelihatan."
    ],
    d_shot: ["পেমেন্টের স্ক্রিনশট", "Payment screenshot", "Tangkapan skrin pembayaran"],
    d_shot_opt: ["(ঐচ্ছিক, সর্বোচ্চ ৩ MB)", "(optional, max 3 MB)", "(pilihan, maks 3 MB)"],
    d_shot_req: ["(আবশ্যক, সর্বোচ্চ ৩ MB)", "(required, max 3 MB)", "(wajib, maks 3 MB)"],
    d_submit: ["পেমেন্ট জমা দিন", "Submit payment", "Hantar pembayaran"],
    d_submitting: ["জমা হচ্ছে...", "Submitting...", "Menghantar..."],
    d_done: [
      "জমা হয়েছে ✓ আমরা যাচাই করে প্যাকেজ চালু করব।",
      "Submitted ✓ We will verify it and activate your package.",
      "Dihantar ✓ Kami akan mengesahkan dan mengaktifkan pakej anda."
    ],
    d_st_pending: ["যাচাই চলছে", "Under review", "Dalam semakan"],
    d_st_verified: ["নিশ্চিত", "Confirmed", "Disahkan"],
    d_st_rejected: ["বাতিল", "Rejected", "Ditolak"],
    d_ch_h: ["চ্যানেল সংযোগ", "Channel connection", "Sambungan saluran"],
    d_ch_soon: [
      "WhatsApp ও Messenger সংযোগ শীঘ্রই আসছে।",
      "WhatsApp and Messenger connection is coming soon.",
      "Sambungan WhatsApp dan Messenger akan tiba tidak lama lagi."
    ],
    e_trx: [
      "লেনদেন নম্বর ঠিক নয়। মেসেজ বা অ্যাপ থেকে দেখে আবার লিখুন।",
      "The transaction ID is not valid. Check your message or app and enter it again.",
      "ID transaksi tidak sah. Semak mesej atau aplikasi anda dan masukkan semula."
    ],
    e_bd_num: [
      "নম্বর ১১ সংখ্যার হতে হবে (01 দিয়ে শুরু)।",
      "The number must be 11 digits and start with 01.",
      "Nombor mesti 11 digit dan bermula dengan 01."
    ],
    e_myr_snd: ["আপনার ফোন নম্বর বা নাম লিখুন।", "Enter your phone number or name.", "Masukkan nombor telefon atau nama anda."],
    e_shot_need: ["পেমেন্টের স্ক্রিনশট দিন।", "Please add the payment screenshot.", "Sila lampirkan tangkapan skrin pembayaran."],
    e_shot_big: [
      "স্ক্রিনশট ৩ MB-এর বেশি। ছোট ছবি দিন।",
      "The screenshot is over 3 MB. Please use a smaller image.",
      "Tangkapan skrin melebihi 3 MB. Sila guna imej yang lebih kecil."
    ],
    e_shot_up: ["স্ক্রিনশট দেওয়া যায়নি: ", "Could not upload the screenshot: ", "Tidak dapat memuat naik tangkapan skrin: "],
    e_dup: ["এই লেনদেন নম্বর আগেই জমা দেওয়া হয়েছে।", "This transaction ID was already submitted.", "ID transaksi ini telah dihantar."],

    // পেমেন্টের মাধ্যম
    grp_bd: ["বাংলাদেশ (টাকা)", "Bangladesh (BDT)", "Bangladesh (BDT)"],
    grp_my: ["মালয়েশিয়া (রিঙ্গিত)", "Malaysia (MYR)", "Malaysia (MYR)"],
    p_name: ["নাম", "Name", "Nama"],
    p_trx_bkash: ["বিকাশ TrxID", "bKash TrxID", "bKash TrxID"],
    p_trx_nagad: ["নগদ TrxID", "Nagad TrxID", "Nagad TrxID"],
    p_trx_ref: ["রেফারেন্স / ট্রানজেকশন নম্বর", "Reference / transaction number", "Rujukan / nombor transaksi"],
    p_snd_bd: ["যে নম্বর থেকে টাকা পাঠিয়েছেন", "Number you sent the money from", "Nombor yang anda gunakan untuk menghantar wang"],
    p_snd_my: ["আপনার ফোন নম্বর বা অ্যাকাউন্টের নাম", "Your phone number or account name", "Nombor telefon atau nama akaun anda"],
    p_how_bkash: [
      "বিকাশ থেকে Send Money করে এই নম্বরে টাকা পাঠান:",
      "Send money to this number using bKash \"Send Money\":",
      "Hantar wang ke nombor ini melalui \"Send Money\" bKash:"
    ],
    p_how_nagad: [
      "নগদ থেকে Send Money করে এই নম্বরে টাকা পাঠান:",
      "Send money to this number using Nagad \"Send Money\":",
      "Hantar wang ke nombor ini melalui \"Send Money\" Nagad:"
    ],
    p_how_tng: [
      "Touch 'n Go eWallet অ্যাকাউন্ট নম্বরে টাকা পাঠান:",
      "Send money to this Touch 'n Go eWallet account number:",
      "Hantar wang ke nombor akaun Touch 'n Go eWallet ini:"
    ],
    p_how_hlb: [
      "Hong Leong Bank অ্যাকাউন্টে ট্রান্সফার করুন (অন্য ব্যাংক থেকে DuitNow বা Interbank Transfer-ও চলবে):",
      "Transfer to this Hong Leong Bank account (DuitNow or interbank transfer from other banks also works):",
      "Pindahkan wang ke akaun Hong Leong Bank ini (DuitNow atau pindahan antara bank dari bank lain juga boleh):"
    ],
    p_how_shopeepay: [
      "ShopeePay অ্যাকাউন্ট নম্বরে টাকা পাঠান:",
      "Send money to this ShopeePay account number:",
      "Hantar wang ke nombor akaun ShopeePay ini:"
    ]
  };

  var LANGS = [["bn", "বাংলা"], ["en", "English"], ["ms", "Melayu"]];
  var IDX = { bn: 0, en: 1, ms: 2 };

  function detect() {
    try { var s = localStorage.getItem("kb_lang"); if (s && IDX[s] !== undefined) return s; } catch (e) {}
    var n = ((navigator.languages && navigator.languages[0]) || navigator.language || "en").toLowerCase();
    if (n.indexOf("bn") === 0) return "bn";
    if (n.indexOf("ms") === 0 || n.indexOf("id") === 0) return "ms";
    return "en";
  }
  var cur = detect();

  // t("কী") বা t("কী", {নাম: মান})। কী না পেলে কী-টাই ফেরত দেয়।
  window.t = function (k, vars) {
    var s = T[k] ? T[k][IDX[cur]] : k;
    if (vars) for (var v in vars) s = s.split("{" + v + "}").join(vars[v]);
    return s;
  };
  window.getLang = function () { return cur; };

  function paint() {
    var sel = document.getElementById("langSel");
    if (sel) sel.value = cur;
  }
  function apply() {
    document.documentElement.lang = cur;
    var a = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < a.length; i++) a[i].textContent = t(a[i].getAttribute("data-i18n"));
    var b = document.querySelectorAll("[data-i18n-ph]");
    for (var j = 0; j < b.length; j++) b[j].placeholder = t(b[j].getAttribute("data-i18n-ph"));
    var tk = document.body && document.body.getAttribute("data-title");
    if (tk) document.title = t(tk);
    paint();
    if (typeof window.onLangChange === "function") window.onLangChange();
  }
  window.setLang = function (l) {
    if (IDX[l] === undefined) return;
    cur = l;
    try { localStorage.setItem("kb_lang", l); } catch (e) {}
    apply();
  };

  function mount() {
    var wrap = document.createElement("span");
    wrap.id = "langSwitch";
    wrap.style.cssText = "display:inline-flex;align-items:center;gap:4px;font-family:system-ui,sans-serif";
    var globe = document.createElement("span");
    globe.textContent = "🌐";
    globe.style.cssText = "font-size:16px;line-height:1";
    var sel = document.createElement("select");
    sel.id = "langSel";
    sel.setAttribute("aria-label", "Language");
    sel.style.cssText = "width:auto;margin:0;padding:6px 8px;border-radius:8px;border:1px solid #fff;background:#fff;color:#0f766e;font-size:14px;cursor:pointer";
    LANGS.forEach(function (p) {
      var o = document.createElement("option");
      o.value = p[0]; o.textContent = p[1];
      sel.appendChild(o);
    });
    sel.onchange = function () { setLang(sel.value); };
    wrap.appendChild(globe); wrap.appendChild(sel);
    var slot = document.getElementById("langSlot");
    var hd = document.querySelector("header");
    if (slot) slot.appendChild(wrap);
    else if (hd) {
      hd.style.display = "flex"; hd.style.justifyContent = "space-between";
      hd.style.alignItems = "center"; hd.style.gap = "10px";
      hd.appendChild(wrap);
    } else {
      wrap.style.position = "fixed"; wrap.style.top = "10px"; wrap.style.right = "10px"; wrap.style.zIndex = "9999";
      document.body.appendChild(wrap);
    }
    apply();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
