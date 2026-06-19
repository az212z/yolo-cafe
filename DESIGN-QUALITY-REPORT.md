# DESIGN-QUALITY-REPORT — يولو كافيه

## 1) المهارات المُستدعاة وكيف طُبّقت

### `ui-ux-pro-max`
شُغّل `search.py "specialty coffee cafe playful vibrant" --design-system`. المخرجات والقرار:
- **النمط الموصى به:** Vibrant & Block-based (bold, energetic, playful, high color contrast, large type) → اعتُمد روحه.
- **اللون الموصى:** نظام rose+blue نابض. **قرار مدروس:** بدّلناه إلى **فيروزي/تيل على أسود** لأن العلامة نفسها تستخدم نيون فيروزي فعلاً (شعار النبضة + الواجهة). الالتزام بهوية العميل الحقيقية أهم من palette عام، مع الحفاظ على روح "playful vibrant" المطلوبة.
- **التايبوغرافي:** التوصية كانت Fredoka/Nunito (playful). اعتمدنا **Fredoka** للكلمة اللاتينية "YOLO" + **Tajawal** للعربي (display ثقيل + body نظيف) لأن النشاط عربي RTL.
- **Effects المعتمدة:** مساحات كبيرة (48px+)، نوع كبير (clamp حتى 4.6rem)، hover بتحوّل لون 200–300ms، صور كبيرة. التزمنا بقائمة pre-delivery (لا emoji كأيقونات، focus states، contrast، reduced-motion، responsive 375/768/1024/1440).

### `design-taste-frontend`
- **Design Read المعلن:** Landing page لكوفي شبابي سعودي، جمهور شبابي، لغة playful-bold، تيل-على-أسود + كريمي، Tajawal display.
- **الدايلات:** VARIANCE 7 / MOTION 6 / DENSITY 4 (preset الكافيه الشبابي).
- **منع الـ AI tells:** بدون em-dash نهائياً (تحقّق يدوي)، بدون AI-purple، accent واحد مقفول (تيل) على كل الصفحة، نظام زوايا موحّد، بدون fake-screenshots (صور حقيقية فقط)، بدون scroll cues، بدون locale/time strips، بدون version labels، eyebrows مقيّدة (هيرو + قليل).
- **Hero discipline:** عنوان سطرين، subhead < 20 كلمة (3 أسطر)، CTA ظاهر بدون scroll، خط مخطّط مع حجم الصورة.
- **استراتيجية الصور:** استخدمنا الصور الحقيقية المتوفرة، واستبعدنا صورة الأسعار (تتعارض مع قاعدة لا أسعار).
- **Theme/Color/Shape locks:** ثيم فاتح كريمي مع أقسام داكنة ضمن نفس العائلة، accent تيل ثابت، زوايا radius موحّدة.

### `emil-design-eng`
- **Easing مخصص:** `--ease-out: cubic-bezier(0.23,1,0.32,1)` و`--ease-io` للحركة على الشاشة (أقوى من ease الافتراضي).
- **رد فعل الضغط:** كل الأزرار والـ FABs فيها `:active{transform:scale(.97/.93)}`.
- **مدد قصيرة:** ميكرو 150–200ms، انتقالات ≤ 340ms (toast/menu/lightbox).
- **لا scale(0):** اللايت بوكس يدخل من `scale(.96)` + opacity، القائمة من `translateY(-8px)` + opacity (لا شيء يظهر من العدم).
- **transitions لا keyframes** للعناصر التفاعلية القابلة للمقاطعة (toast/menu).
- **stagger + scroll-reveal** عبر IntersectionObserver مع fallback أمان 2.5s.
- **reduced-motion:** بلوك يلغي الحركة بالكامل.

## 2) قرارات UI/UX الأساسية
- Header لاصق + قائمة جوال **ملء الشاشة معتمة** (100vw/100dvh، أسود صلب، زر X واضح) - مُتحقَّق منها بصرياً.
- شريط ثقة فيه **تقييم 4.5 على خرائط قوقل** + 950 زائر + تحضير مختص + مفتوح للسهرة.
- منيو ببطاقات (5 أقسام، بدون أسعار، "تُحدّد عند الطلب").
- معرض صور بـ lightbox خفيف (فتح/إغلاق/Escape/خلفية).
- نموذج طلب → تحقق inline → wa.me + localStorage + toast نجاح، موسوم بوضوح كنموذج تجريبي.
- FABs عائمة: واتساب + اتصال + خريطة.

## 3) سبب الألوان/الخطوط
- **الفيروزي (#16b0a4):** مأخوذ مباشرة من نيون شعار يولو الحقيقي → هوية صادقة ومميزة عن إخوة الدفعة.
- **الأسود الكريمي:** يعكس واجهة المحل الداكنة + الورق الدافئ للأجواء الشبابية.
- **Tajawal + Fredoka:** عربي display واضح + لمسة لعب لاتينية للاسم.

## 4) Accessibility
- `<html lang="ar" dir="rtl">`، سيمانتيك (header/nav/main/section/footer)، تدرّج h1→h3 بلا قفز.
- skip-link، `:focus-visible` بحدّ 3px تيل، aria-label على كل أيقونة وزر، aria-modal على القائمة واللايت بوكس، aria-live على الـ toast.
- تباين: نص داكن على كريمي وأبيض على أسود (≥ 4.5:1)؛ زر primary نص داكن جداً (#06302d) على تيل.
- أهداف لمس ≥ 48px، أنواع input دلالية (tel/inputmode)، أخطاء أسفل الحقل + focus لأول حقل خاطئ.

## 5) Impeccable / Taste (اختبار القبول §9)
- فاخر؟ نعم - مساحات، صور كبيرة، ظلال مضبوطة. سعودي مناسب؟ نعم - لهجة محايدة طبيعية. يقنع خلال 3 ثوانٍ؟ نعم - هيرو واضح + CTA. لا يشبه قالباً مجانياً؟ نعم - هوية تيل/نبضة فريدة. متناسق؟ نعم - accent/زوايا/حركة مقفولة.

## 6) النصوص (محايدة جندريًا)
كل الأفعال محايدة: **اطلب / شوف / تواصل / اتصل** - لا يوجد احجزي/اطلبي/لكِ. لا أسعار مخترعة. التقييم الوحيد من قوقل (4.5/958).

## 7) الأداء
- صور بأبعاد width/height صريحة (لا CLS)، `loading="lazy"` لغير الهيرو، `decoding="async"`، الهيرو `fetchpriority="high"`.
- vanilla بالكامل، خطوط preconnect + swap.

## 8) نتيجة الاختبار الآلي
Playwright 20/20 (mobile + desktop). أصلحنا أثناء الاختبار خطأ حقيقياً: عناصر `[hidden]` (lightbox/toast) كانت تتجاوز `display` عبر `display:flex` فتعترض النقر؛ أُضيف `[hidden]{display:none!important}`.
