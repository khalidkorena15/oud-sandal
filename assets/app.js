/* Oud Sandal - storefront (no build step). Data comes from /api/* (Cloudflare D1)
   and falls back to /data/*.json when the API isn't available. */
(() => {
'use strict';

/* ---------- storage helpers (never crash if storage is blocked) ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

/* ---------- i18n ---------- */
const T = {
  ar: {
    tagline: 'عود صندل.. جمال الحنة في لمسة إبداع',
    nav_home: 'الرئيسية', nav_about: 'من نحن', nav_stickers: 'استيكرات الحنة', nav_henna: 'أنواع الحنة',
    nav_glossy: 'قلوسي الحنة', nav_catalog: 'الكتالوج', nav_wholesale: 'الجملة والتوزيع', nav_agents: 'المناديب', nav_contact: 'تواصل معنا',
    cart: 'السلة', lang: 'English',
    hero_eyebrow: 'استيكرات حنة سودانية',
    hero_title: 'اكتشفي عالم الحنة مع <span class="gold">عود صندل</span>',
    hero_text: 'استيكرات حنة سودانية بأكثر من 200 تصميم، ومنتجات حنة تجمع بين الأصالة والإبداع.',
    cta_shop: 'تسوقي الآن', cta_catalog: 'تصفحي الكتالوج', cta_dist: 'انضمي إلى شبكة الموزعين', cta_wa: 'تواصلي معنا عبر واتساب',
    st_designs: 'تصميم متنوع', st_size: 'مقاس الورقة', st_agents: 'مندوبات حول العالم',
    cats_title: 'تسوقي حسب القسم', cats_sub: 'تشكيلة تناسب كل الأعمار والمناسبات',
    c_stickers: 'استيكرات الحنة', c_stickers_d: 'أكثر من 200 تصميم',
    c_henna: 'أنواع الحنة', c_henna_d: 'سودانية، يمنية، بيقن',
    c_hair: 'حنة الشعر', c_hair_d: 'طبيعية ومغذية',
    c_glossy: 'قلوسي الحنة', c_glossy_d: 'أسود وكادي',
    featured: 'منتجات مميزة', featured_sub: 'الأكثر طلبًا من تشكيلة عود صندل',
    view_all: 'عرض الكل',
    glossy_title: 'قلوسي الحنة', glossy_text: 'من المنتجات المميزة في مجموعة عود صندل. يمنح نقش الحنة لمعة فاخرة ولونًا أعمق، ومتوفر بدرجتين.',
    black: 'الأسود', kadi: 'الكادي', glossy_cta: 'اطلبي القلوسي',
    why_title: 'لماذا عود صندل؟',
    why: ['تنوع المنتجات والتصميمات','تشكيلة لكل الفئات والأعمار','أكثر من 200 تصميم','أنواع متعددة من الحنة','منتجات مميزة مثل القلوسي','البيع للأفراد والتجار','فرص التعاون التجاري والتوزيع','شبكة مندوبات حول العالم'],
    dist_title: 'هل ترغب في أن تصبح موزعًا لمنتجات عود صندل؟', dist_text: 'تواصل معنا لمعرفة شروط التعاون وأسعار الجملة وفرص التوزيع في بلدك.',
    sub: {
      bride:'حنة العروس', jadaat:'جداعات', soft:'حنة ناعمة', frames:'براويز', kids:'حنة أطفال', ramadan:'حنة رمضان', groom:'حنة العريس', feet:'استيكرات الأرجل', nails:'تصميمات الأظافر',
      sudanese:'الحنة السودانية', yemeni:'الحنة اليمنية', bigen:'حنة البيقن', hair:'حنة الشعر', black:'أسود', kadi:'كادي'
    },
    cat: { stickers:'استيكرات الحنة', henna:'أنواع الحنة', hair:'حنة الشعر', glossy:'قلوسي الحنة' },
    all: 'الكل', add: 'أضيفي للسلة', added: 'تمت الإضافة للسلة', price_ask: 'السعر عند الطلب', details: 'التفاصيل',
    qty: 'الكمية', order_wa: 'اطلبي عبر واتساب', ask_wa: 'استفسري عبر واتساب',
    pd_feats: ['ورقة 30×30 سم','لاصق قوي وثبات عالي','دقة في القص والتفاصيل','تصميمات تناسب الكبار والأطفال'],
    no_products: 'لا توجد منتجات في هذا القسم حاليًا.',
    cart_title: 'سلة المشتريات', cart_empty: 'السلة فارغة', remove: 'حذف', total: 'الإجمالي', checkout: 'إتمام الطلب', continue: 'متابعة التسوق',
    co_title: 'إتمام الطلب', co_sub: 'املئي بياناتك وأرسلي الطلب عبر واتساب أو البريد الإلكتروني',
    f_name: 'الاسم الكامل', f_phone: 'رقم الهاتف (مع رمز الدولة)', f_country: 'الدولة', f_city: 'المدينة', f_address: 'العنوان بالتفصيل', f_notes: 'ملاحظات',
    send_wa: 'إرسال الطلب عبر واتساب', send_email: 'إرسال الطلب بالبريد', summary: 'ملخص الطلب',
    req: 'من فضلك املئي الاسم ورقم الهاتف.', sent_ok: 'تم إرسال طلبك بنجاح! سنتواصل معك قريبًا.', sent_err: 'تعذر الإرسال بالبريد، جرّبي واتساب.',
    sending: 'جارٍ الإرسال…',
    about_title: 'نبذة عن عود صندل',
    about_p1: 'عود صندل علامة تجارية متخصصة في تصميم وتصنيع وتوريد استيكرات الحنة السودانية، وتوفير مجموعة متنوعة من منتجات الحنة التي تجمع بين أصالة النقوش التقليدية وروح الإبداع والتجديد.',
    about_p2: 'ننطلق من مدينة السادس من أكتوبر، مصر، لنقدم منتجاتنا للعملاء والأفراد وتجار الجملة والموزعين في الأسواق المحلية والدولية.',
    about_p3: 'نحرص على تقديم تصميمات متنوعة تناسب النساء والأطفال والرجال، مع الاهتمام بجودة التفاصيل وتطوير أفكار جديدة تلبي احتياجات الأسواق.',
    vision: 'رؤيتنا', vision_t: 'أن تكون عود صندل الوجهة المفضلة لكل من يبحث عن جمال الحنة وتنوع تصميماتها، بتجربة مميزة تجمع بين أصالة الحنة السودانية وروح الإبداع، وخيارات تناسب النساء والعرائس والأطفال والرجال في مختلف المناسبات.',
    mission: 'رسالتنا', mission_t: 'تقديم منتجات متنوعة ومبتكرة مستوحاة من فن الحنة، تجمع بين الهوية السودانية والتصميم العصري، مع الاهتمام بالجودة وتلبية احتياجات مختلف الفئات والأسواق.',
    goal: 'هدفنا', goal_t: 'أن نجعل جمال الحنة متاحًا للجميع، بتصميمات تمنح كل شخص فرصة للتعبير عن ذوقه وهويته ولمسته الخاصة. لكل مناسبة حكاية، ولكل جمال لمسة إبداع.',
    serve_title: 'من نخدم؟', serve_ind: 'الأفراد', serve_biz: 'قطاع الأعمال',
    serve_ind_l: ['النساء المهتمات بالحنة','الفتيات والأطفال','العرائس','الرجال وتصميمات حنة العريس'],
    serve_biz_l: ['تجار الجملة','محلات مستحضرات التجميل','صالونات التجميل','أصحاب المشاريع الصغيرة','الموزعون والوكلاء','المندوبات والمسوقون'],
    henna_title: 'أنواع الحنة', henna_sub: 'حنة سودانية ويمنية وبيقن، وحنة الشعر',
    stickers_title: 'استيكرات الحنة', stickers_sub: 'أكثر من 200 تصميم • ورقة 30×30 سم • لاصق قوي',
    glossy_page_sub: 'لمعة فاخرة لنقش الحنة بدرجتي الأسود والكادي',
    how_use: 'طريقة الاستخدام', how_steps: ['نظّفي البشرة وجففيها جيدًا.','ثبّتي الاستيكر واضغطي على الحواف.','ضعي الحنة أو القلوسي داخل النقش.','انزعي الاستيكر بهدوء بعد دقائق، واتركي الحنة حتى تجف.'],
    catalog_title: 'كتالوج المنتجات', catalog_sub: 'كل منتجات عود صندل في مكان واحد', print: 'طباعة / حفظ PDF',
    ws_title: 'البيع بالجملة والتوزيع', ws_sub: 'نرحب بتجار الجملة والموزعين وأصحاب المشاريع الراغبين في التعاون معنا.',
    ws_points: ['أسعار جملة مميزة','أكثر من 200 تصميم وتجديد مستمر','دعم تسويقي للموزعين','شحن داخل مصر وخارجها'],
    f_company: 'اسم النشاط / المحل', f_type: 'نوع التعاون', f_qty: 'الكمية المتوقعة', f_msg: 'رسالتك',
    types: ['تاجر جملة','محل مستحضرات تجميل','صالون تجميل','موزع / وكيل','مندوبة / مسوقة','أخرى'],
    ws_send: 'إرسال الطلب',
    agents_title: 'المناديب وطرق التواصل', agents_sub: 'شبكة تضم حاليًا 7 مندوبات حول العالم. تواصلي مع أقرب مندوبة لك.',
    agent_wa: 'تواصلي عبر واتساب', agents_join: 'تريدين أن تصبحي مندوبة؟',
    contact_title: 'تواصل معنا', contact_sub: 'قنوات مباشرة للاستفسار عن المنتجات والطلبات والتوزيع',
    wa_group: 'قروب واتساب', fb_group: 'قروب فيسبوك', location: '6 أكتوبر، مصر',
    foot_about: 'علامة متخصصة في استيكرات الحنة السودانية ومنتجات الحنة، من مدينة السادس من أكتوبر إلى العالم.',
    foot_links: 'روابط', foot_follow: 'تابعونا', rights: 'جميع الحقوق محفوظة',
    nf: 'الصفحة غير موجودة', back_home: 'العودة للرئيسية',
    wa_hello: 'مرحبًا عود صندل 🌿', wa_order: 'طلب جديد من الموقع', wa_ws: 'طلب جملة / توزيع من الموقع', wa_q: 'استفسار عن المنتج'
  },
  en: {
    tagline: 'Oud Sandal. A Touch of Creativity in Every Design',
    nav_home: 'Home', nav_about: 'About', nav_stickers: 'Henna Stickers', nav_henna: 'Henna Types',
    nav_glossy: 'Henna Glossy', nav_catalog: 'Catalog', nav_wholesale: 'Wholesale', nav_agents: 'Agents', nav_contact: 'Contact',
    cart: 'Cart', lang: 'العربية',
    hero_eyebrow: 'SUDANESE HENNA STICKERS',
    hero_title: 'Discover the world of henna with <span class="gold">Oud Sandal</span>',
    hero_text: 'Sudanese henna stickers in 200+ designs, plus henna products that blend heritage and creativity.',
    cta_shop: 'Shop now', cta_catalog: 'Browse catalog', cta_dist: 'Become a distributor', cta_wa: 'Chat on WhatsApp',
    st_designs: 'designs', st_size: 'sheet size', st_agents: 'agents worldwide',
    cats_title: 'Shop by category', cats_sub: 'A collection for every age and occasion',
    c_stickers: 'Henna Stickers', c_stickers_d: '200+ designs',
    c_henna: 'Henna Types', c_henna_d: 'Sudanese, Yemeni, Bigen',
    c_hair: 'Hair Henna', c_hair_d: 'Natural & nourishing',
    c_glossy: 'Henna Glossy', c_glossy_d: 'Black & Kadi',
    featured: 'Featured products', featured_sub: 'Customer favourites from the Oud Sandal collection',
    view_all: 'View all',
    glossy_title: 'Henna Glossy', glossy_text: 'A signature Oud Sandal product that gives henna a luxurious shine and deeper color, available in two shades.',
    black: 'Black', kadi: 'Kadi', glossy_cta: 'Order Glossy',
    why_title: 'Why Oud Sandal?',
    why: ['Wide range of products & designs','For every age and audience','200+ designs','Multiple henna types','Signature products like Henna Glossy','Retail and wholesale','Trade & distribution partnerships','A global network of agents'],
    dist_title: 'Want to become an Oud Sandal distributor?', dist_text: 'Contact us for partnership terms, wholesale prices and distribution opportunities in your country.',
    sub: {
      bride:'Bridal', jadaat:'Jadaat', soft:'Soft henna', frames:'Frames', kids:'Kids', ramadan:'Ramadan', groom:'Groom', feet:'Feet', nails:'Nails',
      sudanese:'Sudanese Henna', yemeni:'Yemeni Henna', bigen:'Bigen Henna', hair:'Hair Henna', black:'Black', kadi:'Kadi'
    },
    cat: { stickers:'Henna Stickers', henna:'Henna Types', hair:'Hair Henna', glossy:'Henna Glossy' },
    all: 'All', add: 'Add to cart', added: 'Added to cart', price_ask: 'Price on request', details: 'Details',
    qty: 'Quantity', order_wa: 'Order on WhatsApp', ask_wa: 'Ask on WhatsApp',
    pd_feats: ['30×30 cm sheet','Strong adhesive','Precise cut & fine detail','Designs for adults and kids'],
    no_products: 'No products in this section yet.',
    cart_title: 'Your cart', cart_empty: 'Your cart is empty', remove: 'Remove', total: 'Total', checkout: 'Checkout', continue: 'Continue shopping',
    co_title: 'Checkout', co_sub: 'Fill in your details and send your order via WhatsApp or email',
    f_name: 'Full name', f_phone: 'Phone (with country code)', f_country: 'Country', f_city: 'City', f_address: 'Full address', f_notes: 'Notes',
    send_wa: 'Send order via WhatsApp', send_email: 'Send order by email', summary: 'Order summary',
    req: 'Please enter your name and phone number.', sent_ok: 'Your order was sent! We will contact you soon.', sent_err: 'Email could not be sent. Please use WhatsApp.',
    sending: 'Sending…',
    about_title: 'About Oud Sandal',
    about_p1: 'Oud Sandal is a brand specialised in designing, manufacturing and supplying Sudanese henna stickers, along with a range of henna products that blend traditional patterns with creativity and innovation.',
    about_p2: 'Based in 6th of October City, Egypt, we serve individuals, wholesalers and distributors in local and international markets.',
    about_p3: 'We create designs for women, children and men, with attention to detail and constant new ideas for every market.',
    vision: 'Our Vision', vision_t: 'To become the preferred destination for henna lovers, offering a unique collection of henna stickers and henna products inspired by Sudanese heritage and modern creativity, with designs for women, brides, children and men.',
    mission: 'Our Mission', mission_t: 'To offer diverse, innovative products inspired by the art of henna, combining Sudanese identity with modern design, quality and the needs of every market.',
    goal: 'Our Goal', goal_t: 'To make the beauty of henna accessible to everyone, celebrating individuality, creativity and beauty on every occasion.',
    serve_title: 'Who we serve', serve_ind: 'Individuals', serve_biz: 'Businesses',
    serve_ind_l: ['Women who love henna','Girls and children','Brides','Men & groom designs'],
    serve_biz_l: ['Wholesalers','Cosmetics shops','Beauty salons','Small businesses','Distributors & agents','Sales reps & marketers'],
    henna_title: 'Henna Types', henna_sub: 'Sudanese, Yemeni and Bigen henna, plus hair henna',
    stickers_title: 'Henna Stickers', stickers_sub: '200+ designs • 30×30 cm sheets • strong adhesive',
    glossy_page_sub: 'A luxurious shine for henna, in Black and Kadi',
    how_use: 'How to use', how_steps: ['Clean and dry the skin well.','Apply the sticker and press the edges.','Fill the design with henna or glossy.','Peel the sticker gently after a few minutes and let the henna dry.'],
    catalog_title: 'Product Catalog', catalog_sub: 'Every Oud Sandal product in one place', print: 'Print / Save PDF',
    ws_title: 'Wholesale & Distribution', ws_sub: 'We welcome wholesalers, distributors and business owners who want to work with us.',
    ws_points: ['Special wholesale prices','200+ designs, always new','Marketing support for partners','Shipping in Egypt and abroad'],
    f_company: 'Business / shop name', f_type: 'Partnership type', f_qty: 'Expected quantity', f_msg: 'Your message',
    types: ['Wholesaler','Cosmetics shop','Beauty salon','Distributor / agent','Sales rep / marketer','Other'],
    ws_send: 'Send request',
    agents_title: 'Our Agents', agents_sub: 'A network of 7 agents around the world. Contact the one nearest to you.',
    agent_wa: 'Contact on WhatsApp', agents_join: 'Want to become an agent?',
    contact_title: 'Contact us', contact_sub: 'Direct channels for product, order and distribution enquiries',
    wa_group: 'WhatsApp group', fb_group: 'Facebook group', location: '6th of October, Egypt',
    foot_about: 'A brand specialised in Sudanese henna stickers and henna products, from 6th of October City to the world.',
    foot_links: 'Links', foot_follow: 'Follow us', rights: 'All rights reserved',
    nf: 'Page not found', back_home: 'Back to home',
    wa_hello: 'Hello Oud Sandal 🌿', wa_order: 'New order from the website', wa_ws: 'Wholesale / distribution request from the website', wa_q: 'Product enquiry'
  }
};

let lang = store.get('os_lang', 'ar');
const t = (k) => (T[lang][k] ?? T.ar[k] ?? k);

/* ---------- state ---------- */
let S = { settings: {}, products: [], agents: [] };
let cart = store.get('os_cart', []);
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

async function load(path, fallback) {
  try {
    const r = await fetch(path, { headers: { accept: 'application/json' } });
    if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) throw 0;
    return await r.json();
  } catch {
    const r = await fetch(fallback); return r.json();
  }
}

/* ---------- icons ---------- */
const I = {
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 7h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9L5 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
  globe: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.3 2 1.6 3.5 3.4 3.8v3a7 7 0 0 1-3.4-1v6.4A5.8 5.8 0 1 1 10.8 9v3.1a2.8 2.8 0 1 0 2.8 2.8V3h3Z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.5c0-.7.5-1 1-1h2V2h-3a4 4 0 0 0-4 4v2H8v3.5h2V22h4V11.5h2.7L17 8h-3Z"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="8" r="3.2"/><path d="M2.5 19c0-3.4 2.9-5.6 6.5-5.6s6.5 2.2 6.5 5.6v.5h-13Z"/><circle cx="17" cy="9" r="2.6"/><path d="M16.4 13.5c3 .1 5.1 2 5.1 4.9v1.1h-4.6c0-2.3-.2-4.4-.5-6Z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  flower: '<svg viewBox="0 0 64 64" width="34" height="34" fill="currentColor">' + [0,45,90,135,180,225,270,315].map(a => `<ellipse cx="32" cy="16" rx="6" ry="12" transform="rotate(${a} 32 32)" opacity=".85"/>`).join('') + '<circle cx="32" cy="32" r="7" fill="#fffdf9"/><circle cx="32" cy="32" r="3.5"/></svg>'
};

/* henna-style placeholder image until real photos are uploaded */
function ph(p) {
  const hue = { stickers: '#efe1c8', henna: '#e7d3b4', hair: '#e3d6c1', glossy: '#2a211a' }[p.category] || '#efe1c8';
  const ink = p.category === 'glossy' ? '#d9b36a' : '#1c1712';
  const petals = [0,30,60,90,120,150,180,210,240,270,300,330].map(a => `<ellipse cx="200" cy="120" rx="16" ry="44" transform="rotate(${a} 200 200)" fill="${ink}" opacity=".9"/>`).join('');
  const dots = Array.from({ length: 18 }, (_, i) => { const a = i / 18 * Math.PI * 2; return `<circle cx="${200 + Math.cos(a) * 128}" cy="${200 + Math.sin(a) * 128}" r="5" fill="${ink}"/>`; }).join('');
  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(name(p))}"><rect width="400" height="400" fill="${hue}"/><circle cx="200" cy="200" r="150" fill="none" stroke="#b8893b" stroke-width="2"/>${dots}${petals}<circle cx="200" cy="200" r="30" fill="${hue}"/><circle cx="200" cy="200" r="14" fill="${ink}"/></svg>`;
}
const img = (p) => p.image ? `<img src="${esc(p.image)}" alt="${esc(name(p))}" loading="lazy">` : ph(p);
const name = (p) => lang === 'en' ? (p.name_en || p.name_ar) : (p.name_ar || p.name_en);
const desc = (p) => lang === 'en' ? (p.desc_en || p.desc_ar) : (p.desc_ar || p.desc_en);
const cur = () => S.settings.currency || 'EGP';
const money = (n) => `${Number(n).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')} ${lang === 'ar' ? ({ EGP: 'ج.م', SDG: 'ج.س', SAR: 'ر.س', AED: 'د.إ', USD: '$' }[cur()] || cur()) : cur()}`;
const priceHtml = (p) => p.price ? `<span class="price">${money(p.price)}</span>` : `<span class="price ask">${t('price_ask')}</span>`;
const waLink = (msg, num) => `https://wa.me/${String(num || S.settings.whatsapp || '').replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;

/* ---------- layout ---------- */
const NAV = [['#/', 'nav_home'], ['#/about', 'nav_about'], ['#/stickers', 'nav_stickers'], ['#/henna', 'nav_henna'], ['#/glossy', 'nav_glossy'], ['#/catalog', 'nav_catalog'], ['#/wholesale', 'nav_wholesale'], ['#/agents', 'nav_agents'], ['#/contact', 'nav_contact']];

function shell() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $('#header').innerHTML = `<div class="wrap">
    <a class="brand" href="#/"><img src="assets/logo-sm.jpg" alt="Oud Sandal"><span><b>Oud Sandal</b><small>HENNA STICKERS</small></span></a>
    <nav class="nav" id="nav">${NAV.map(([h, k]) => `<a href="${h}" data-h="${h}">${t(k)}</a>`).join('')}</nav>
    <div class="icons">
      <button class="ibtn" id="langBtn" aria-label="language">${I.globe}<span class="lang-txt">${t('lang')}</span></button>
      <button class="ibtn" id="cartBtn" aria-label="${t('cart')}">${I.cart}<span class="badge" id="cartCount" hidden>0</span></button>
      <button class="ibtn burger" id="burger" aria-label="menu">${I.menu}</button>
    </div></div>`;
  $('#footer').innerHTML = `<div class="wrap"><div class="cols">
    <div><a class="brand" href="#/"><img src="assets/logo-sm.jpg" alt=""><span><b style="color:#fff">Oud Sandal</b><small>HENNA STICKERS</small></span></a>
      <p style="margin-top:14px">${t('foot_about')}</p><p class="gold" style="margin-top:8px">${t('tagline')}</p></div>
    <div><h4>${t('foot_links')}</h4>${NAV.slice(1).map(([h, k]) => `<a href="${h}">${t(k)}</a>`).join('')}</div>
    <div><h4>${t('foot_follow')}</h4><div class="ficons">${[{ k: 'wa', href: waLink(t('wa_hello')), label: 'WhatsApp' }, ...socialLinks()].map(s => `<a class="fi fi-${s.k}${s.group ? ' grp' : ''}" href="${s.href}" target="_blank" rel="noopener" aria-label="${esc(s.label)}" title="${esc(s.label)}">${({ ig: I.ig, tt: I.tt, fb: I.fb, wa: I.wa, globe: I.globe })[s.k]}${s.group ? `<i class="gb">${I.users}</i>` : ''}</a>`).join('')}</div>
      <p style="margin-top:14px">${I.pin.replace('<svg', '<svg width="15" height="15" style="vertical-align:-2px"')} ${t('location')}</p></div>
  </div><div class="copy">© ${new Date().getFullYear()} Oud Sandal. ${t('rights')}</div></div>`;
  $('#fab').href = waLink(t('wa_hello'));
  $('#langBtn').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; store.set('os_lang', lang); shell(); route(); renderCart(); };
  $('#cartBtn').onclick = () => openCart(true);
  $('#burger').onclick = () => $('#nav').classList.toggle('open');
  updateCount();
}

function socialLinks() {
  const s = S.settings, L = [];
  if (s.instagram) L.push({ k: 'ig', href: s.instagram, label: 'Instagram' });
  if (s.tiktok) L.push({ k: 'tt', href: s.tiktok, label: 'TikTok' });
  if (s.facebook_page) L.push({ k: 'fb', href: s.facebook_page, label: 'Facebook' });
  if (s.facebook_group) L.push({ k: 'fb', href: s.facebook_group, label: t('fb_group'), group: 1 });
  if (s.whatsapp_group) L.push({ k: 'wa', href: s.whatsapp_group, label: t('wa_group'), group: 1 });
  if (s.snapchat) L.push({ k: 'globe', href: s.snapchat, label: 'Snapchat' });
  return L;
}

/* ---------- pieces ---------- */
const card = (p) => `<article class="card">
  <a class="ph" href="#/product/${p.id}">${img(p)}</a>
  <div class="bd"><span class="tag">${esc(T[lang].sub[p.subcategory] || T[lang].cat[p.category] || '')}</span>
    <h3><a href="#/product/${p.id}">${esc(name(p))}</a></h3>
    <div class="row">${priceHtml(p)}<button class="btn btn-line btn-sm" data-add="${p.id}">${t('add')}</button></div>
  </div></article>`;
const grid = (list) => list.length ? `<div class="grid">${list.map(card).join('')}</div>` : `<p class="empty">${t('no_products')}</p>`;
const ORN = '<svg class="orn-svg" viewBox="0 0 240 44" aria-hidden="true"><path pathLength="1" d="M104 22c-12-12-24 10-36 0s-22-12-32 0-20 8-30 0"/><path pathLength="1" d="M136 22c12-12 24 10 36 0s22-12 32 0 20 8 30 0"/><path pathLength="1" d="M78 15q6-11 15-6M162 15q-6-11-15-6M50 29q5 10 13 6M190 29q-5 10-13 6"/><path pathLength="1" d="M120 8c7 7 7 21 0 28c-7-7-7-21 0-28zM106 22c7-7 21-7 28 0c-7 7-21 7-28 0z"/><circle cx="120" cy="22" r="3.2"/><circle cx="4" cy="22" r="2.4"/><circle cx="236" cy="22" r="2.4"/><circle cx="36" cy="10" r="1.8"/><circle cx="204" cy="10" r="1.8"/></svg>';
const head = (title, sub) => `<div class="sec-head"><h2>${title}</h2><div class="orn">${ORN}</div>${sub ? `<p>${sub}</p>` : ''}</div>`;
const active = () => S.products.filter(p => p.active !== 0 && p.active !== false).sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));

function filtered(cats, subParam, base) {
  const list = active().filter(p => cats.includes(p.category));
  const subs = [...new Set(list.map(p => p.subcategory).filter(Boolean))];
  const shown = subParam ? list.filter(p => p.subcategory === subParam) : list;
  const chips = subs.length > 1 ? `<div class="chips"><a class="chip ${subParam ? '' : 'on'}" href="${base}">${t('all')}</a>${subs.map(s => `<a class="chip ${s === subParam ? 'on' : ''}" href="${base}/${s}">${esc(T[lang].sub[s] || s)}</a>`).join('')}</div>` : '';
  return chips + grid(shown);
}

/* ---------- pages ---------- */
const pages = {
  home() {
    const feat = active().filter(p => p.featured).slice(0, 8);
    const catCard = (h, k, d, cls) => `<a class="cat ${cls}" href="${h}"><div class="ic">${I.flower}</div><h3>${t(k)}</h3><p>${t(d)}</p><span class="go" aria-hidden="true">${lang === 'ar' ? '←' : '→'}</span></a>`;
    return `<section class="hero"><div class="wrap">
      <div><span class="eyebrow">${t('hero_eyebrow')}</span><h1>${t('hero_title')}</h1><p>${t('hero_text')}</p>
        <div class="ctas"><a class="btn btn-gold" href="#/stickers">${t('cta_shop')}</a><a class="btn btn-line" href="#/catalog">${t('cta_catalog')}</a></div></div>
      <div class="hero-img" id="hero3d"><img src="assets/logo-full.jpg" alt="Oud Sandal henna stickers" fetchpriority="high"></div></div></section>
    <div class="stats-band"><div class="wrap stats"><div><b>200+</b><span>${t('st_designs')}</span></div><div><b>30×30</b><span>${t('st_size')}</span></div><div><b>7</b><span>${t('st_agents')}</span></div></div></div>
    <section><div class="wrap">${head(t('cats_title'), t('cats_sub'))}<div class="cats bento">
      ${catCard('#/stickers', 'c_stickers', 'c_stickers_d', 'b-main')}${catCard('#/henna', 'c_henna', 'c_henna_d', 'b-henna')}${catCard('#/henna/hair', 'c_hair', 'c_hair_d', 'b-hair')}${catCard('#/glossy', 'c_glossy', 'c_glossy_d', 'b-glossy')}
    </div></div></section>
    <section class="alt"><div class="wrap">${head(t('featured'), t('featured_sub'))}${grid(feat)}
      <div style="text-align:center;margin-top:28px"><a class="btn btn-dark" href="#/catalog">${t('view_all')}</a></div></div></section>
    <section><div class="wrap"><div class="band"><div><h2>${t('glossy_title')}</h2><p>${t('glossy_text')}</p><a class="btn btn-gold" href="#/glossy">${t('glossy_cta')}</a></div>
      <div class="swatches" id="glossy3d"><div class="sw"><i style="background:radial-gradient(circle at 35% 30%,#555,#0d0b09 60%)"></i>${t('black')}</div><div class="sw"><i style="background:radial-gradient(circle at 35% 30%,#b86b3d,#5a2410 65%)"></i>${t('kadi')}</div></div></div></div></section>
    <section class="alt"><div class="wrap">${head(t('why_title'))}<div class="why">${T[lang].why.map(w => `<div>${w}</div>`).join('')}</div></div></section>
    <section><div class="wrap" style="text-align:center">${head(t('dist_title'), t('dist_text'))}<a class="btn btn-gold" href="#/wholesale">${t('cta_dist')}</a></div></section>`;
  },
  about() {
    return `<section><div class="wrap"><div class="split"><div><h1 style="font-size:clamp(30px,4vw,46px);margin-bottom:14px">${t('about_title')}</h1>
      <p>${t('about_p1')}</p><p>${t('about_p2')}</p><p>${t('about_p3')}</p><p class="gold" style="font-size:20px;font-family:var(--f-ar-h)">${t('tagline')}</p></div>
      <img src="assets/logo-full.jpg" alt="Oud Sandal"></div></div></section>
      <section class="alt"><div class="wrap"><div class="boxes">
        <div class="box"><h3>${t('vision')}</h3><p>${t('vision_t')}</p></div><div class="box"><h3>${t('mission')}</h3><p>${t('mission_t')}</p></div><div class="box"><h3>${t('goal')}</h3><p>${t('goal_t')}</p></div>
      </div></div></section>
      <section><div class="wrap">${head(t('serve_title'))}<div class="serve">
        <div class="box"><h3>${t('serve_ind')}</h3><ul>${T[lang].serve_ind_l.map(x => `<li>${x}</li>`).join('')}</ul></div>
        <div class="box"><h3>${t('serve_biz')}</h3><ul>${T[lang].serve_biz_l.map(x => `<li>${x}</li>`).join('')}</ul></div></div></div></section>`;
  },
  stickers(sub) {
    return `<section><div class="wrap">${head(t('stickers_title'), t('stickers_sub'))}${filtered(['stickers'], sub, '#/stickers')}</div></section>
      <section class="alt"><div class="wrap">${head(t('how_use'))}<div class="why">${T[lang].how_steps.map((s, i) => `<div><b class="gold">${i + 1}.</b>&nbsp;${s}</div>`).join('')}</div></div></section>`;
  },
  henna(sub) { return `<section><div class="wrap">${head(t('henna_title'), t('henna_sub'))}${filtered(['henna', 'hair'], sub, '#/henna')}</div></section>`; },
  glossy(sub) {
    return `<section><div class="wrap">${head(t('glossy_title'), t('glossy_page_sub'))}${filtered(['glossy'], sub, '#/glossy')}</div></section>
      <section class="alt"><div class="wrap">${head(t('how_use'))}<div class="why">${T[lang].how_steps.map((s, i) => `<div><b class="gold">${i + 1}.</b>&nbsp;${s}</div>`).join('')}</div></div></section>`;
  },
  catalog(cat) {
    const cats = ['stickers', 'henna', 'hair', 'glossy'];
    const list = active().filter(p => !cat || p.category === cat);
    return `<section><div class="wrap">${head(t('catalog_title'), t('catalog_sub'))}
      <div class="chips"><a class="chip ${cat ? '' : 'on'}" href="#/catalog">${t('all')}</a>${cats.map(c => `<a class="chip ${c === cat ? 'on' : ''}" href="#/catalog/${c}">${T[lang].cat[c]}</a>`).join('')}
      <button class="chip" onclick="print()">${t('print')}</button></div>${grid(list)}</div></section>`;
  },
  product(id) {
    const p = S.products.find(x => String(x.id) === String(id));
    if (!p) return pages.nf();
    setMeta(name(p), desc(p));
    const back = { stickers: '#/stickers', henna: '#/henna', hair: '#/henna', glossy: '#/glossy' }[p.category] || '#/catalog';
    return `<section><div class="wrap"><div class="crumbs"><a href="#/">${t('nav_home')}</a> / <a href="${back}">${T[lang].cat[p.category] || ''}</a> / ${esc(name(p))}</div>
      <div class="pd"><div class="ph">${img(p)}</div><div>
        <span class="tag gold">${esc(T[lang].sub[p.subcategory] || '')}</span><h1>${esc(name(p))}</h1>${priceHtml(p)}
        <p class="desc">${esc(desc(p))}</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
          <div class="qty"><button data-q="-1" aria-label="-">−</button><span id="pq">1</span><button data-q="1" aria-label="+">+</button></div>
          <button class="btn btn-gold" id="pAdd">${t('add')}</button>
          <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink(`${t('wa_hello')}\n${t('wa_q')}: ${name(p)}`)}">${t('ask_wa')}</a></div>
        ${p.category === 'stickers' ? `<ul class="feat">${T[lang].pd_feats.map(f => `<li>${f}</li>`).join('')}</ul>` : ''}
      </div></div></div></section>
      <section class="alt"><div class="wrap">${head(t('featured'))}${grid(active().filter(x => x.category === p.category && x.id !== p.id).slice(0, 4))}</div></section>`;
  },
  checkout() {
    if (!cart.length) return `<section><div class="wrap empty"><p>${t('cart_empty')}</p><a class="btn btn-gold" href="#/stickers" style="margin-top:16px">${t('cta_shop')}</a></div></section>`;
    return `<section><div class="wrap">${head(t('co_title'), t('co_sub'))}<div class="split" style="align-items:start">
      <form class="form" id="coForm" novalidate>
        <div class="two"><label>${t('f_name')}<input name="name" required autocomplete="name"></label><label>${t('f_phone')}<input name="phone" required inputmode="tel" autocomplete="tel"></label></div>
        <div class="two"><label>${t('f_country')}<input name="country" autocomplete="country-name"></label><label>${t('f_city')}<input name="city" autocomplete="address-level2"></label></div>
        <label>${t('f_address')}<textarea name="address" autocomplete="street-address"></textarea></label>
        <label>${t('f_notes')}<textarea name="notes" style="min-height:70px"></textarea></label>
        <div id="coMsg"></div>
        <button type="button" class="btn btn-wa" id="coWa">${I.wa.replace('<svg', '<svg width="18" height="18"')}${t('send_wa')}</button>
        ${S.settings.order_email ? `<button type="button" class="btn btn-dark" id="coEmail">${t('send_email')}</button>` : ''}
      </form>
      <div class="form"><h3>${t('summary')}</h3>${cart.map(c => { const p = byId(c.id); return p ? `<div style="display:flex;justify-content:space-between;gap:10px"><span>${esc(name(p))} × ${c.q}</span><b>${p.price ? money(p.price * c.q) : '-'}</b></div>` : ''; }).join('')}
        <hr style="border:0;border-top:1px solid var(--line)"><div style="display:flex;justify-content:space-between"><b>${t('total')}</b><b>${totalText()}</b></div></div>
    </div></div></section>`;
  },
  wholesale() {
    return `<section><div class="wrap">${head(t('ws_title'), t('ws_sub'))}<div class="split" style="align-items:start">
      <div><div class="why" style="grid-template-columns:1fr">${T[lang].ws_points.map(x => `<div>${x}</div>`).join('')}</div></div>
      <form class="form" id="wsForm" novalidate>
        <div class="two"><label>${t('f_name')}<input name="name" required></label><label>${t('f_phone')}<input name="phone" required inputmode="tel"></label></div>
        <div class="two"><label>${t('f_company')}<input name="company"></label><label>${t('f_country')}<input name="country"></label></div>
        <div class="two"><label>${t('f_type')}<select name="type">${T[lang].types.map(x => `<option>${x}</option>`).join('')}</select></label><label>${t('f_qty')}<input name="qty"></label></div>
        <label>${t('f_msg')}<textarea name="msg"></textarea></label><div id="wsMsg"></div>
        <button type="button" class="btn btn-wa" id="wsWa">${t('send_wa')}</button>
        ${S.settings.order_email ? `<button type="button" class="btn btn-dark" id="wsEmail">${t('send_email')}</button>` : ''}
      </form></div></div></section>`;
  },
  agents() {
    return `<section><div class="wrap">${head(t('agents_title'), t('agents_sub'))}<div class="agents">
      ${S.agents.map(a => `<div class="agent"><b>${esc(a.name)}</b><span>${I.pin.replace('<svg', '<svg width="14" height="14" style="vertical-align:-2px"')} ${esc(lang === 'en' ? (a.country_en || a.country_ar) : (a.country_ar || a.country_en))}</span>
        ${a.whatsapp ? `<a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="${waLink(t('wa_hello'), a.whatsapp)}" style="margin-top:8px;justify-content:center">${t('agent_wa')}</a>` : ''}</div>`).join('')}
      </div><div style="text-align:center;margin-top:30px"><p style="margin-bottom:12px">${t('agents_join')}</p><a class="btn btn-gold" href="#/wholesale">${t('cta_dist')}</a></div></div></section>`;
  },
  contact() {
    const ic = { ig: I.ig, tt: I.tt, fb: I.fb, wa: I.wa, globe: I.globe };
    return `<section><div class="wrap">${head(t('contact_title'), t('contact_sub'))}
      <div style="text-align:center;margin-bottom:26px"><a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink(t('wa_hello'))}">${I.wa.replace('<svg', '<svg width="20" height="20"')} WhatsApp: +${esc(S.settings.whatsapp)}</a></div>
      <div class="socials" style="justify-content:center">${socialLinks().map(s => `<a class="social" target="_blank" rel="noopener" href="${s.href}">${ic[s.k]}${s.label}</a>`).join('')}</div>
      ${S.settings.order_email ? `<p style="text-align:center;margin-top:18px"><a class="gold" href="mailto:${esc(S.settings.order_email)}">${esc(S.settings.order_email)}</a></p>` : ''}
      <p style="text-align:center;margin-top:14px;color:var(--ink2)">${t('location')}</p></div></section>`;
  },
  nf() { return `<section><div class="wrap empty"><h2>${t('nf')}</h2><a class="btn btn-gold" href="#/" style="margin-top:16px">${t('back_home')}</a></div></section>`; }
};

/* ---------- router ---------- */
function setMeta(title, description) {
  document.title = title ? `${title} | Oud Sandal` : `Oud Sandal | ${lang === 'ar' ? 'استيكرات حنة سودانية' : 'Sudanese Henna Stickers'}`;
  const d = document.querySelector('meta[name=description]'); if (d && description) d.content = description;
}
function route() {
  if (!$('#nav')) return; /* data still loading: boot() renders the current hash when ready */
  const [, page = '', arg] = (location.hash || '#/').split('/');
  const fn = page === '' ? pages.home : pages[page];
  setMeta('', t('hero_text'));
  $('#app').innerHTML = fn ? fn(arg) : pages.nf();
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.h === '#/' + page || (page === '' && a.dataset.h === '#/')));
  $('#nav').classList.remove('open');
  if (page === 'product') bindProduct(arg);
  if (page === 'checkout') bindCheckout();
  if (page === 'wholesale') bindWholesale();
  window.scrollTo({ top: 0 });
  reveal();
  mount3D();
  bindTilt();
}

/* ---------- cart ---------- */
const byId = (id) => S.products.find(p => String(p.id) === String(id));
function addToCart(id, q = 1) {
  const it = cart.find(c => String(c.id) === String(id));
  it ? it.q += q : cart.push({ id, q });
  saveCart(); toast(t('added'));
}
function saveCart() { cart = cart.filter(c => c.q > 0 && byId(c.id)); store.set('os_cart', cart); updateCount(); renderCart(); }
function updateCount() { const n = cart.reduce((s, c) => s + c.q, 0), b = $('#cartCount'); if (b) { b.textContent = n; b.hidden = !n; } }
function totalText() {
  const priced = cart.every(c => byId(c.id)?.price);
  const sum = cart.reduce((s, c) => s + (byId(c.id)?.price || 0) * c.q, 0);
  return sum ? money(sum) + (priced ? '' : ' +') : t('price_ask');
}
function renderCart() {
  const d = $('#drawer');
  d.innerHTML = `<header><h3>${t('cart_title')}</h3><button class="ibtn" data-close aria-label="close">${I.x}</button></header>
    <div class="items">${cart.length ? cart.map(c => { const p = byId(c.id); return p ? `<div class="ci"><div class="th">${img(p)}</div>
      <div><b>${esc(name(p))}</b>${priceHtml(p)}<div class="qty" style="margin-top:6px"><button data-cq="${p.id}" data-d="-1">−</button><span>${c.q}</span><button data-cq="${p.id}" data-d="1">+</button></div></div>
      <button class="rm" data-rm="${p.id}">${t('remove')}</button></div>` : ''; }).join('') : `<p class="empty">${t('cart_empty')}</p>`}</div>
    <footer>${cart.length ? `<div style="display:flex;justify-content:space-between"><b>${t('total')}</b><b>${totalText()}</b></div>
      <a class="btn btn-gold" href="#/checkout" data-close style="justify-content:center">${t('checkout')}</a>` : ''}
      <button class="btn btn-line" data-close style="justify-content:center">${t('continue')}</button></footer>`;
}
function openCart(on) { $('#drawer').classList.toggle('on', on); $('#ov').classList.toggle('on', on); }

function orderText(f) {
  const lines = cart.map(c => { const p = byId(c.id); return `• ${name(p)} × ${c.q}${p.price ? ` = ${money(p.price * c.q)}` : ''}`; });
  return `${t('wa_hello')}\n${t('wa_order')}\n\n${lines.join('\n')}\n${t('total')}: ${totalText()}\n\n${t('f_name')}: ${f.name}\n${t('f_phone')}: ${f.phone}\n${t('f_country')}: ${f.country || '-'}\n${t('f_city')}: ${f.city || '-'}\n${t('f_address')}: ${f.address || '-'}${f.notes ? `\n${t('f_notes')}: ${f.notes}` : ''}`;
}
const formData = (form) => Object.fromEntries(new FormData(form).entries());
async function sendEmail(subject, text, f, box) {
  box.innerHTML = `<div class="note">${t('sending')}</div>`;
  try {
    const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(S.settings.order_email)}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: subject, _template: 'table', _captcha: 'false', name: f.name, phone: f.phone, message: text })
    });
    if (!r.ok) throw 0;
    box.innerHTML = `<div class="ok">${t('sent_ok')}</div>`; return true;
  } catch { box.innerHTML = `<div class="err">${t('sent_err')}</div>`; return false; }
}
function bindCheckout() {
  const form = $('#coForm'), box = $('#coMsg');
  if (!form) return;
  const valid = () => { const f = formData(form); if (!f.name?.trim() || !f.phone?.trim()) { box.innerHTML = `<div class="err">${t('req')}</div>`; return null; } return f; };
  $('#coWa').onclick = () => { const f = valid(); if (!f) return; window.open(waLink(orderText(f)), '_blank'); };
  const e = $('#coEmail');
  if (e) e.onclick = async () => { const f = valid(); if (!f) return; e.disabled = true; if (await sendEmail(`${t('wa_order')}: ${f.name}`, orderText(f), f, box)) { cart = []; saveCart(); } e.disabled = false; };
}
function bindWholesale() {
  const form = $('#wsForm'), box = $('#wsMsg');
  const text = (f) => `${t('wa_hello')}\n${t('wa_ws')}\n\n${t('f_name')}: ${f.name}\n${t('f_phone')}: ${f.phone}\n${t('f_company')}: ${f.company || '-'}\n${t('f_country')}: ${f.country || '-'}\n${t('f_type')}: ${f.type}\n${t('f_qty')}: ${f.qty || '-'}\n${t('f_msg')}: ${f.msg || '-'}`;
  const valid = () => { const f = formData(form); if (!f.name?.trim() || !f.phone?.trim()) { box.innerHTML = `<div class="err">${t('req')}</div>`; return null; } return f; };
  $('#wsWa').onclick = () => { const f = valid(); if (f) window.open(waLink(text(f)), '_blank'); };
  const e = $('#wsEmail'); if (e) e.onclick = async () => { const f = valid(); if (f) { e.disabled = true; await sendEmail(`${t('wa_ws')}: ${f.name}`, text(f), f, box); e.disabled = false; } };
}
function bindProduct(id) {
  let q = 1;
  document.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { q = Math.max(1, q + Number(b.dataset.q)); $('#pq').textContent = q; });
  $('#pAdd').onclick = () => addToCart(Number(id) || id, q);
}

/* scroll reveal: marketing sections only, fires once per element */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let io;
function reveal() {
  if (io) io.disconnect();
  const els = [...document.querySelectorAll('#app section:not(.hero) .wrap > *, #app .grid > .card')];
  if (!('IntersectionObserver' in window)) return;
  io = new IntersectionObserver((entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -60px 0px' });
  els.forEach((el, i) => {
    if (el.getBoundingClientRect().top < innerHeight) return; /* already on screen: no reveal */
    el.classList.add('rv');
    if (el.classList.contains('card')) el.style.setProperty('--i', [...el.parentNode.children].indexOf(el) % 4);
    io.observe(el);
  });
}

let tt;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 1800); }

/* global clicks */
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-add]'); if (a) { addToCart(Number(a.dataset.add) || a.dataset.add); return; }
  const cq = e.target.closest('[data-cq]'); if (cq) { const it = cart.find(c => String(c.id) === cq.dataset.cq); if (it) { it.q += Number(cq.dataset.d); saveCart(); } return; }
  const rm = e.target.closest('[data-rm]'); if (rm) { cart = cart.filter(c => String(c.id) !== rm.dataset.rm); saveCart(); return; }
  if (e.target.closest('[data-close]') || e.target.id === 'ov') openCart(false);
});
window.addEventListener('hashchange', route);

/* ---------- 3D scenes (lazy, only with WebGL and without reduced motion) ---------- */
const canGL = (() => { try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch { return false; } })();
let gl3d = null, unmounts = [];
function mount3D() {
  unmounts.forEach(u => { try { u(); } catch {} }); unmounts = [];
  if (!canGL || reduceMotion.matches) return;
  const hero = $('#hero3d'), gloss = $('#glossy3d');
  if (!hero && !gloss) return;
  (gl3d ||= import('./scene3d.js')).then(m => {
    const attach = (el, fn) => {
      if (!el || !el.isConnected) return;
      try { unmounts.push(fn(el)); requestAnimationFrame(() => el.classList.add('is-3d')); } catch (e) { console.warn('3D disabled', e); }
    };
    attach($('#hero3d'), m.mountHero);
    attach($('#glossy3d'), m.mountGlossy);
  }).catch(e => { console.warn('3D not loaded', e); gl3d = null; });
}

/* ---------- product cards: 3D tilt + gold sheen (fine pointers only) ---------- */
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
let tiltBound = false;
function bindTilt() {
  if (tiltBound || !finePointer.matches || reduceMotion.matches) return;
  tiltBound = true;
  let raf = 0, cur = null, ev = null;
  document.addEventListener('pointermove', (e) => {
    const c = e.target.closest && e.target.closest('.card');
    if (cur && cur !== c) resetTilt(cur);
    cur = c; ev = e;
    if (!c || raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0; if (!cur) return;
      const r = cur.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
      cur.classList.add('tilting');
      cur.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 9}deg) rotateY(${(x - 0.5) * 11}deg) translateY(-4px)`;
      cur.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); cur.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    });
  }, { passive: true });
  document.addEventListener('pointerleave', () => cur && resetTilt(cur));
}
function resetTilt(c) { c.classList.remove('tilting'); c.style.transform = ''; }

/* ---------- boot ---------- */
(async () => {
  const [settings, products, agents] = await Promise.all([
    load('/api/settings', 'data/settings.json'), load('/api/products', 'data/products.json'), load('/api/agents', 'data/agents.json')
  ]);
  S = { settings: settings || {}, products: products || [], agents: agents || [] };
  cart = cart.filter(c => byId(c.id));
  shell(); renderCart(); route();
})();
})();
