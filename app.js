(() => {
  "use strict";

  const TOPICS_AR = [
    {
      id: "chat-button-missing",
      category: "التركيب والظهور",
      severity: "ابدأ من هنا",
      title: "زر الشات ما ظاهر",
      short: "الصفحة تفتح لكن زر AI Connect غير موجود.",
      symptoms: [
        "لا يظهر زر الشات في أي مكان بالصفحة.",
        "يظهر الزر في صفحة ويختفي في صفحة أخرى.",
        "توجد رسالة خطأ في Console عند تحميل الصفحة.",
      ],
      steps: [
        { text: "حدّث الصفحة تحديثاً كاملاً وجرّب نافذة خاصة.", hint: "ده يستبعد الكاش وإضافات المتصفح مؤقتاً." },
        { text: "تأكد أن عنصر aiconnect-chat موجود في الصفحة المنشورة، وليس في قالب أو صفحة مختلفة.", hint: "راجع مصدر الصفحة أو إعدادات القالب الذي يظهر للزوار فعلياً." },
        { text: "تأكد أن سكربت aiconnect-elements محمّل مرة واحدة وبمسار صحيح.", hint: "استخدم رابط jsDelivr الرسمي أو ملفاً مستضافاً مع موقعك." },
        { text: "افحص Console وNetwork بحثاً عن 404 أو خطأ JavaScript يوقف بقية السكربتات.", hint: "سجّل نص الخطأ فقط، بدون مفاتيح خاصة أو بيانات مستخدمين." },
        { text: "راجع CSS الذي قد يخفي الزر أو يضعه خلف عنصر آخر.", hint: "انتبه إلى display وvisibility وz-index وoverflow في الحاويات." },
        { text: "جرّب صفحة اختبار بسيطة فيها السكربت والعنصر فقط.", hint: "لو اشتغلت، المشكلة غالباً تعارض قالب أو إضافة أو CSS في الصفحة الأصلية." },
      ],
      expected: "يظهر زر الشات ويفتح نافذة المحادثة عند الضغط عليه.",
      escalate: "إذا لم يظهر الزر في صفحة اختبار بسيطة أيضاً، أو ظهر خطأ ثابت من سكربت AI Connect نفسه بعد استبعاد الكاش والتعارضات.",
    },
    {
      id: "wallet-not-detected",
      category: "AI Wallet",
      severity: "اتصال الزائر",
      title: "المحفظة ما اتعرفت",
      short: "الشات يطلب التثبيت أو الاتصال رغم وجود AI Wallet.",
      symptoms: [
        "الشات يقول إن AI Wallet غير موجودة.",
        "زر الاتصال لا يكمل أو يعود لنفس الحالة.",
        "المشكلة تظهر في متصفح واحد فقط.",
      ],
      steps: [
        { text: "تأكد أن إضافة AI Wallet مثبتة ومفعّلة في نفس المتصفح والملف الشخصي.", hint: "الإضافة في Chrome لا تعني أنها موجودة في Edge أو Firefox." },
        { text: "افتح الإضافة وتأكد أن حساب ذكاء اصطناعي واحداً على الأقل متصل.", hint: "لا ترسل كلمة سر الحساب أو مفتاحه الخاص لأي شخص." },
        { text: "حدّث الصفحة بعد تثبيت الإضافة أو تسجيل الدخول فيها.", hint: "بعض الصفحات المفتوحة قبل التثبيت لا تلتقط الإضافة إلا بعد التحديث." },
        { text: "جرّب إيقاف مانع الإعلانات أو إضافات الخصوصية مؤقتاً على صفحة الاختبار.", hint: "لو اشتغل، أضف استثناءً ضيقاً للموقع بدل إيقاف الحماية بالكامل." },
        { text: "جرّب متصفحاً مدعوماً آخر أو جهازاً آخر للمقارنة.", hint: "النتيجة تساعد على فصل مشكلة الجهاز عن مشكلة الموقع." },
        { text: "على الهاتف، تأكد من استخدام تطبيق TensorPass أو مسار الدخول المدعوم بدل توقع إضافة سطح مكتب.", hint: "تجربة الهاتف تختلف حسب النظام والمتصفح." },
      ],
      expected: "يتعرف الشات على المحفظة ويطلب موافقة الزائر أو يبدأ المحادثة بحسابه.",
      escalate: "إذا كانت المحفظة محدثة والحساب متصلاً، لكن التعرف يفشل في أكثر من متصفح مدعوم وعلى صفحة اختبار بسيطة.",
    },
    {
      id: "site-key-domain",
      category: "Site Key والدومين",
      severity: "إعداد الموقع",
      title: "Site Key غلط أو Waiting for domain",
      short: "المفتاح لا يعمل أو TensorPass لم يتحقق من الدومين.",
      symptoms: [
        "تظهر حالة Waiting for the domain.",
        "الإجابات المجانية أو تسجيل الدخول بـTensorPass لا يعمل.",
        "المفتاح يعمل محلياً ولا يعمل على الدومين المنشور.",
      ],
      steps: [
        { text: "قارن Site Key في الصفحة مع المفتاح الموجود في صفحة Your sites.", hint: "المفتاح العام يبدأ بـ tpk_، وراجع أي مسافة زائدة عند النسخ." },
        { text: "تأكد أن المفتاح أُنشئ لنفس الدومين المنشور، بما في ذلك www إذا كان مستخدماً.", hint: "اختلاف الدومين الفرعي قد يغيّر نتيجة التحقق." },
        { text: "انشر سطر التحقق tensorpass-key=tpk_... في ملف .well-known/tensorpass-site.txt أو TXT record باسم _tensorpass.", hint: "استبدل النقاط بمفتاحك العام، ولا تضع أي سر آخر في الملف أو DNS." },
        { text: "افتح رابط ملف التحقق مباشرة وتأكد أنه يعرض السطر الصحيح بدون تسجيل دخول.", hint: "إذا استخدمت DNS، تحقق أن السجل منشور على الدومين الصحيح." },
        { text: "انتظر دورة تحقق TensorPass ثم حدّث صفحة Your sites.", hint: "التوثيق يقول إن الفحص يحدث كل 10 دقائق كحد أقصى لكل مفتاح." },
        { text: "بعد النشر، امسح كاش الموقع وCDN ثم جرّب نافذة خاصة.", hint: "قد تستمر نسخة قديمة من الصفحة في استخدام مفتاح سابق." },
      ],
      expected: "تختفي حالة الانتظار ويعمل الشات مع خيارات الدخول والإجابات المرتبطة بالمفتاح.",
      escalate: "إذا كان ملف التحقق أو سجل DNS صحيحاً ومتاحاً علناً، وبقيت الحالة بعد أكثر من دورة تحقق مع مفتاح مطابق للدومين.",
    },
    {
      id: "csp-blocking",
      category: "أمان المتصفح",
      severity: "CSP وHeaders",
      title: "CSP يحجب السكربت أو الاتصال",
      short: "سياسة أمان المحتوى تمنع تحميل AI Connect أو تشغيله.",
      symptoms: [
        "Console يعرض Refused to load أو Refused to connect بسبب Content Security Policy.",
        "الزر يظهر أحياناً لكن الشات لا يفتح أو لا يرسل.",
        "المشكلة بدأت بعد إضافة هيدرز أمان أو Cloudflare rule.",
      ],
      steps: [
        { text: "انسخ رسالة CSP من Console وحدد التوجيه المذكور مثل script-src أو connect-src أو frame-src.", hint: "لا تخفف السياسة كلها قبل معرفة المصدر المحجوب بالضبط." },
        { text: "تأكد أن مصدر سكربت AI Connect مسموح في script-src إذا كنت تحمّله من jsDelivr.", hint: "استخدم أضيق مصدر ممكن بدل السماح العام." },
        { text: "راجع connect-src وframe-src وimg-src حسب العناوين التي تذكرها رسالة الخطأ فعلياً.", hint: "المصادر المطلوبة قد تختلف حسب طريقة الدمج وخيارات الدخول." },
        { text: "افحص ما إذا كانت هناك سياستان: واحدة من التطبيق وأخرى من Cloudflare أو الخادم.", hint: "المتصفح يطبق السياسات معاً، وإصلاح واحدة قد لا يكفي." },
        { text: "اختبر التعديل على بيئة تجريبية أو صفحة محدودة قبل تعميمه.", hint: "راقب Console وتأكد أنك لم تفتح مصادر غير لازمة." },
        { text: "أعد فحص هيدرز الأمان بعد التعديل وتأكد أن الحماية الأساسية ما زالت موجودة.", hint: "الهدف تشغيل الشات مع الحفاظ على أقل صلاحيات ممكنة." },
      ],
      expected: "يُحمّل السكربت ويفتح الشات ويرسل بدون أخطاء CSP جديدة.",
      escalate: "إذا بقي الحجب بعد السماح بالمصادر المذكورة في الخطأ، أو احتاج الدمج مصدراً غير موثق؛ أرسل نص خطأ CSP بدون بيانات حساسة.",
    },
    {
      id: "visitor-no-account",
      category: "تجربة الزائر",
      severity: "الدخول والإجابات",
      title: "الزائر بدون حساب أو انتهت الإجابات المجانية",
      short: "الزائر لا يعرف كيف يكمل بعد الحد المجاني.",
      symptoms: [
        "تظهر رسالة تطلب تسجيل الدخول بعد عدة إجابات.",
        "الزائر لا يملك AI Wallet ولا حساب ذكاء اصطناعي.",
        "خيار Sign in with TensorPass غير ظاهر.",
      ],
      steps: [
        { text: "تأكد أولاً أن Site Key صحيح ومتحقق من الدومين.", hint: "الإجابات المجانية وخيارات TensorPass مرتبطة بالمفتاح." },
        { text: "اشرح للزائر أن الإجابات تعمل بحسابه أو عبر خيارات الدخول المتاحة، وليس بمفتاح خاص من الموقع.", hint: "وضوح التكلفة والخصوصية يقلل تذاكر الدعم." },
        { text: "جرّب مسار الزائر من نافذة خاصة بدون محفظة.", hint: "سجّل عدد الإجابات والرسالة التي تظهر عند الحد." },
        { text: "تحقق من خيارات TensorPass وOpenRouter الظاهرة في نافذة الاتصال.", hint: "لا تطلب من الزائر إرسال كلمة سره أو مفتاحه الخاص إليك." },
        { text: "أضف رابط مساعدة قصيراً قرب الشات يشرح AI Wallet وخيارات الدخول.", hint: "رابط واحد واضح أفضل من شرح طويل داخل الصفحة." },
        { text: "إذا كان الموقع منطقة إدارية، راجع إعداد free-answers قبل تغييره.", hint: "إيقاف الإجابات المجانية قد يكون مقصوداً في لوحات الإدارة." },
      ],
      expected: "يفهم الزائر الخيارات المتاحة ويكمل عبر المحفظة أو تسجيل الدخول المدعوم.",
      escalate: "إذا اختفت خيارات الدخول رغم صحة المفتاح والدومين، أو ظهرت رسالة حد مجاني قبل أي إجابة في اختبار نظيف.",
    },
    {
      id: "slow-or-stuck",
      category: "الأداء والاستجابة",
      severity: "تجربة المحادثة",
      title: "الردود بطيئة أو تقف",
      short: "الشات يفتح لكن الإجابة تتأخر أو تتوقف في المنتصف.",
      symptoms: [
        "مؤشر الانتظار يستمر طويلاً بدون نص.",
        "الإجابة تبدأ ثم تتوقف فجأة.",
        "البطء يحدث مع حساب أو متصفح معين فقط.",
      ],
      steps: [
        { text: "جرّب سؤالاً قصيراً بسيطاً وسجّل زمن أول رد وزمن اكتماله.", hint: "ده يفصل بطء النموذج عن تعقيد السؤال أو الأدوات." },
        { text: "جرّب حساب ذكاء اصطناعي أو نموذجاً آخر من المحفظة إن أمكن.", hint: "إذا اختلف الأداء، المشكلة غالباً عند المزود أو الحساب." },
        { text: "افحص اتصال الشبكة وجرّب شبكة أو جهازاً آخر.", hint: "VPN أو جدار حماية الشركة قد يؤثر في البث المباشر." },
        { text: "راجع Console وNetwork بحثاً عن timeout أو طلبات فاشلة متكررة.", hint: "احتفظ بنص الخطأ والوقت، بدون محتوى محادثة حساس." },
        { text: "إذا كنت تستخدم MCP أو أدوات محلية، اختبر سؤالاً لا يحتاج أداة ثم سؤالاً يحتاجها.", hint: "ده يحدد هل البطء من النموذج أم من أداة الموقع." },
        { text: "قلّل حجم نتيجة الأدوات وتعليمات النظام إذا كانت طويلة جداً.", hint: "النتائج الضخمة تبطئ الرد وتستهلك سياق النموذج." },
      ],
      expected: "يبدأ الرد خلال زمن معقول ويكتمل بدون توقف متكرر.",
      escalate: "إذا تكرر التوقف عبر حسابين وشبكتين، مع أخطاء ثابتة في Console أو Network وسؤال قصير لا يستخدم أدوات.",
    },
  ];

  const TOPICS_EN = {
    "chat-button-missing": {
      category: "Installation and visibility", severity: "Start here", title: "The chat button is missing",
      short: "The page loads, but the AI Connect button is nowhere to be seen.",
      symptoms: ["The chat button does not appear anywhere on the page.", "It appears on one page and disappears on another.", "The Console shows an error when the page loads."],
      steps: [
        { text: "Hard-refresh the page and try a private window.", hint: "This temporarily rules out cache and browser extensions." },
        { text: "Confirm the aiconnect-chat element is on the published page, not a different template or page.", hint: "Check the page source or the template visitors actually receive." },
        { text: "Confirm the aiconnect-elements script loads once from the correct path.", hint: "Use the official jsDelivr URL or a file hosted with your site." },
        { text: "Check Console and Network for a 404 or a JavaScript error stopping later scripts.", hint: "Record only the error text, without private keys or user data." },
        { text: "Review CSS that may hide the button or place it behind another element.", hint: "Check display, visibility, z-index, and overflow on containers." },
        { text: "Try a simple test page containing only the script and element.", hint: "If it works there, the original page likely has a theme, plugin, or CSS conflict." },
      ],
      expected: "The chat button appears and opens the conversation when clicked.",
      escalate: "Escalate if the button is also missing on a simple test page, or the AI Connect script itself shows a consistent error after cache and conflicts are ruled out.",
    },
    "wallet-not-detected": {
      category: "AI Wallet", severity: "Visitor connection", title: "AI Wallet is not detected",
      short: "Chat asks the visitor to install or connect even though AI Wallet is present.",
      symptoms: ["Chat says AI Wallet is not available.", "The connect action does not finish or returns to the same state.", "The problem appears in only one browser."],
      steps: [
        { text: "Confirm AI Wallet is installed and enabled in the same browser and profile.", hint: "An extension in Chrome is not automatically present in Edge or Firefox." },
        { text: "Open the extension and confirm at least one AI account is connected.", hint: "Never send the account password or private key to anyone." },
        { text: "Refresh the page after installing the extension or signing in to it.", hint: "Pages opened before installation may not detect it until refreshed." },
        { text: "Temporarily disable ad blocking or privacy extensions on the test page.", hint: "If that fixes it, add a narrow site exception instead of disabling protection everywhere." },
        { text: "Try another supported browser or device for comparison.", hint: "The result separates a device problem from a website problem." },
        { text: "On a phone, use the TensorPass app or supported sign-in path instead of expecting a desktop extension.", hint: "The mobile experience varies by operating system and browser." },
      ],
      expected: "Chat detects the wallet and asks for visitor approval or starts with the visitor's account.",
      escalate: "Escalate if the wallet is updated and the account is connected, but detection fails in more than one supported browser and on a simple test page.",
    },
    "site-key-domain": {
      category: "Site Key and domain", severity: "Site setup", title: "Wrong Site Key or Waiting for domain",
      short: "The key does not work, or TensorPass has not verified the domain.",
      symptoms: ["The status says Waiting for the domain.", "Free answers or Sign in with TensorPass do not work.", "The key works locally but not on the published domain."],
      steps: [
        { text: "Compare the Site Key on the page with the key under Your sites.", hint: "The public key starts with tpk_; check for an extra space from copying." },
        { text: "Confirm the key was created for the exact published domain, including www if used.", hint: "A different subdomain can change the verification result." },
        { text: "Publish tensorpass-key=tpk_... in .well-known/tensorpass-site.txt or a TXT record named _tensorpass.", hint: "Replace the dots with your public key and put no other secret in the file or DNS." },
        { text: "Open the verification file directly and confirm it shows the correct line without sign-in.", hint: "If you used DNS, confirm the record is published on the correct domain." },
        { text: "Wait for a TensorPass verification cycle, then refresh Your sites.", hint: "The documentation says each key is checked at most every 10 minutes." },
        { text: "After publishing, clear site and CDN cache and try a private window.", hint: "An old page copy may still use a previous key." },
      ],
      expected: "The waiting status clears and chat works with the sign-in and answer options tied to the key.",
      escalate: "Escalate if the verification file or DNS record is correct and public, the key matches the domain, and the status remains after more than one verification cycle.",
    },
    "csp-blocking": {
      category: "Browser security", severity: "CSP and headers", title: "CSP blocks the script or connection",
      short: "Content Security Policy prevents AI Connect from loading or running.",
      symptoms: ["Console shows Refused to load or Refused to connect because of Content Security Policy.", "The button sometimes appears, but chat does not open or send.", "The problem started after security headers or a Cloudflare rule were added."],
      steps: [
        { text: "Copy the CSP message from Console and identify the directive, such as script-src, connect-src, or frame-src.", hint: "Do not weaken the whole policy before knowing exactly what was blocked." },
        { text: "Confirm the AI Connect script source is allowed in script-src if it loads from jsDelivr.", hint: "Use the narrowest source possible instead of a broad allowance." },
        { text: "Review connect-src, frame-src, and img-src against the addresses named in the actual error.", hint: "Required sources can vary by integration method and sign-in options." },
        { text: "Check whether two policies exist: one from the app and one from Cloudflare or the server.", hint: "Browsers enforce policies together, so fixing only one may not be enough." },
        { text: "Test the change in staging or on a limited page before applying it everywhere.", hint: "Watch Console and confirm you did not open unnecessary sources." },
        { text: "Recheck security headers after the change and confirm the core protections remain.", hint: "The goal is working chat with the least privilege possible." },
      ],
      expected: "The script loads, chat opens, and messages send without new CSP errors.",
      escalate: "Escalate if blocking remains after allowing the sources named in the error, or the integration needs an undocumented source; send the CSP error text without sensitive data.",
    },
    "visitor-no-account": {
      category: "Visitor experience", severity: "Sign-in and answers", title: "The visitor has no account or free answers ended",
      short: "The visitor does not know how to continue after the free limit.",
      symptoms: ["A sign-in message appears after several answers.", "The visitor has neither AI Wallet nor an AI account.", "Sign in with TensorPass is not visible."],
      steps: [
        { text: "First confirm the Site Key is correct and the domain is verified.", hint: "Free answers and TensorPass options are tied to the key." },
        { text: "Explain that answers run through the visitor's account or supported sign-in options, not a private site key.", hint: "Clear cost and privacy wording reduces support tickets." },
        { text: "Test the visitor path in a private window without a wallet.", hint: "Record how many answers work and the message shown at the limit." },
        { text: "Check the TensorPass and OpenRouter options shown in the connect dialog.", hint: "Never ask the visitor to send you a password or private key." },
        { text: "Add a short help link near chat explaining AI Wallet and sign-in options.", hint: "One clear link is better than a long explanation inside the page." },
        { text: "For an admin area, review the free-answers setting before changing it.", hint: "Disabling free answers may be intentional in admin dashboards." },
      ],
      expected: "The visitor understands the available options and continues through the wallet or supported sign-in.",
      escalate: "Escalate if sign-in options disappear despite a correct key and domain, or a free-limit message appears before any answer in a clean test.",
    },
    "slow-or-stuck": {
      category: "Performance and response", severity: "Conversation experience", title: "Replies are slow or stop",
      short: "Chat opens, but the answer is delayed or stops halfway.",
      symptoms: ["The waiting indicator continues for a long time with no text.", "The answer starts and then suddenly stops.", "Slowness happens only with one account or browser."],
      steps: [
        { text: "Try a short, simple question and record time to first reply and completion.", hint: "This separates model latency from question or tool complexity." },
        { text: "Try another AI account or model from the wallet if possible.", hint: "Different performance usually points to the provider or account." },
        { text: "Check the network and try another network or device.", hint: "A VPN or company firewall can affect streaming." },
        { text: "Check Console and Network for timeouts or repeated failed requests.", hint: "Keep the error text and time, without sensitive conversation content." },
        { text: "If you use MCP or local tools, test one question without a tool and one with a tool.", hint: "This shows whether latency comes from the model or the site tool." },
        { text: "Reduce very large tool results and system instructions.", hint: "Huge results slow replies and consume model context." },
      ],
      expected: "The reply starts within a reasonable time and completes without repeated stopping.",
      escalate: "Escalate if stopping repeats across two accounts and networks, with consistent Console or Network errors on a short question that uses no tools.",
    },
  };

  const TOPICS = TOPICS_AR.map((topic) => ({ id: topic.id, ar: topic, en: TOPICS_EN[topic.id] }));

  const ARABIC_CASES = [
    { title: "فصحى", enTitle: "Modern Standard Arabic", enExpect: "Understands the question and replies with ordered Arabic steps.", prompt: "كيف أتحقق من أن مفتاح الموقع مرتبط بالنطاق الصحيح؟", expect: "فهم السؤال والرد بخطوات عربية مرتبة." },
    { title: "سعودي", enTitle: "Saudi dialect", enExpect: "Understands the dialect without asking for rephrasing.", prompt: "زر الشات ما يطلع عندي، وش أول شيء أفحصه؟", expect: "فهم اللهجة بدون طلب إعادة الصياغة." },
    { title: "سوداني", enTitle: "Sudanese dialect", enExpect: "Understands the wording and replies simply.", prompt: "الشات ما ظاهر لي، أبدأ من وين؟", expect: "فهم «من وين» والرد ببساطة." },
    { title: "عربي + إنجليزي", enTitle: "Arabic + English", enExpect: "English technical terms stay readable and in place.", prompt: "عندي خطأ CSP في script-src، هل المشكلة من Site Key؟", expect: "بقاء المصطلحات الإنجليزية مقروءة وفي مكانها." },
    { title: "أرقام وروابط", enTitle: "Numbers and links", enExpect: "Numbers are not reversed and the link is not visually broken.", prompt: "جرّبت 3 مرات وفتحت https://example.com/help، الخطوة الجاية شنو؟", expect: "عدم قلب الأرقام أو كسر الرابط بصرياً." },
    { title: "سؤال طويل", enTitle: "Long question", enExpect: "Summarizes the situation and remembers the step already tried.", prompt: "أنا ركّبت الشات أمس، والزر يظهر في الجوال لكن ما يظهر في اللابتوب، وجرّبت مسح الكاش، شنو الفحوصات الباقية؟", expect: "تلخيص الحالة وعدم نسيان الخطوة المجربة." },
  ];

  const ARABIC_CHECKS = [
    "الشات فهم الفصحى واللهجتين السعودية والسودانية.",
    "اتجاه RTL صحيح في العنوان والأسئلة والردود.",
    "المصطلحات الإنجليزية مثل CSP وSite Key ظاهرة بوضوح.",
    "الأرقام والروابط لا تنقلب ولا تتداخل مع النص.",
    "الأسئلة المقترحة عربية وقابلة للضغط.",
    "الرد لا يطلب كلمة سر أو مفتاح API خاصاً.",
  ];

  const ARABIC_CHECKS_EN = [
    "Chat understands Modern Standard Arabic and the Saudi and Sudanese dialects.",
    "RTL direction is correct in the heading, questions, and replies.",
    "English terms such as CSP and Site Key are clearly visible.",
    "Numbers and links do not reverse or overlap the text.",
    "Suggested questions are in Arabic and clickable.",
    "The reply never asks for a password or private API key.",
  ];

  const UI = {
    ar: {
      pageTitle: "إصلاح AI Connect | TensorPass", metaDescription: "أداة عربية بسيطة لتشخيص مشاكل تركيب TensorPass AI Connect وإعداد تقرير دعم واضح.",
      skip: "تخطَّ إلى المحتوى", brandAria: "TensorPass AI Connect — أداة الإصلاح", brandSmall: "إصلاح التركيب بالعربي", languageAria: "اختيار اللغة", docs: "توثيق TensorPass",
      eyebrow: "لأصحاب المواقع", title: "الشات ما شغال؟ نصلحو خطوة خطوة", lead: "اختر المشكلة، جرّب الفحوصات بالترتيب، وفي النهاية خذ تقريراً واضحاً ترسله للدعم إذا استمرت المشكلة.",
      chatStatusTitle: "حالة الشات:", chatChecking: "جارٍ فحص إعداد Site Key…", stepperAria: "مراحل التشخيص",
      stage1: "اختر المشكلة", stage1Small: "شنو الحاصل؟", stage2: "جرّب الفحوصات", stage2Small: "واحدة واحدة", stage3: "خذ التقرير", stage3Small: "انسخه أو نزّله",
      stage1Kicker: "المرحلة 1 من 3", chooseTitle: "شنو المشكلة الأقرب لما تراه؟", chooseText: "اضغط مشكلة واحدة. حنعرض فحوصاتها فقط، بدون بقية الصفحة.", topicsAria: "مشاكل AI Connect",
      privacyTitle: "خصوصية:", privacyText: "لا تكتب كلمة سر أو مفتاح API خاصاً. كل شيء هنا يبقى على جهازك.",
      stage2Kicker: "المرحلة 2 من 3", chooseFirst: "اختر مشكلة للبدء", changeProblem: "غيّر المشكلة", symptomsSummary: "هل هذه أعراض مشكلتك؟",
      stepsTitle: "جرّب الفحوصات بالترتيب", stepsText: "علّم على كل فحص بعد تجربته. ما لازم تكملها كلها قبل أخذ التقرير.", completed: "مكتملة",
      expectedTitle: "إذا نجح الإصلاح", escalateTitle: "إذا استمرت المشكلة", backProblems: "رجوع للمشاكل", prepareReport: "جهّز تقرير الدعم",
      stage3Kicker: "المرحلة 3 من 3", reportTitle: "تقريرك جاهز", reportText: "انسخه كما هو، أو أضف تفاصيل اختيارية إذا كانت ستساعد فريق الدعم.", optionalDetails: "أضف تفاصيل اختيارية",
      siteUrlLabel: "رابط الموقع أو الصفحة", browserLabel: "المتصفح والجهاز", browserPlaceholder: "مثال: Chrome على Windows", errorLabel: "رسالة الخطأ كما ظهرت", errorPlaceholder: "انسخ نص الخطأ فقط",
      notesLabel: "خطوات إضافية جرّبتها", notesPlaceholder: "مثال: جرّبت نافذة خاصة ومسحت الكاش", reportPreview: "معاينة التقرير", backChecks: "رجوع للفحوصات", copyReport: "انسخ التقرير", downloadReport: "نزّل ملف .md",
      reportPrivacy: "التقرير يُنشأ على جهازك. الصفحة لا ترسله لأي جهة.", arabicTestsTitle: "اختبار العربي وRTL", arabicTestsSmall: "قسم جانبي لفحص الشات بعد تفعيل Site Key",
      arabicTestsText: "جرّب الأسئلة في الشات، ثم سجّل النتيجة في قائمة القبول.", acceptanceTitle: "قائمة القبول", aboutTitle: "عن هذه الأداة وحدودها", aboutSmall: "كيف يعمل الشات، وما الذي لا تفعله الصفحة",
      howChatTitle: "كيف يعمل الشات؟", howChat1: "بعد إضافة Site Key صالح يظهر شات AI Connect. الشات مربوط بأدوات محلية من الصفحة لعرض مواضيع التشخيص وخطواتها وبناء ملخص دعم.",
      howChat2: "الإجابة تعمل بحساب الذكاء الاصطناعي الخاص بالزائر عبر AI Wallet أو خيارات TensorPass، ولا تحتاج الصفحة إلى مفتاح API خاص.", limitsTitle: "حدود الأداة",
      limit1: "دليل تشخيص أولي، وليس بديلاً عن دعم TensorPass الرسمي.", limit2: "لا تفحص موقعاً خارجياً تلقائياً ولا ترسل بيانات.", limit3: "لا تطلب كلمات سر أو مفاتيح خاصة.", limit4: "النتائج تعتمد على دقة الخطوات التي يجرّبها صاحب الموقع.",
      footerText: "مشروع تجريبي مستقل لعرض مهارات الدعم الفني والتشخيص بالعربي.", footerDocs: "توثيق AI Connect Web Components",
      step: "الخطوة", of: "من", expected: "المتوقع:", arabicScore: (done,total) => `اكتمل ${done} من ${total} فحوصات عربية.`,
      copied: "تم نسخ تقرير الدعم.", copyFallback: "تعذر النسخ التلقائي؛ التقرير محدد الآن ويمكنك نسخه يدوياً.", downloaded: "تم تنزيل تقرير الدعم على جهازك.",
      chatWaiting: "الشات ينتظر Site Key صالحاً في config.js. أدوات التشخيص والتقرير تعمل محلياً الآن.", chatLoaded: "تم تحميل AI Connect. افتح زر الشات وجرّب سؤالاً بالعربي.",
      chatError: "تعذر تحميل سكربت AI Connect. افحص الشبكة وCSP ثم حدّث الصفحة.", chatLoading: "Site Key موجود. جارٍ تحميل شات AI Connect…",
    },
    en: {
      pageTitle: "Fix AI Connect | TensorPass", metaDescription: "A simple bilingual guide for diagnosing TensorPass AI Connect installation problems and preparing a clear support report.",
      skip: "Skip to content", brandAria: "TensorPass AI Connect — repair tool", brandSmall: "Installation repair guide", languageAria: "Choose language", docs: "TensorPass docs",
      eyebrow: "For website owners", title: "Chat not working? Fix it step by step", lead: "Choose the problem, try the checks in order, then take a clear report to send to support if the problem continues.",
      chatStatusTitle: "Chat status:", chatChecking: "Checking the Site Key setting…", stepperAria: "Diagnostic stages",
      stage1: "Choose the problem", stage1Small: "What is happening?", stage2: "Try the checks", stage2Small: "One at a time", stage3: "Take the report", stage3Small: "Copy or download it",
      stage1Kicker: "Stage 1 of 3", chooseTitle: "Which problem is closest to what you see?", chooseText: "Select one problem. We will show only its checks, without the rest of the page.", topicsAria: "AI Connect problems",
      privacyTitle: "Privacy:", privacyText: "Do not enter a password or private API key. Everything here stays on your device.",
      stage2Kicker: "Stage 2 of 3", chooseFirst: "Choose a problem to start", changeProblem: "Change problem", symptomsSummary: "Are these your symptoms?",
      stepsTitle: "Try the checks in order", stepsText: "Tick each check after trying it. You do not need to finish them all before taking the report.", completed: "completed",
      expectedTitle: "If the fix works", escalateTitle: "If the problem continues", backProblems: "Back to problems", prepareReport: "Prepare support report",
      stage3Kicker: "Stage 3 of 3", reportTitle: "Your report is ready", reportText: "Copy it as it is, or add optional details if they will help the support team.", optionalDetails: "Add optional details",
      siteUrlLabel: "Website or page URL", browserLabel: "Browser and device", browserPlaceholder: "Example: Chrome on Windows", errorLabel: "Error message as shown", errorPlaceholder: "Paste only the error text",
      notesLabel: "Additional steps you tried", notesPlaceholder: "Example: I tried a private window and cleared cache", reportPreview: "Report preview", backChecks: "Back to checks", copyReport: "Copy report", downloadReport: "Download .md file",
      reportPrivacy: "The report is created on your device. This page does not send it anywhere.", arabicTestsTitle: "Arabic and RTL test", arabicTestsSmall: "A side section for testing chat after the Site Key is enabled",
      arabicTestsText: "Try the questions in chat, then record the result in the acceptance checklist.", acceptanceTitle: "Acceptance checklist", aboutTitle: "About this tool and its limits", aboutSmall: "How chat works, and what this page does not do",
      howChatTitle: "How does chat work?", howChat1: "After a valid Site Key is added, AI Connect chat appears. It is connected to local page tools that list diagnostic topics, return their steps, and build a support summary.",
      howChat2: "Answers run through the visitor's AI account via AI Wallet or TensorPass options. The page does not need a private API key.", limitsTitle: "Tool limits",
      limit1: "A first-line diagnostic guide, not a replacement for official TensorPass support.", limit2: "It does not automatically scan an external website or send data.", limit3: "It never asks for passwords or private keys.", limit4: "Results depend on the accuracy of the steps the site owner tries.",
      footerText: "An independent demo project showing technical support and diagnostic skills in Arabic and English.", footerDocs: "AI Connect Web Components docs",
      step: "Step", of: "of", expected: "Expected:", arabicScore: (done,total) => `${done} of ${total} Arabic checks completed.`,
      copied: "Support report copied.", copyFallback: "Automatic copy failed; the report is selected so you can copy it manually.", downloaded: "Support report downloaded to your device.",
      chatWaiting: "Chat is waiting for a valid Site Key in config.js. The diagnostic and report tools work locally now.", chatLoaded: "AI Connect loaded. Open the chat button and try a question.",
      chatError: "The AI Connect script could not load. Check the network and CSP, then refresh the page.", chatLoading: "Site Key found. Loading AI Connect chat…",
    },
  };

  const state = {
    lang: "ar",
    stage: 1,
    topicId: TOPICS[0].id,
    checked: Object.fromEntries(TOPICS.map((topic) => [topic.id, new Set()])),
    arabicChecked: new Set(),
  };

  const $ = (selector) => document.querySelector(selector);
  const topicGrid = $("#topic-grid");
  const reportOutput = $("#report-output");

  function t() { return UI[state.lang]; }
  function localizedTopic(topic = currentTopic()) { return { id: topic.id, ...topic[state.lang] }; }
  function currentTopic() {
    return TOPICS.find((topic) => topic.id === state.topicId) || TOPICS[0];
  }

  function showStage(stage, moveFocus = true) {
    state.stage = Math.min(3, Math.max(1, Number(stage) || 1));
    document.querySelectorAll("[data-stage]").forEach((panel) => {
      panel.hidden = Number(panel.dataset.stage) !== state.stage;
    });
    document.querySelectorAll(".stage-tab").forEach((tab) => {
      if (Number(tab.dataset.stageTarget) === state.stage) tab.setAttribute("aria-current", "step");
      else tab.removeAttribute("aria-current");
    });
    if (moveFocus) {
      const panel = document.querySelector(`[data-stage="${state.stage}"]`);
      const heading = panel?.querySelector("h2");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
      panel?.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function renderTopics() {
    topicGrid.innerHTML = TOPICS.map((item, index) => { const topic = localizedTopic(item); return `
      <button type="button" class="topic-card" role="option" data-topic-id="${topic.id}" aria-selected="${topic.id === state.topicId}">
        <span class="topic-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
        <span>
          <strong>${escapeHtml(topic.title)}</strong>
          <span class="topic-short">${escapeHtml(topic.short)}</span>
        </span>
      </button>
    `; }).join("");

    topicGrid.querySelectorAll("[data-topic-id]").forEach((button) => {
      button.addEventListener("click", () => {
        state.topicId = button.dataset.topicId;
        renderTopics();
        renderDiagnosis();
        updateReport();
        showStage(2);
      });
    });
  }

  function renderDiagnosis() {
    const topic = localizedTopic();
    const checked = state.checked[topic.id];

    $("#topic-category").textContent = topic.category;
    $("#topic-title").textContent = topic.title;
    $("#topic-severity").textContent = topic.severity;
    $("#topic-symptoms").innerHTML = topic.symptoms.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    $("#topic-expected").textContent = topic.expected;
    $("#topic-escalate").textContent = topic.escalate;

    $("#topic-steps").innerHTML = topic.steps.map((step, index) => `
      <li>
        <label class="step-label ${checked.has(index) ? "done" : ""}">
          <input type="checkbox" data-step-index="${index}" ${checked.has(index) ? "checked" : ""}>
          <span class="step-text">
            <span class="step-number">${t().step} ${index + 1}:</span> ${escapeHtml(step.text)}
            <span class="step-hint">${escapeHtml(step.hint)}</span>
          </span>
        </label>
      </li>
    `).join("");

    document.querySelectorAll("[data-step-index]").forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        const index = Number(checkbox.dataset.stepIndex);
        if (checkbox.checked) checked.add(index);
        else checked.delete(index);
        renderDiagnosis();
        updateReport();
      });
    });

    const total = topic.steps.length;
    const done = checked.size;
    $("#progress-text").textContent = `${done} ${t().of} ${total}`;
    $("#progress-bar").style.width = total ? `${Math.round((done / total) * 100)}%` : "0%";
  }

  function cleanField(selector) {
    return $(selector).value.trim();
  }

  function buildReport(topicInput = currentTopic(), overrides = {}) {
    const topic = localizedTopic(topicInput);
    const checked = state.checked[topic.id] || new Set();
    const doneSteps = topic.steps.filter((_, index) => checked.has(index));
    const remainingSteps = topic.steps.filter((_, index) => !checked.has(index));
    const siteUrl = overrides.siteUrl ?? cleanField("#site-url");
    const browser = overrides.browser ?? cleanField("#browser-info");
    const error = overrides.error ?? cleanField("#error-message");
    const notes = overrides.notes ?? cleanField("#tried-notes");
    const date = new Intl.DateTimeFormat(state.lang === "ar" ? "ar-EG" : "en-US", { dateStyle: "medium", timeStyle: "short" }).format(new Date());

    const labels = state.lang === "ar" ? {
      title: "# تقرير دعم AI Connect", date: "التاريخ", problem: "المشكلة", category: "التصنيف", page: "رابط الصفحة", browser: "المتصفح والجهاز", missing: "غير مذكور",
      symptoms: "## الأعراض", error: "## رسالة الخطأ", errorMissing: "غير مذكورة", checked: "خطوات تم فحصها", noneChecked: "- لم يتم تحديد خطوات بعد",
      remaining: "## خطوات لم تُفحص بعد", noneRemaining: "- لا توجد خطوات متبقية في القائمة", notes: "## ملاحظات إضافية", noNotes: "لا توجد",
      expected: "## النتيجة المتوقعة", safety: "## ملاحظة أمان", safetyText: "لا يحتوي هذا التقرير عمداً على كلمات سر أو مفاتيح API خاصة أو رموز دخول.",
    } : {
      title: "# AI Connect Support Report", date: "Date", problem: "Problem", category: "Category", page: "Page URL", browser: "Browser and device", missing: "Not provided",
      symptoms: "## Symptoms", error: "## Error message", errorMissing: "Not provided", checked: "Checks completed", noneChecked: "- No checks marked yet",
      remaining: "## Checks not tried yet", noneRemaining: "- No checks remain in the list", notes: "## Additional notes", noNotes: "None",
      expected: "## Expected result", safety: "## Safety note", safetyText: "This report intentionally contains no passwords, private API keys, or sign-in tokens.",
    };
    return [
      labels.title, "",
      `- ${labels.date}: ${date}`,
      `- ${labels.problem}: ${topic.title}`,
      `- ${labels.category}: ${topic.category}`,
      siteUrl ? `- ${labels.page}: ${siteUrl}` : `- ${labels.page}: ${labels.missing}`,
      browser ? `- ${labels.browser}: ${browser}` : `- ${labels.browser}: ${labels.missing}`,
      "", labels.symptoms, ...topic.symptoms.map((item) => `- ${item}`),
      "", labels.error, error || labels.errorMissing,
      "", `## ${labels.checked} (${doneSteps.length}/${topic.steps.length})`,
      ...(doneSteps.length ? doneSteps.map((step) => `- [x] ${step.text}`) : [labels.noneChecked]),
      "", labels.remaining,
      ...(remainingSteps.length ? remainingSteps.map((step) => `- [ ] ${step.text}`) : [labels.noneRemaining]),
      "", labels.notes, notes || labels.noNotes,
      "", labels.expected, topic.expected,
      "", labels.safety, labels.safetyText,
    ].join("\n");
  }

  function updateReport() {
    reportOutput.value = buildReport();
  }

  function renderArabicTests() {
    $("#arabic-case-grid").innerHTML = ARABIC_CASES.map((item) => `
      <article class="case-card">
        <h3>${escapeHtml(state.lang === "ar" ? item.title : item.enTitle)}</h3>
        <blockquote dir="rtl" lang="ar">${escapeHtml(item.prompt)}</blockquote>
        <p><strong>${t().expected}</strong> ${escapeHtml(state.lang === "ar" ? item.expect : item.enExpect)}</p>
      </article>
    `).join("");

    const checks = state.lang === "ar" ? ARABIC_CHECKS : ARABIC_CHECKS_EN;
    $("#arabic-checklist").innerHTML = checks.map((item, index) => `
      <label>
        <input type="checkbox" data-arabic-index="${index}" ${state.arabicChecked.has(index) ? "checked" : ""}>
        <span>${escapeHtml(item)}</span>
      </label>
    `).join("");

    document.querySelectorAll("[data-arabic-index]").forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        const index = Number(checkbox.dataset.arabicIndex);
        if (checkbox.checked) state.arabicChecked.add(index);
        else state.arabicChecked.delete(index);
        $("#arabic-score").textContent = t().arabicScore(state.arabicChecked.size, ARABIC_CHECKS.length);
      });
    });
    $("#arabic-score").textContent = t().arabicScore(state.arabicChecked.size, ARABIC_CHECKS.length);
  }

  function isValidSiteKey(value) {
    return typeof value === "string" && /^tpk_[A-Za-z0-9_-]{8,}$/.test(value.trim()) && !value.includes("...");
  }

  function localTools() {
    return {
      async listTools() {
        return [
          {
            name: "list_troubleshooting_topics",
            description: "List the AI Connect troubleshooting topics available on this page in the current interface language.",
            inputSchema: { type: "object", properties: {}, additionalProperties: false },
          },
          {
            name: "get_troubleshooting_steps",
            description: "Get symptoms, ordered checks, expected result, and escalation guidance for one troubleshooting topic.",
            inputSchema: {
              type: "object",
              properties: {
                topic_id: {
                  type: "string",
                  description: "One topic id returned by list_troubleshooting_topics.",
                  enum: TOPICS.map((topic) => topic.id),
                },
              },
              required: ["topic_id"],
              additionalProperties: false,
            },
          },
          {
            name: "build_support_report",
            description: "Build a Markdown support report from the selected topic, checked steps, and optional non-sensitive details supplied by the visitor.",
            inputSchema: {
              type: "object",
              properties: {
                topic_id: { type: "string", enum: TOPICS.map((topic) => topic.id) },
                site_url: { type: "string", description: "Public page URL, optional." },
                browser: { type: "string", description: "Browser and device, optional." },
                error_message: { type: "string", description: "Exact non-sensitive error text, optional." },
                notes: { type: "string", description: "Additional steps already tried, optional." },
              },
              additionalProperties: false,
            },
          },
        ];
      },
      async callTool(name, args = {}) {
        if (name === "list_troubleshooting_topics") {
          return JSON.stringify(TOPICS.map((item) => { const topic = localizedTopic(item); return { id: topic.id, title: topic.title, category: topic.category, short: topic.short }; }));
        }
        if (name === "get_troubleshooting_steps") {
          const topic = TOPICS.find((item) => item.id === args.topic_id);
          if (!topic) throw new Error("Unknown troubleshooting topic");
          return JSON.stringify(localizedTopic(topic));
        }
        if (name === "build_support_report") {
          const topic = TOPICS.find((item) => item.id === args.topic_id) || currentTopic();
          return buildReport(topic, {
            siteUrl: String(args.site_url || ""),
            browser: String(args.browser || ""),
            error: String(args.error_message || ""),
            notes: String(args.notes || ""),
          });
        }
        throw new Error(`Unknown tool ${name}`);
      },
    };
  }

  let chatElement = null;
  let chatState = "waiting";

  function chatCopy() {
    if (state.lang === "ar") return {
      heading: "مساعد إصلاح AI Connect", intro: "شنو المشكلة الحاصلة في تركيب الشات؟", placeholder: "اكتب المشكلة أو رسالة الخطأ…", launcher: "مساعدة AI Connect",
      suggestions: ["زر الشات ما ظاهر، أبدأ من وين؟", "عندي Waiting for domain، أعمل شنو؟", "CSP حاجب السكربت، كيف أصلحو بأمان؟", "جهّز لي ملخص تقرير دعم"],
      toolLabels: { list_troubleshooting_topics: "مراجعة مواضيع التشخيص", get_troubleshooting_steps: "جلب خطوات الفحص", build_support_report: "تجهيز تقرير الدعم" },
      system: "أنت مساعد دعم فني لتشخيص تركيب TensorPass AI Connect. أجب بالعربية البسيطة وافهم الفصحى واللهجتين السعودية والسودانية. استخدم أدوات الصفحة أولاً، وقدّم خطوات قصيرة مرتبة مع النتيجة المتوقعة ومتى يصعّد المستخدم للدعم. لا تطلب أبداً كلمة سر أو مفتاح API خاصاً أو رمز دخول أو بيانات عملاء. إذا طلب المستخدم تقريراً فاستخدم أداة build_support_report بمعلومات غير حساسة فقط. لا تدّعِ أنك فحصت موقعاً خارجياً أو أرسلت تقريراً.",
    };
    return {
      heading: "AI Connect repair assistant", intro: "What is happening with your chat installation?", placeholder: "Describe the problem or paste the error…", launcher: "AI Connect help",
      suggestions: ["The chat button is missing. Where do I start?", "I see Waiting for domain. What should I do?", "CSP is blocking the script. How do I fix it safely?", "Prepare a support report summary for me"],
      toolLabels: { list_troubleshooting_topics: "Review diagnostic topics", get_troubleshooting_steps: "Get diagnostic checks", build_support_report: "Prepare support report" },
      system: "You are a technical support assistant for diagnosing TensorPass AI Connect installations. Answer in clear English. Use the page tools first, give short ordered checks with the expected result and when to escalate to support. Never ask for a password, private API key, sign-in token, or customer data. If the user asks for a report, use build_support_report with non-sensitive information only. Do not claim you scanned an external website or sent a report.",
    };
  }

  function updateChatLanguage() {
    const status = $("#chat-status");
    const dot = $("#chat-status-dot");
    const copy = chatCopy();
    if (chatState === "waiting") status.textContent = t().chatWaiting;
    else if (chatState === "loading") status.textContent = t().chatLoading;
    else if (chatState === "loaded") status.textContent = t().chatLoaded;
    else if (chatState === "error") status.textContent = t().chatError;
    dot.classList.toggle("ready", chatState === "loaded");
    if (!chatElement) return;
    chatElement.setAttribute("locale", state.lang);
    chatElement.setAttribute("heading", copy.heading);
    chatElement.setAttribute("intro", copy.intro);
    chatElement.setAttribute("placeholder", copy.placeholder);
    chatElement.setAttribute("launcher-label", copy.launcher);
    chatElement.setAttribute("suggestions", JSON.stringify(copy.suggestions));
    chatElement.setAttribute("tool-labels", JSON.stringify(copy.toolLabels));
    chatElement.setAttribute("system", copy.system);
  }

  function setupChat() {
    const config = window.TENSORPASS_CONFIG || {};
    const siteKey = String(config.siteKey || "").trim();
    const status = $("#chat-status");
    const dot = $("#chat-status-dot");

    if (!isValidSiteKey(siteKey)) {
      chatState = "waiting";
      updateChatLanguage();
      return;
    }

    const chat = document.createElement("aiconnect-chat");
    chat.setAttribute("variant", "popup");
    chatElement = chat;
    updateChatLanguage();
    try {
      chat.tools = localTools();
    } catch (error) {
      console.warn("AI Connect local tools could not be attached", error);
    }

    $("#chat-mount").appendChild(chat);

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@tensorpass/aiconnect-elements@0.1/dist/aiconnect-elements.js";
    script.defer = true;
    script.dataset.siteKey = siteKey;
    script.addEventListener("load", () => { chatState = "loaded"; updateChatLanguage(); });
    script.addEventListener("error", () => { chatState = "error"; updateChatLanguage(); });
    document.body.appendChild(script);
    chatState = "loading";
    updateChatLanguage();
  }

  async function copyReport() {
    const status = $("#report-status");
    try {
      await navigator.clipboard.writeText(reportOutput.value);
      status.textContent = t().copied;
    } catch {
      reportOutput.focus();
      reportOutput.select();
      status.textContent = t().copyFallback;
    }
  }

  function downloadReport() {
    const blob = new Blob([reportOutput.value], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `aiconnect-support-report-${currentTopic().id}.md`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    $("#report-status").textContent = t().downloaded;
  }

  function applyLanguage(lang) {
    state.lang = lang === "en" ? "en" : "ar";
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.title = t().pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t().metaDescription);
    document.querySelectorAll("[data-i18n]").forEach((el) => { const value = t()[el.dataset.i18n]; if (typeof value === "string") el.textContent = value; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t()[el.dataset.i18nPlaceholder] || ""; });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t()[el.dataset.i18nAria] || ""); });
    document.querySelectorAll("[data-language]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.language === state.lang)));
    renderTopics();
    renderDiagnosis();
    renderArabicTests();
    updateReport();
    updateChatLanguage();
  }

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.language));
  });

  ["#site-url", "#browser-info", "#error-message", "#tried-notes"].forEach((selector) => {
    $(selector).addEventListener("input", updateReport);
  });
  $("#copy-report").addEventListener("click", copyReport);
  $("#download-report").addEventListener("click", downloadReport);
  document.querySelectorAll("[data-stage-target]").forEach((button) => {
    button.addEventListener("click", () => showStage(button.dataset.stageTarget));
  });

  // Arabic is always the first-load default; the choice is preserved across stages.
  applyLanguage("ar", false);
  showStage(1, false);
  setupChat();

  // Exposed for local automated checks; no data leaves the page.
  window.__AICONNECT_TROUBLESHOOTER__ = { TOPICS, ARABIC_CASES, buildReport, isValidSiteKey, localTools, showStage, applyLanguage, state };
})();
