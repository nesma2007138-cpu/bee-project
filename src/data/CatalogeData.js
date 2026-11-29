import puzzelIcon from "../assets/Icon/puzzel.jpg";
import bookIcon from "../assets/Icon/Book.jpg";
import programmingIcon from "../assets/Icon/programming.jpg";
import roboticsIcon from "../assets/Icon/robtics.jpg";
import mainIcon from "../assets/Icon/Main.jpg";
import ictIcon from "../assets/Icon/Ict.jpg";
import smartHomeIcon from "../assets/Icon/smartHome.jpg";

export const CATALOG_ITEMS = [
  {
    id: "pre-reader",
    kind: "course",
    badge: "أقل من 8 سنوات",
    title: "كورس ما قبل البرمجة (Pre-Reader)",
    shortDesc:
      "تأسيس التفكير المنطقي ومبادئ ما قبل البرمجة بأسلوب شيق وممتع مناسب للأطفال الصغار.",
    description:
      "أنشطة تمهيدية وتفاعلية لتنمية مهارات التفكير المنطقي، حل المشكلات، والجاهزية الرقمية قبل الدخول إلى البرمجة المرئية.",
    priceText: "500 جنيه / شهرياً",
    subPriceText: "حصة أسبوعية (ساعتان)",
    scheduleNote:
      "نظام الدراسة: حصة واحدة أسبوعياً (مدتها ساعتان) مع مجلد سحابي خاص لكل طالب.",
    theme: {
      primary: "#F5BD35",
      softBg: "#FFF5D9",
      border: "#F5BD35",
      iconSrc: puzzelIcon,
      iconAlt: "أيقونة كورس ما قبل البرمجة",
    },
  },
  {
    id: "foundation-track",
    kind: "track",
    badge: "إجباري قبل التخصص • المدة 3 أشهر",
    title: "المسار التأسيسي (Foundation Track)",
    shortDesc:
      "أساسيات علوم الحاسب (Computer Science) والبرمجة بالبلوكات باستخدام Scratch وبناء مشاريع عملية.",
    description:
      "تأسيس الطالب في مهارات الكمبيوتر ومبادئ البرمجة خطوة بخطوة عبر تطبيقات ومشروعات عملية قبل التخصص.",
    priceText: "عرض الباقة: 1,600 جنيه (للـ 3 أشهر)",
    subPriceText: "أو شهرياً: 600 ج أول شهرين و700 ج الشهر الثالث",
    scheduleNote:
      "حصة أسبوعية (ساعتان) مع متابعة دورية للمشاريع والتقييم مع ولي الأمر.",
    theme: {
      primary: "#4389D8",
      softBg: "#EAF3FC",
      border: "#4389D8",
      iconSrc: bookIcon,
      iconAlt: "أيقونة المسار التأسيسي",
    },
  },
  {
    id: "software-track",
    kind: "track",
    badge: "مسار تخصصي",
    title: "مسار السوفت وير المتقدم (Software)",
    shortDesc:
      "تطوير تطبيقات الموبايل والويب، تصميم المواقع، الذكاء الاصطناعي، وPython.",
    description:
      "تعلم البرمجة وتطبيقاتها مثل Python والموضوعات المرتبطة بالذكاء الاصطناعي وبناء مشروعات برمجية وتطبيقية.",
    priceText: "800 جنيه / شهرياً",
    subPriceText: "حصة أسبوعية (ساعتان)",
    scheduleNote:
      "مناسب للطلاب بعد إتمام التأسيس أو من يمتلكون أساساً برمجياً مناسباً.",
    theme: {
      primary: "#7957C8",
      softBg: "#F1EBFA",
      border: "#7957C8",
      iconSrc: programmingIcon,
      iconAlt: "أيقونة مسار السوفت وير المتقدم",
    },
  },
  {
    id: "robotics-track",
    kind: "track",
    badge: "مسار تخصصي",
    title: "مسار الهارد وير والروبوتات (Robotics)",
    shortDesc:
      "الدوائر الإلكترونية، الحساسات، والمواتير، برمجة Arduino وESP32 وبناء الروبوتات وتأهيل للمسابقات.",
    description:
      "التعرف على الإلكترونيات والروبوتكس وتنفيذ مشروعات عملية وتجارب إلكترونية والتحكم في الروبوتات.",
    priceText: "800 جنيه / شهرياً (التراك الأول)",
    subPriceText:
      "530 جنيه في عرض الـ 500 ج • الأدوات 2,200 ج ومتاح تقسيط لتصبح ملك الطالب",
    scheduleNote: "تطبيق عملي مباشر على الدوائر الإلكترونية والروبوتات.",
    theme: {
      primary: "#16A6A0",
      softBg: "#E4F6F3",
      border: "#16A6A0",
      iconSrc: roboticsIcon,
      iconAlt: "أيقونة مسار الهارد وير والروبوتات",
    },
  },
  {
    id: "baccalaureate-ai",
    kind: "course",
    badge: "المرحلة الثانوية",
    title: "برمجة وذكاء اصطناعي (نظام البكالوريا)",
    shortDesc:
      "منهج وتطبيق عملي لمنهج مادة البرمجة والذكاء الاصطناعي لطلاب الصف الأول الثانوي نظام البكالوريا.",
    description:
      "شرح تطبيقي مبسط ومتكامل لمفاهيم البرمجة والذكاء الاصطناعي المقررة ضمن نظام البكالوريا.",
    priceText: "300 جنيه / شهرياً",
    subPriceText: "مجموعات أسبوعية منتظمة",
    scheduleNote: "متابعة مستمرة وتطبيق عملي للموضوعات المقررة.",
    theme: {
      primary: "#5966C9",
      softBg: "#ECEEFC",
      border: "#5966C9",
      iconSrc: mainIcon,
      iconAlt: "أيقونة برمجة وذكاء اصطناعي نظام البكالوريا",
    },
  },
  {
    id: "international-ict",
    kind: "course",
    badge: "مدارس النيل / إنترناشونال / Private",
    title: "منهج مادة ICT لمدارس الإنترناشونال",
    shortDesc:
      "تأسيس ومتابعة منهج ICT المخصص لمدارس النيل والمدارس الدولية بنظام المجموعات الفردية.",
    description:
      "دعم أكاديمي وتطبيقي متخصص لمنهج ICT لطلاب المدارس الدولية ومدارس النيل بنظام مجموعات فردية.",
    priceText: "1,000 جنيه للطالب",
    subPriceText: "نظام مجموعة فردية (Private)",
    scheduleNote: "تنسيق مرن حسب جدول الطالب ومتطلبات المنهج.",
    theme: {
      primary: "#39966B",
      softBg: "#E9F5ED",
      border: "#39966B",
      iconSrc: ictIcon,
      iconAlt: "أيقونة منهج مادة ICT",
    },
  },
  {
    id: "smart-home-workshop",
    kind: "workshop",
    badge: "ورشة مكثفة • المدة 4 أيام",
    title: "ورشة / معسكر المنزل الذكي (Smart Home)",
    shortDesc:
      "ورشة عملية مكثفة لتصميم وبناء وبرمجة ماكيت منزل ذكي متكامل بالحساسات والإضاءة الذكية.",
    description:
      "تجربة عملية مكثفة على مدار 4 أيام يبني فيها المشارك نموذج منزل ذكي ويعمل على حساسات التحكم والإضاءة.",
    priceText: "500 جنيه للفرد",
    subPriceText: "خصم الأخوات 450 جنيه للفرد • المدة 4 أيام تدريبية",
    scheduleNote: "معسكر عملي قصير ومكثف مناسب للورش والأنشطة التطبيقية.",
    theme: {
      primary: "#F47B35",
      softBg: "#FFF0E6",
      border: "#F47B35",
      iconSrc: smartHomeIcon,
      iconAlt: "أيقونة ورشة المنزل الذكي",
    },
  },
];