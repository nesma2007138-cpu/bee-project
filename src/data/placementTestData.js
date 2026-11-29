export const PLACEMENT_STAGES = [
  {
    id: "easy",
    stageNumber: 1,
    difficultyLabel: "المستوى السهل",
    title: "المرحلة الأولى (سهل): بداية التفكير المنطقي والأساسيات",
    subtitle: "أسئلة تمهيدية وبسيطة من المحاور الأربعة لقياس الملاحظة والجاهزية الأولية",
    passPercent: 60,
    questions: [
      {
        id: "q1",
        pdfNum: "س 1",
        axis: "axis1",
        axisLabel: "المحور الأول: التفكير الحاسوبي والمنطق",
        prompt:
          "انظر إلى ترتيب الأشكال التالية، أي شكل يجب أن يكون مكان علامة الاستفهام؟",
        type: "mcq",
        points: 5,
        visualType: "pattern_q1",
        options: [
          { value: "a", label: "مربع أزرق" },
          { value: "b", label: "دائرة صفراء" },
          { value: "c", label: "مثلث أخضر" },
        ],
        correct: "b",
      },
      {
        id: "q6",
        pdfNum: "س 6",
        axis: "axis1",
        axisLabel: "المحور الأول: التفكير الحاسوبي والمنطق",
        prompt: "أمامك 4 أشياء، واحد منها فقط مختلف عن الباقي، أيهما؟",
        type: "mcq",
        points: 5,
        options: [
          { value: "a", label: "تفاحة" },
          { value: "b", label: "موزة" },
          { value: "c", label: "برتقالة" },
          { value: "d", label: "ماوس كمبيوتر" },
        ],
        correct: "d",
      },
      {
        id: "q8",
        pdfNum: "س 8",
        axis: "axis2",
        axisLabel: "المحور الثاني: الجاهزية اللغوية التقنية (Tech English)",
        prompt: "اختر الحرف B والرقم 7 من المفاتيح التالية:",
        type: "multi",
        points: 5,
        options: [
          { value: "P", label: "P" },
          { value: "7", label: "7" },
          { value: "9", label: "9" },
          { value: "B", label: "B" },
          { value: "4", label: "4" },
          { value: "D", label: "D" },
        ],
        correctMulti: ["B", "7"],
      },
      {
        id: "q11",
        pdfNum: "س 11",
        axis: "axis2",
        axisLabel: "المحور الثاني: الجاهزية اللغوية التقنية (Tech English)",
        prompt: 'اقرأ الأمر التالي واختر الزر الصحيح: "Click the GREEN button"',
        type: "mcq",
        points: 5,
        visualType: "green_btn_q11",
        options: [
          { value: "a", label: "الزر الأحمر" },
          { value: "b", label: "الزر الأخضر" },
          { value: "c", label: "الزر الأزرق" },
        ],
        correct: "b",
      },
      {
        id: "q13",
        pdfNum: "س 13",
        axis: "axis3",
        axisLabel: "المحور الثالث: أساسيات الكمبيوتر والـ ICT",
        prompt: "لتشغيل اللابتوب أو جهاز الكمبيوتر، على أي زر نضغط؟",
        type: "mcq",
        points: 5,
        options: [
          { value: "a", label: "زر المسافة (Space)" },
          { value: "b", label: "زر التشغيل (Power)" },
          { value: "c", label: "زر الهروب (Esc)" },
        ],
        correct: "b",
      },
      {
        id: "q14",
        pdfNum: "س 14",
        axis: "axis3",
        axisLabel: "المحور الثالث: أساسيات الكمبيوتر والـ ICT",
        prompt:
          "لفتح مجلد أو برنامج موجود على سطح المكتب باستخدام الماوس، ماذا نفعل؟",
        type: "mcq",
        points: 5,
        options: [
          { value: "a", label: "نضغط كليك شمال مرتين سريعتين (Double-Click)" },
          { value: "b", label: "نضغط كليك يمين مرة واحدة" },
          { value: "c", label: "نحرك بكرة الماوس للأعلى" },
        ],
        correct: "a",
      },
      {
        id: "q18",
        pdfNum: "س 18",
        axis: "axis3",
        axisLabel: "المحور الثالث: أساسيات الكمبيوتر والـ ICT",
        prompt:
          "في متصفح Google Chrome على أي علامة نضغط لفتح صفحة جديدة (New Tab)؟",
        type: "mcq",
        points: 5,
        options: [
          { value: "a", label: "علامة الزائد ( + ) بالأعلى" },
          { value: "b", label: "علامة الإغلاق ( x )" },
          { value: "c", label: "سهم الرجوع للخلف" },
        ],
        correct: "a",
      },
      {
        id: "q23",
        pdfNum: "س 23",
        axis: "axis4",
        axisLabel: "المحور الرابع: بوابة البرمجة وسكراتش",
        prompt:
          "في برنامج Scratch، ماذا نسمي الشخصية (مثل القطة) التي نكتب لها الأوامر البرمجية؟",
        type: "mcq",
        points: 10,
        options: [
          { value: "stage", label: "Stage (المسرح)" },
          { value: "sprite", label: "الشخصية (Sprite)" },
          { value: "backdrop", label: "الخلفية (Backdrop)" },
        ],
        correct: "sprite",
      },
    ],
  },
  {
    id: "medium",
    stageNumber: 2,
    difficultyLabel: "المستوى المتوسط",
    title: "المرحلة الثانية (متوسط): تطبيق الخطوات والربط العملي",
    subtitle: "أسئلة متوسطة تتطلب ترتيب الخطوات، فهم الأوامر، واستخدام الأدوات والتطبيقات",
    passPercent: 60,
    questions: [
      {
        id: "q2",
        pdfNum: "س 2",
        axis: "axis1",
        axisLabel: "المحور الأول: التفكير الحاسوبي والمنطق",
        prompt: "ركّز في اللون والشكل معاً وأكمل النمط التالي:",
        type: "mcq",
        points: 5,
        visualType: "pattern_q2",
        options: [
          { value: "a", label: "مربع أزرق" },
          { value: "b", label: "مربع أحمر" },
          { value: "c", label: "دائرة زرقاء" },
        ],
        correct: "a",
      },
      {
        id: "q3",
        pdfNum: "س 3",
        axis: "axis1",
        axisLabel: "المحور الأول: التفكير الحاسوبي والمنطق",
        prompt: "رتّب خطوات زراعة وردة بالترتيب الصحيح من (1) إلى (4):",
        type: "order",
        points: 5,
        items: [
          { id: "seed", label: "وضع البذرة في التربة", correctOrder: 2 },
          { id: "water", label: "سقي التربة بالماء", correctOrder: 3 },
          { id: "dig", label: "حفر حفرة صغيرة في التربة", correctOrder: 1 },
          { id: "grow", label: "نمو الوردة وظهورها", correctOrder: 4 },
        ],
      },
      {
        id: "q5",
        pdfNum: "س 5",
        axis: "axis1",
        axisLabel: "المحور الأول: التفكير الحاسوبي والمنطق",
        prompt:
          "الروبوت يحتاج أن يمشي 3 خطوات للأمام (يمين) ليصل إلى البطارية. أي كود أسهم يوصله بأقصر طريقة؟",
        type: "mcq",
        points: 5,
        visualType: "robot_q5",
        options: [
          { value: "a", label: "3 × [سهم يمين →]" },
          { value: "b", label: "2 × [سهم يمين →]" },
          { value: "c", label: "3 × [سهم فوق ↑]" },
        ],
        correct: "a",
      },
      {
        id: "q9",
        pdfNum: "س 9",
        axis: "axis2",
        axisLabel: "المحور الثاني: الجاهزية اللغوية التقنية (Tech English)",
        prompt: "صل كل كلمة إنجليزية بمعناها المناسب:",
        type: "match",
        points: 5,
        pairs: [
          { key: "Save", label: "1. Save", correct: "ج" },
          { key: "Delete", label: "2. Delete", correct: "د" },
          { key: "Search", label: "3. Search", correct: "أ" },
          { key: "Play", label: "4. Play", correct: "ب" },
        ],
        meanings: [
          { code: "أ", text: "البحث عن شيء" },
          { code: "ب", text: "تشغيل فيديو أو لعبة" },
          { code: "ج", text: "حفظ الملف" },
          { code: "د", text: "حذف الملف (سلة المهملات)" },
        ],
      },
      {
        id: "q10",
        pdfNum: "س 10",
        axis: "axis2",
        axisLabel: "المحور الثاني: الجاهزية اللغوية التقنية (Tech English)",
        prompt:
          "تريد إغلاق نافذة برنامج على الكمبيوتر، أي كلمة وأيقونة تضغط عليها؟",
        type: "mcq",
        points: 5,
        visualType: "window_q10",
        options: [
          { value: "a", label: "Open (مجلد مفتوح)" },
          { value: "b", label: "Close (علامة X حمراء)" },
          { value: "c", label: "Next (سهم للأمام)" },
        ],
        correct: "b",
      },
      {
        id: "q15",
        pdfNum: "س 15",
        axis: "axis3",
        axisLabel: "المحور الثالث: أساسيات الكمبيوتر والـ ICT",
        prompt:
          "لإظهار قائمة الخيارات السريعة (مثل إنشاء مجلد جديد أو نسخ ملف)، أي زر في الماوس نضغط عليه؟",
        type: "mcq",
        points: 5,
        options: [
          { value: "a", label: "الزر الأيسر (Left Click)" },
          { value: "b", label: "الزر الأيمن (Right Click)" },
          { value: "c", label: "البكرة في المنتصف (Scroll)" },
        ],
        correct: "b",
      },
      {
        id: "q16",
        pdfNum: "س 16",
        axis: "axis3",
        axisLabel: "المحور الثالث: أساسيات الكمبيوتر والـ ICT",
        prompt:
          "بعد الضغط كليك يمين في مساحة فارغة على سطح المكتب، ماذا نختار لإنشاء مجلد جديد؟",
        type: "mcq",
        points: 5,
        options: [
          { value: "a", label: "Delete" },
          { value: "b", label: "New ثم Folder" },
          { value: "c", label: "View ثم Refresh" },
        ],
        correct: "b",
      },
      {
        id: "q17",
        pdfNum: "س 17",
        axis: "axis3",
        axisLabel: "المحور الثالث: أساسيات الكمبيوتر والـ ICT",
        prompt:
          "بعد كتابة اسم المجلد الجديد (مثل Bee) بلوحة المفاتيح، أي مفتاح نضغط عليه لتأكيد الاسم؟",
        type: "mcq",
        points: 5,
        options: [
          { value: "a", label: "مفتاح Enter" },
          { value: "b", label: "مفتاح Backspace" },
          { value: "c", label: "مفتاح Shift" },
        ],
        correct: "a",
      },
      {
        id: "q22",
        pdfNum: "س 22",
        axis: "axis3",
        axisLabel: "المحور الثالث: أساسيات الكمبيوتر والـ ICT",
        prompt:
          "في برنامج التصميم Canva، تريد إضافة شكل نجمة أو أيقونة لتصميمك من القائمة الجانبية، على ماذا تضغط؟",
        type: "mcq",
        points: 5,
        options: [
          { value: "projects", label: "المشاريع (Projects)" },
          { value: "text", label: "النص (Text)" },
          { value: "elements", label: "العناصر (Elements)" },
        ],
        correct: "elements",
      },
      {
        id: "q24",
        pdfNum: "س 24",
        axis: "axis4",
        axisLabel: "المحور الرابع: بوابة البرمجة وسكراتش",
        prompt:
          "ماذا سيحدث للقطة عند الضغط على العلم الأخضر في الكود التالي؟",
        type: "mcq",
        points: 10,
        visualType: "scratch_q24",
        options: [
          { value: "a", label: "ستتحرك للأمام ثم تقول Hello" },
          { value: "b", label: "ستختفي من الشاشة" },
          { value: "c", label: "لن تتحرك أبداً" },
        ],
        correct: "a",
      },
    ],
  },
  {
    id: "hard",
    stageNumber: 3,
    difficultyLabel: "المستوى الصعب",
    title: "المرحلة الثالثة (صعب): التحديات المتقدمة والبرمجة والميول",
    subtitle: "أسئلة تحليلية وبرمجية متقدمة + سؤال الميول التخصصية لتحديد المسار بدقة",
    passPercent: 70,
    questions: [
      {
        id: "q4",
        pdfNum: "س 4",
        axis: "axis1",
        axisLabel: "المحور الأول: التفكير الحاسوبي والمنطق",
        prompt:
          "النحلة واقفة في المربع (أ1) وتريد الوصول للزهرة في (ج2) دون الاصطدام بالحجر في (ب1). أي مسار صحيح؟",
        type: "mcq",
        points: 5,
        visualType: "bee_grid_q4",
        options: [
          { value: "a", label: "يمين - يمين - تحت" },
          { value: "b", label: "تحت - يمين - يمين" },
          { value: "c", label: "يمين - تحت - يمين" },
        ],
        correct: "b",
      },
      {
        id: "q7",
        pdfNum: "س 7",
        axis: "axis1",
        axisLabel: "المحور الأول: التفكير الحاسوبي والمنطق",
        prompt:
          "تحدي الفهم السريع وتبديل القواعد (يُنفذ شفهياً/عملياً مع المقيم خلال 30 ثانية — الجولة 1: رفع اليد عند «نجمة» وتجاهل «قمر» 3 مرات، الجولة 2: عكس القاعدة عند «قمر» وتجاهل «نجمة» 3 مرات. النجاح 5 أو 6 من 6):",
        type: "oral",
        points: 5,
        options: [
          { value: "pass", label: "نجح الطالب (5 أو 6 محاولات صحيحة من 6)" },
          { value: "fail", label: "أقل من 5 محاولات صحيحة" },
        ],
        correct: "pass",
      },
      {
        id: "q12",
        pdfNum: "س 12",
        axis: "axis2",
        axisLabel: "المحور الثاني: الجاهزية اللغوية التقنية (Tech English)",
        prompt:
          'اقرأ الأمر المركب واختر الترتيب الصحيح للتنفيذ: "Click the FOLDER, then click OPEN"',
        type: "mcq",
        points: 5,
        options: [
          { value: "a", label: "نضغط على الصورة ثم نضغط Delete" },
          { value: "b", label: "نضغط على المجلد (Folder) ثم نضغط فتح (Open)" },
          { value: "c", label: "نضغط على فتح (Open) ثم نغلق الجهاز" },
        ],
        correct: "b",
      },
      {
        id: "q19",
        pdfNum: "س 19",
        axis: "axis3",
        axisLabel: "المحور الثالث: أساسيات الكمبيوتر والـ ICT",
        prompt:
          "أثناء حضورك حصة أونلاين (Google Meet / Zoom)، طلب المدرس منك قفل الصوت ثم مشاركة شاشتك. أي أيقونتين تضغط بالترتيب؟",
        type: "mcq",
        points: 5,
        options: [
          { value: "a", label: "أيقونة الكاميرا - ثم إنهاء المكالمة" },
          {
            value: "b",
            label: "أيقونة الميكروفون (Mute) - ثم مشاركة الشاشة (Share Screen)",
          },
          { value: "c", label: "أيقونة رفع اليد - ثم إغلاق المتصفح" },
        ],
        correct: "b",
      },
      {
        id: "q20",
        pdfNum: "س 20",
        axis: "axis3",
        axisLabel: "المحور الثالث: أساسيات الكمبيوتر والـ ICT",
        prompt:
          "في برنامج Microsoft Word، تريد جعل الكلمة عريضة (Bold) وتغيير لونها للأحمر. أي أيقونتين تستخدم؟",
        type: "mcq",
        points: 5,
        visualType: "word_q20",
        options: [
          { value: "a", label: "B وأيقونة لون الخط (A)" },
          { value: "b", label: "I و U" },
          { value: "c", label: "Print و Save" },
        ],
        correct: "a",
      },
      {
        id: "q21",
        pdfNum: "س 21",
        axis: "axis3",
        axisLabel: "المحور الثالث: أساسيات الكمبيوتر والـ ICT",
        prompt: "أجب عن الجزئيتين التاليتين في برامج الأوفيس:",
        type: "office21",
        points: 5,
        correctCol: "B",
        correctRow: "2",
        correctSlideBtn: "New Slide",
      },
      {
        id: "q25",
        pdfNum: "س 25",
        axis: "axis4",
        axisLabel: "المحور الرابع: بوابة البرمجة وسكراتش",
        prompt:
          "هذا الكود يجعل الشخصية تمشي وتلف بزاوية 90 درجة، وتكرر ذلك 4 مرات. ما الشكل الذي سترسمه؟",
        type: "mcq",
        points: 10,
        visualType: "scratch_q25",
        options: [
          { value: "line", label: "خط مستقيم" },
          { value: "square", label: "مربع" },
          { value: "circle", label: "دائرة" },
        ],
        correct: "square",
      },
      {
        id: "q26",
        pdfNum: "س 26",
        axis: "axis4",
        axisLabel: "المحور الرابع: بوابة البرمجة وسكراتش",
        prompt:
          "في لعبة متاهة كتبنا الشرط: ماذا يحدث إذا لمست الشخصية الحائط الأحمر؟",
        type: "mcq",
        points: 10,
        visualType: "scratch_q26",
        options: [
          { value: "a", label: "تفوز باللعبة" },
          { value: "b", label: "ترجع لنقطة البداية (المنتصف)" },
          { value: "c", label: "يتغير لونها للأحمر" },
        ],
        correct: "b",
      },
      {
        id: "q27",
        pdfNum: "س 27",
        axis: "axis4",
        axisLabel: "المحور الرابع: بوابة البرمجة وسكراتش",
        prompt:
          "نريد أن تتحرك القطة لليمين عند الضغط على السهم الأيمن، لكنها ترجع للخلف. الكود المكتوب هو:",
        type: "mcq",
        points: 10,
        visualType: "scratch_q27",
        options: [
          { value: "a", label: "نغير (-10) إلى 10" },
          { value: "b", label: "نغير right arrow إلى space" },
          { value: "c", label: "نحذف الكود بالكامل" },
        ],
        correct: "a",
      },
      {
        id: "q28",
        pdfNum: "س 28",
        axis: "interest",
        axisLabel: "سؤال الميول التخصصية (بدون درجات)",
        prompt:
          "لو ستبدأ مشروعك القادم في Bee Academy، أيهما تحب أكثر؟",
        type: "interest",
        points: 0,
        options: [
          {
            value: "a",
            label: "تصميم ألعاب وتطبيقات ومواقع على الكمبيوتر (Software Track)",
          },
          {
            value: "b",
            label:
              "تركيب دوائر كهربائية وحساسات وصنع روبوت يتحرك (Hardware & Robotics Track)",
          },
        ],
      },
    ],
  },
];

export function getRecommendedTrack({
  axisTotals,
  studentAge,
  studiedScratch,
  interestChoice,
}) {
  const pct1 = (axisTotals.axis1.earned / axisTotals.axis1.max) * 100;
  const pct2 = (axisTotals.axis2.earned / axisTotals.axis2.max) * 100;
  const pct3 = (axisTotals.axis3.earned / axisTotals.axis3.max) * 100;
  const pct4 = (axisTotals.axis4.earned / axisTotals.axis4.max) * 100;
  const ageNum = Number(studentAge);

  if (pct1 < 60 || pct2 < 60 || (ageNum >= 5 && ageNum <= 6 && pct1 < 60)) {
    return {
      trackName: "المستوى التمهيدي (Unplugged CS & Pre-Foundation)",
      reason:
        "أنسب بداية للطالب لتقوية التفكير المنطقي واللغة التقنية والجاهزية الذهنية قبل الدخول في المراحل المتقدمة.",
    };
  }

  if (pct1 >= 60 && pct2 >= 60 && pct3 < 60) {
    return {
      trackName:
        "المسار التأسيسي الكامل (ICT + أساسيات الكمبيوتر والأوفيس ثم Scratch)",
      reason:
        "الطالب يمتلك أساساً منطقياً ولغوياً جيداً ويحتاج لتقوية أساسيات الكمبيوتر والأوفيس ثم الانتقال إلى Scratch.",
    };
  }

  if (pct3 >= 60 && (pct4 < 70 || studiedScratch === "no")) {
    return {
      trackName: "المسار التأسيسي السريع (Scratch / PictoBlox Basics)",
      reason:
        "مناسب للانطلاق السريع في بناء الألعاب والمشروعات البرمجية التفاعلية وتثبيت أساسيات البرمجة.",
    };
  }

  if (pct3 >= 70 && pct4 >= 70) {
    if (interestChoice === "b") {
      return {
        trackName:
          "التخصص المتقدم: مسار الهارد وير والروبوتات (Hardware & Robotics Track)",
        reason:
          "بناءً على تفوق الطالب في المحورين الثالث والرابع وميوله في (س 28) نحو الدوائر والحساسات والروبوتات.",
      };
    }
    return {
      trackName: "التخصص المتقدم: مسار السوفت وير (Software Track)",
      reason:
        "بناءً على تفوق الطالب في المحورين الثالث والرابع وميوله في (س 28) نحو الألعاب والتطبيقات والمواقع.",
    };
  }

  return {
    trackName: "المسار التأسيسي السريع (Scratch / PictoBlox Basics)",
    reason:
      "مناسب لتطوير المهارات البرمجية والمنطقية وتأهيل الطالب للمستويات الأعلى.",
  };
}