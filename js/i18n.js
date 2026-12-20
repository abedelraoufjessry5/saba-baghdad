/* Texts in the three languages. Arabic is written in a neutral form (plural
   "you" / plain nouns) so it reads right for every customer - there is no
   male/female choice anywhere in the app.
   A key missing from "ku" falls back to Arabic, then to the key itself. */
import { KEYS } from "./config.js";

const ar = {
  "brand.name": "صيدلية صبا بغداد",
  "brand.short": "صبا بغداد",
  "brand.tagline": "عنوانكم للصحة والجمال",

  "tab.home": "الرئيسية",
  "tab.categories": "الأقسام",
  "tab.products": "المنتجات",
  "tab.cart": "سلتي",
  "tab.account": "الحساب",

  "search.placeholder": "بحث عن منتج أو ماركة…",
  "search.empty": "لا توجد نتائج بهذا الاسم",
  "search.all": "كل النتائج",
  "search.related": "لا توجد نتيجة مطابقة تماماً، هذه أقرب النتائج",
  "search.everywhere": "لا توجد نتائج في هذا القسم، هذه النتائج من كل المنتجات",
  "search.ask": "لم تجدوا المنتج؟ اسألونا عبر واتساب",
  "search.askMsg": "مرحباً، أبحث عن:",

  "concern.label": "ابدأوا من هنا",
  "concern.title": "ماذا تحتاجون اليوم؟",
  "concern.sub": "اختاروا الحالة لتظهر لكم المنتجات المناسبة",

  "cats.label": "تصفّح",
  "cats.title": "الأقسام",
  "cats.count": "قسم فرعي",

  "brands.label": "موثوق",
  "brands.title": "ماركاتنا",
  "brands.sub": "أصلية ومستوردة",

  "products.label": "مختارات",
  "products.title": "منتجات مميزة",
  "products.range": "عرض التشكيلة",


  "trend.label": "من كوريا",
  "trend.title": "الأكثر مبيعاً",

  "offers.label": "SABA OFFERS",
  "offers.title": "عروض صبا",
  "offers.sub": "خصومات حقيقية على منتجات أصلية، لفترة محدودة",
  "offers.all": "كل العروض",
  "offers.page": "العروض",
  "offers.save": "توفير",
  "offers.empty": "لا توجد عروض حالياً، تابعونا قريباً",
  "trend.sub": "منتجات كورية أصلية، وصلت حديثاً",


  "trust.title": "لماذا صبا بغداد؟",
  "trust.price": "أفضل سعر في العراق",
  "trust.priceSub": "نراجع أسعار السوق باستمرار",
  "trust.original": "منتجات أصلية",
  "trust.originalSub": "مستوردة ومضمونة",
  "trust.guarantee": "صيدلي يجيب عن أسئلتكم",
  "trust.guaranteeSub": "استشارة مجانية قبل الشراء",
  "trust.shipping": "توصيل لكل العراق",
  "trust.shippingSub": "كل المحافظات",

  "contact.label": "نحن هنا",
  "contact.title": "تواصلوا معنا",
  "contact.sub": "اسألوا الصيدلي مباشرة عبر واتساب",
  "contact.whatsapp": "راسلونا الآن عبر واتساب",
  "contact.pick": "كيف نساعدكم؟",
  "contact.msg1": "أرغب بالسؤال عن منتج",
  "contact.msg2": "أرغب بطلب منتج معيّن",
  "contact.msg3": "أرغب باستشارة عن بشرتي",
  "contact.location": "موقع الصيدلية",
  "contact.follow": "تابعونا",
  "contact.services": "الخدمات والآراء",
  "contact.about": "من نحن",

  "welcome.pick": "اختيار اللغة",
  "lang.change": "تغيير اللغة",
  close: "إغلاق",
  back: "رجوع",
  loading: "جارٍ التحميل...",
  empty: "لا توجد نتائج",
  err: "حدث خطأ، يرجى المحاولة مرة أخرى",
  offline: "لا يوجد اتصال بالإنترنت",
  showAll: "عرض الكل",
  showLess: "عرض أقل",
  loadMore: "عرض المزيد",
  all: "الكل",
  currency: "د.ع",

  "shop.search": "بحث عن منتج أو ماركة...",
  "shop.add": "إضافة للسلة",
  "shop.added": "✓ أُضيف",
  "shop.qty": "الكمية",

  "cart.empty": "السلة فارغة",
  "cart.subtotal": "المنتجات",
  "cart.delivery": "التوصيل",
  "cart.total": "الكلي",
  "cart.zone": "التوصيل إلى",
  "zone.all": "بغداد وكل المحافظات",
  "cart.checkout": "إتمام الطلب — الدفع عند الاستلام",
  "cart.name": "الاسم",
  "cart.phone": "رقم الهاتف",
  "cart.phoneHint": "مثال: 07xx xxx xxxx",
  "cart.address": "العنوان",
  "cart.notes": "ملاحظات (اختياري)",
  "cart.sending": "جاري إرسال الطلب...",
  "cart.badPhone": "يرجى كتابة رقم موبايل عراقي صحيح، مثل 07701234567",
  "cart.done": "استلمنا طلبكم رقم",
  "cart.doneTotal": "الكلي",
  "cart.doneSub": "سنتصل بكم لتأكيد التوصيل. الدفع عند الاستلام.",
  "cart.continue": "متابعة التسوق",
  "cart.remove": "حذف",
  "cart.gone": "غير متوفر حالياً",
  "cart.goneNote": "بعض المنتجات لم تعد متوفرة، احذفوها لإتمام الطلب",
  "cart.waFallback": "المتجر مشغول الآن ولم يصلنا الطلب. أرسلوه لنا عبر واتساب بضغطة واحدة ونثبّته لكم فوراً:",
  "cart.waSend": "إرسال الطلب عبر واتساب",
  "cart.waMsg": "طلب جديد من التطبيق (الدفع عند الاستلام):",

  "acc.login": "تسجيل الدخول",
  "acc.register": "حساب جديد",
  "acc.email": "الإيميل",
  "acc.password": "كلمة المرور",
  "acc.passwordHint": "٨ أحرف أو أكثر",
  "acc.phone": "رقم الهاتف (اختياري)",
  "acc.enter": "دخول",
  "acc.create": "إنشاء الحساب",
  "acc.toRegister": "ليس لديكم حساب؟ أنشئوا حساباً جديداً",
  "acc.toLogin": "لديكم حساب؟ سجّلوا الدخول",
  "acc.mine": "حسابي",
  "acc.hello": "أهلاً",
  "acc.logout": "تسجيل الخروج",
  "acc.delete": "حذف الحساب",
  "acc.deleteWarn": "هذا الإجراء يوقف الحساب نهائياً ويمسح البيانات الشخصية. اكتبوا كلمة المرور للتأكيد.",
  "acc.deleteConfirm": "تأكيد حذف الحساب",
  "acc.deleted": "تم حذف الحساب.",
  "acc.cancel": "تراجع",
  "acc.sessionOver": "انتهت الجلسة، سجّلوا الدخول مرة ثانية",

  "orders.title": "طلباتي",
  "orders.empty": "لا توجد طلبات بعد",
  "orders.signinHint": "سجّلوا الدخول لتظهر طلباتكم على كل الأجهزة",
  "orders.reorder": "اطلبه مرة ثانية",
  "orders.issue": "هل لديكم استفسار عن الطلب؟",
  "orders.issueMsg": "مرحبا، عندي استفسار عن طلبي",
  "orders.total": "الكلي",
  "st.new": "استلمنا طلبكم",
  "st.prep": "قيد التجهيز",
  "st.way": "في الطريق",
  "st.done": "تم التسليم",
  "st.cancel": "ملغي",

  "page.about": "من نحن",
  "page.services": "الخدمات والآراء"
};

const en = {
  "brand.name": "Saba Baghdad Pharmacy",
  "brand.short": "Saba Baghdad",
  "brand.tagline": "Your address for health & beauty",
  "tab.home": "Home",
  "tab.categories": "Categories",
  "tab.products": "Products",
  "tab.cart": "Cart",
  "tab.account": "Account",
  "search.placeholder": "Type here… we will help you",
  "search.empty": "No products found",
  "search.all": "See all results",
  "search.related": "No exact match, these are the closest results",
  "search.everywhere": "Nothing in this category, showing results from all products",
  "search.ask": "Can't find it? Ask us on WhatsApp",
  "search.askMsg": "Hello, I am looking for:",
  "concern.label": "Start here",
  "concern.title": "What do you need today?",
  "concern.sub": "Pick your concern and we'll take you to what treats it",
  "cats.label": "Browse",
  "cats.title": "Categories",
  "cats.count": "subcategories",
  "brands.label": "Trusted",
  "brands.title": "Brands we carry",
  "brands.sub": "Authentic and imported",
  "products.label": "Selected",
  "products.title": "Featured products",
  "products.range": "See the range",
  "trend.label": "From Korea",
  "trend.title": "Best sellers",

  "offers.label": "SABA OFFERS",
  "offers.title": "Saba offers",
  "offers.sub": "Real discounts on authentic products, for a limited time",
  "offers.all": "All offers",
  "offers.page": "Offers",
  "offers.save": "You save",
  "offers.empty": "No offers right now, check back soon",
  "trend.sub": "Korean and authentic, just arrived",
  "trust.title": "Why buy from Saba Baghdad",
  "trust.price": "Best price in Iraq",
  "trust.priceSub": "We match market prices",
  "trust.original": "Authentic products",
  "trust.originalSub": "Imported and guaranteed",
  "trust.guarantee": "A pharmacist answers",
  "trust.guaranteeSub": "Free advice before you buy",
  "trust.shipping": "Shipping across Iraq",
  "trust.shippingSub": "All provinces",
  "contact.label": "We're here",
  "contact.title": "Contact us",
  "contact.sub": "Ask the pharmacist directly on WhatsApp",
  "contact.whatsapp": "Message us on WhatsApp",
  "contact.pick": "What do you need?",
  "contact.msg1": "I'd like to ask about a product",
  "contact.msg2": "I'd like to order a specific product",
  "contact.msg3": "I'd like advice about my skin",
  "contact.location": "Pharmacy location",
  "contact.follow": "Follow us",
  "contact.services": "Services & reviews",
  "contact.about": "About us",
  "welcome.pick": "Choose your language",
  "lang.change": "Change language",
  close: "Close",
  back: "Back",
  loading: "Loading...",
  empty: "No results",
  err: "Something went wrong, please try again",
  offline: "No internet connection",
  showAll: "Show all",
  showLess: "Show less",
  loadMore: "Show more",
  all: "All",
  currency: "IQD",
  "shop.search": "Search products, brands...",
  "shop.add": "Add to cart",
  "shop.added": "✓ Added",
  "shop.qty": "Quantity",
  "cart.empty": "Your cart is empty",
  "cart.subtotal": "Products",
  "cart.delivery": "Delivery",
  "cart.total": "Total",
  "cart.zone": "Deliver to",
  "zone.all": "Baghdad and all provinces",
  "cart.checkout": "Place order (cash on delivery)",
  "cart.name": "Name",
  "cart.phone": "Phone",
  "cart.phoneHint": "e.g. 07xx xxx xxxx",
  "cart.address": "Address",
  "cart.notes": "Notes (optional)",
  "cart.sending": "Sending...",
  "cart.badPhone": "Please enter an Iraqi mobile number, e.g. 07701234567",
  "cart.done": "Order received",
  "cart.doneTotal": "Total",
  "cart.doneSub": "We'll call you to confirm delivery. Pay on arrival.",
  "cart.continue": "Continue shopping",
  "cart.remove": "Remove",
  "cart.gone": "Not available now",
  "cart.goneNote": "Some products are no longer available, remove them to place the order",
  "cart.waFallback": "The shop is busy and didn't get the order. Send it to us on WhatsApp in one tap and we'll confirm it right away:",
  "cart.waSend": "Send the order on WhatsApp",
  "cart.waMsg": "New order from the app (cash on delivery):",
  "acc.login": "Sign in",
  "acc.register": "New account",
  "acc.email": "Email",
  "acc.password": "Password",
  "acc.passwordHint": "8 characters or more",
  "acc.phone": "Phone (optional)",
  "acc.enter": "Sign in",
  "acc.create": "Create account",
  "acc.toRegister": "No account? Create one",
  "acc.toLogin": "Have an account? Sign in",
  "acc.mine": "My account",
  "acc.hello": "Hello",
  "acc.logout": "Sign out",
  "acc.delete": "Delete my account",
  "acc.deleteWarn": "This permanently closes your account and removes your personal data. Enter your password to confirm.",
  "acc.deleteConfirm": "Confirm deletion",
  "acc.deleted": "Your account has been deleted.",
  "acc.cancel": "Cancel",
  "acc.sessionOver": "Your session ended, please sign in again",
  "orders.title": "My orders",
  "orders.empty": "No orders yet",
  "orders.signinHint": "Sign in to see your orders on every device",
  "orders.reorder": "Order again",
  "orders.issue": "Problem with this order?",
  "orders.issueMsg": "Hello, I have a question about my order",
  "orders.total": "Total",
  "st.new": "Order received",
  "st.prep": "Being prepared",
  "st.way": "On its way",
  "st.done": "Delivered",
  "st.cancel": "Cancelled",
  "page.about": "About us",
  "page.services": "Services & reviews"
};

const ku = {
  "brand.name": "دەرمانخانەی سەبا بەغدا",
  "brand.short": "سەبا بەغدا",
  "brand.tagline": "ناونیشانتان بۆ تەندروستی و جوانی",
  "tab.home": "سەرەکی",
  "tab.categories": "بەشەکان",
  "tab.products": "بەرهەمەکان",
  "tab.cart": "سەبەتە",
  "tab.account": "هەژمار",
  "search.placeholder": "لێرە بنووسە… ئێمە یارمەتیت دەدەین",
  "search.empty": "هیچ بەرهەمێک نەدۆزرایەوە",
  "search.all": "هەموو ئەنجامەکان",
  "search.related": "هیچ ئەنجامێکی تەواو نییە، ئەمانە نزیکترین ئەنجامەکانن",
  "search.everywhere": "لەم بەشەدا هیچ نییە، ئەنجامەکان لە هەموو بەرهەمەکانەوەن",
  "search.ask": "بەرهەمەکەت نەدۆزییەوە؟ لە واتسئاپ پرسیارمان لێ بکە",
  "search.askMsg": "سڵاو، بەدوای ئەمەدا دەگەڕێم:",
  "concern.label": "لێرە دەست پێبکە",
  "concern.title": "ئەمڕۆ چی پێویستە؟",
  "concern.sub": "کێشەکەت هەڵبژێرە و ئێمە بەرهەمی گونجاوت پێ دەڵێین",
  "cats.label": "بگەڕێ",
  "cats.title": "بەشەکان",
  "cats.count": "بەشی لاوەکی",
  "brands.label": "متمانەپێکراو",
  "brands.title": "براندەکانی ئێمە",
  "brands.sub": "ئەسڵی و هاوردەکراو",
  "products.label": "هەڵبژاردە",
  "products.title": "بەرهەمی تایبەت",
  "trend.label": "لە کۆریاوە",
  "trend.title": "زۆرترین فرۆشراو",

  "offers.label": "SABA OFFERS",
  "offers.title": "ئۆفەرەکانی سەبا",
  "offers.sub": "داشکاندنی ڕاستەقینە لەسەر بەرهەمی ڕەسەن، بۆ ماوەیەکی سنووردار",
  "offers.all": "هەموو ئۆفەرەکان",
  "offers.page": "ئۆفەرەکان",
  "offers.save": "پاشەکەوت",
  "offers.empty": "ئێستا هیچ ئۆفەرێک نییە",
  "trend.sub": "کۆری و ڕەسەن، تازە گەیشتوون",
  "trust.title": "بۆچی لە سەبا بەغدا بکڕە",
  "trust.price": "باشترین نرخ لە عێراق",
  "trust.priceSub": "نرخی بازاڕ دەگرینەوە",
  "trust.original": "بەرهەمی ئەسڵی",
  "trust.originalSub": "هاوردەکراو و گەرەنتی",
  "trust.guarantee": "دەرمانساز وەڵامت دەداتەوە",
  "trust.guaranteeSub": "ڕاوێژی خۆڕایی پێش کڕین",
  "trust.shipping": "ناردن بۆ هەموو عێراق",
  "trust.shippingSub": "هەموو پارێزگاکان",
  "contact.label": "ئێمە لێرەین",
  "contact.title": "پەیوەندی",
  "contact.sub": "ڕاستەوخۆ لە واتسئاپ پرسیار لە دەرمانساز بکە",
  "contact.whatsapp": "لە واتسئاپ پەیام بنێرە",
  "contact.pick": "چی پێویستە؟",
  "contact.msg1": "دەمەوێت لەسەر بەرهەمێک بپرسم",
  "contact.msg2": "دەمەوێت بەرهەمێکی دیاریکراو داوا بکەم",
  "contact.msg3": "دەمەوێت ڕاوێژ لەسەر پێستم",
  "contact.location": "شوێنی دەرمانخانە",
  "contact.follow": "شوێنمان بکە",
  "contact.services": "خزمەتگوزاری و بۆچوونەکان",
  "contact.about": "دەربارەی ئێمە",
  "welcome.pick": "زمانەکەت هەڵبژێرە",
  close: "داخستن",
  back: "گەڕانەوە",
  showAll: "هەمووی پیشان بدە",
  showLess: "کەمتر پیشان بدە",
  currency: "د.ع",
  // shop, cart, account and orders
  "products.range": "بینینی کۆمەڵەکە",
  "lang.change": "گۆڕینی زمان",
  "loading": "بار دەکرێت...",
  "empty": "هیچ ئەنجامێک نییە",
  "err": "هەڵەیەک ڕوویدا، تکایە دووبارە هەوڵ بدەرەوە",
  "offline": "پەیوەندی ئینتەرنێت نییە",
  "loadMore": "زیاتر پیشان بدە",
  "all": "هەموو",
  "shop.search": "گەڕان بۆ بەرهەم یان براند...",
  "shop.add": "زیادکردن بۆ سەبەتە",
  "shop.added": "✓ زیادکرا",
  "shop.qty": "ژمارە",
  "cart.empty": "سەبەتەکەت بەتاڵە",
  "cart.subtotal": "بەرهەمەکان",
  "cart.delivery": "گەیاندن",
  "cart.total": "کۆی گشتی",
  "cart.zone": "گەیاندن بۆ",
  "zone.all": "بەغدا و هەموو پارێزگاکان",
  "cart.checkout": "تەواوکردنی داواکاری — پارەدان لە کاتی وەرگرتن",
  "cart.name": "ناو",
  "cart.phone": "ژمارەی مۆبایل",
  "cart.phoneHint": "نموونە: 07xx xxx xxxx",
  "cart.address": "ناونیشان",
  "cart.notes": "تێبینی (ئارەزوومەندانە)",
  "cart.sending": "داواکارییەکە دەنێردرێت...",
  "cart.badPhone": "تکایە ژمارەی مۆبایلێکی عێراقی دروست بنووسە، وەک 07701234567",
  "cart.done": "داواکارییەکەت وەرگیرا، ژمارە",
  "cart.doneTotal": "کۆی گشتی",
  "cart.doneSub": "پەیوەندیت پێوە دەکەین بۆ دڵنیاکردنەوەی گەیاندن. پارەدان لە کاتی وەرگرتن.",
  "cart.continue": "بەردەوامبوون لە بازاڕکردن",
  "cart.remove": "سڕینەوە",
  "cart.gone": "ئێستا بەردەست نییە",
  "cart.goneNote": "هەندێک بەرهەم چیتر بەردەست نین، بیانسڕەوە بۆ تەواوکردنی داواکاری",
  "acc.login": "چوونەژوورەوە",
  "acc.register": "هەژماری نوێ",
  "acc.email": "ئیمەیڵ",
  "acc.password": "وشەی نهێنی",
  "acc.passwordHint": "٨ پیت یان زیاتر",
  "acc.phone": "ژمارەی مۆبایل (ئارەزوومەندانە)",
  "acc.enter": "چوونەژوورەوە",
  "acc.create": "دروستکردنی هەژمار",
  "acc.toRegister": "هەژمارت نییە؟ هەژمارێکی نوێ دروست بکە",
  "acc.toLogin": "هەژمارت هەیە؟ بچۆ ژوورەوە",
  "acc.mine": "هەژمارەکەم",
  "acc.hello": "بەخێربێیت",
  "acc.logout": "چوونەدەرەوە",
  "acc.delete": "سڕینەوەی هەژمار",
  "acc.deleteWarn": "ئەم کارە هەژمارەکە بە یەکجاری دادەخات و زانیارییە کەسییەکان دەسڕێتەوە. بۆ دڵنیابوون وشەی نهێنی بنووسە.",
  "acc.deleteConfirm": "دڵنیاکردنەوەی سڕینەوەی هەژمار",
  "acc.deleted": "هەژمارەکە سڕایەوە.",
  "acc.cancel": "پاشگەزبوونەوە",
  "acc.sessionOver": "کاتی چوونەژوورەوە تەواو بوو، تکایە دووبارە بچۆ ژوورەوە",
  "orders.title": "داواکارییەکانم",
  "orders.empty": "هێشتا هیچ داواکارییەک نییە",
  "orders.signinHint": "بچۆ ژوورەوە بۆ ئەوەی داواکارییەکانت لە هەموو ئامێرێکدا ببینیت",
  "orders.reorder": "دووبارە داوای بکەرەوە",
  "orders.issue": "پرسیارت هەیە دەربارەی داواکارییەکە؟",
  "orders.issueMsg": "سڵاو، پرسیارێکم هەیە دەربارەی داواکارییەکەم",
  "orders.total": "کۆی گشتی",
  "st.new": "داواکارییەکەت وەرگیرا",
  "st.prep": "ئامادە دەکرێت",
  "st.way": "لە ڕێگادایە",
  "st.done": "گەیەندرا",
  "st.cancel": "هەڵوەشێنرایەوە",
  "page.about": "دەربارەی ئێمە",
  "page.services": "خزمەتگوزارییەکان و ڕاکان"
};

const DICTS = { ar, en, ku };
export const LANGS = [
  { code: "ar", label: "العربية", sub: "اللغة العربية" },
  { code: "en", label: "English", sub: "English" },
  { code: "ku", label: "کوردی", sub: "زمانی کوردی" }
];

let current = readLang() || "ar";

// Some app views and sandboxed frames refuse cookies and storage outright
// (reading them throws) - the app must still start, in Arabic.
function readCookie(name) {
  try {
    const m = document.cookie.match("(?:^|; )" + name.replace(".", "\\.") + "=([^;]*)");
    return m ? decodeURIComponent(m[1]) : null;
  } catch (e) {
    return null;
  }
}

// Stored twice: some WebViews wipe localStorage between launches, the cookie survives.
function readLang() {
  let v = null;
  try { v = localStorage.getItem(KEYS.lang); } catch (e) { /* storage blocked */ }
  if (!v) v = readCookie(KEYS.lang);
  return DICTS[v] ? v : null;
}

let chosenThisVisit = false;
export function langChosen() {
  return chosenThisVisit || readLang() !== null;
}

export function lang() {
  return current;
}

export function isRTL() {
  return current !== "en";
}

export function setLang(code) {
  if (!DICTS[code]) return;
  current = code;
  try { localStorage.setItem(KEYS.lang, code); } catch (e) { /* ignore */ }
  try {
    document.cookie = KEYS.lang + "=" + code + ";path=/;max-age=" + 60 * 60 * 24 * 365 * 5 + ";samesite=lax";
  } catch (e) { /* cookies blocked */ }
  chosenThisVisit = true;
  applyDocumentLang();
}

export function applyDocumentLang() {
  document.documentElement.lang = current;
  document.documentElement.dir = isRTL() ? "rtl" : "ltr";
}

export function t(key) {
  const v = DICTS[current][key] ?? ar[key];
  return v === undefined ? key : v;
}

// For content objects shaped like { ar, en, ku }.
export function pickLang(obj) {
  if (!obj || typeof obj !== "object") return obj || "";
  return obj[current] || obj.ar || "";
}
