import React, { useMemo, useState } from "react";
import { CATALOG_ITEMS } from "../data/CatalogeData";
import BeeHero3D from "../components/BeeHero3D";
import RevealOnScroll from "../components/RevealOnScroll";

const FONT_STACK = "'Alexandria', 'Sora', sans-serif";

const FILTERS = [
  { key: "all", label: "الكل" },
  { key: "track", label: "المسارات" },
  { key: "workshop", label: "الورش" },
  { key: "course", label: "الكورسات" },
];

function WaveDivider({ fill = "#ffffff", flip = false }) {
  return (
    <div
      className={`pointer-events-none absolute -bottom-px inset-x-0 z-20 leading-none ${
        flip ? "scale-x-[-1]" : ""
      }`}
    >
      <svg
        viewBox="0 0 1440 70"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-8 sm:h-12"
        preserveAspectRatio="none"
      >
        <path
          d="M0 30C320 75 640 -15 960 30C1200 63 1360 45 1440 30V70H0V30Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export default function CoursesPage({
  onOpenPlacementQuiz,
  onSelectItemDetails,
  onSelectItemSubscribe,
}) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [fallbackItem, setFallbackItem] = useState(null);

  const items = Array.isArray(CATALOG_ITEMS) ? CATALOG_ITEMS : [];

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return items;
    return items.filter((item) => item.kind === activeFilter);
  }, [activeFilter, items]);

  const handleSubscribeClick = (item) => {
    if (typeof onSelectItemSubscribe === "function") {
      onSelectItemSubscribe(item);
    } else if (typeof onSelectItemDetails === "function") {
      onSelectItemDetails(item);
    } else {
      setFallbackItem(item);
    }
  };

  return (
    <div
      dir="rtl"
      className="w-full overflow-x-clip bg-white font-['Alexandria',sans-serif] text-black"
    >
      {/* هيرو صفحة الكورسات بعرض الشاشة كامل + موجة سفلية */}
      <div
        className="relative w-full overflow-hidden pt-12 pb-20 md:pt-16 md:pb-24 px-6 md:px-14 text-white shadow-xl"
        style={{
          background:
            "radial-gradient(circle at 80% 15%, rgba(245, 189, 53, 0.16), transparent 42%), radial-gradient(circle at 18% 75%, rgba(67, 137, 216, 0.18), transparent 48%), linear-gradient(135deg, #434f68 0%, #596683 55%, #3d485f 100%)",
          fontFamily: FONT_STACK,
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          {/* العمود الأيمن: العنوان والوصف */}
          <div className="lg:col-span-6 text-right space-y-4">
            <RevealOnScroll y={20} delay={0.05}>
              <h1
                className="text-3xl md:text-5xl font-black leading-tight text-white"
                style={{ fontFamily: FONT_STACK }}
              >
                كل مهارة تدور حول{" "}
                <span style={{ color: "#F5BD35" }}>إبداعك</span>
              </h1>
            </RevealOnScroll>

            <RevealOnScroll y={20} delay={0.15}>
              <p className="text-sm sm:text-base md:text-lg leading-8 text-white/90 max-w-xl font-medium">
                اكتشف مسارات وكورسات وورش البرمجة والذكاء الاصطناعي والروبوتات
                والمنزل الذكي المصممة للأطفال والناشئين بأسلوب عملي يعتمد على
                التجربة وبناء مشروعات حقيقية خطوة بخطوة.
              </p>
            </RevealOnScroll>
          </div>

          {/* العمود الأيسر: مشهد النحلة ثلاثي الأبعاد بدون حواف */}
          <RevealOnScroll
            y={24}
            delay={0.2}
            className="lg:col-span-6 flex items-center justify-center relative select-none"
          >
            <BeeHero3D className="border-0 ring-0 shadow-none bg-transparent" />
          </RevealOnScroll>
        </div>

        <WaveDivider fill="#ffffff" />
      </div>

      {/* باقي محتوى صفحة الكورسات */}
      <section
        id="courses-catalog"
        className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white text-black"
      >
        {/* بوكس زر اختبر نفسك مع دسكريبشن معبر */}
        <RevealOnScroll y={20} delay={0.05}>
          <div
            className="mb-5 rounded-3xl p-5 sm:p-6 shadow-md border-2 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            style={{
              backgroundColor: "#FFF5D9",
              borderColor: "#F5BD35",
            }}
          >
            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-xl font-black text-black">
                مش متأكد تبدأ منين؟ اختبر نفسك في دقائق
              </h2>
              <p className="text-xs sm:text-sm font-semibold leading-relaxed text-black max-w-2xl">
                اختبار تدريجي من السهل إلى الصعب يقيس تفكيرك المنطقي ومهاراتك
                التقنية والبرمجية ويرشح لك المسار أو الكورس الأنسب لمستواك
                وعمرك.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onOpenPlacementQuiz?.()}
                className="w-full md:w-auto rounded-2xl px-7 py-3.5 text-sm sm:text-base font-extrabold text-black shadow-md transition hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: "#F5BD35",
                  border: "2px solid #596683",
                }}
              >
                اختبر نفسك
              </button>
            </div>
          </div>
        </RevealOnScroll>

        {/* شريط الفلاتر: الكل - المسارات - الورش - الكورسات */}
        <RevealOnScroll y={16} delay={0.1}>
          <div
            id="courses-catalog-list"
            className="mb-8 flex flex-wrap items-center gap-2.5 rounded-2xl bg-white p-2.5 shadow-sm border border-[#596683]/25 w-fit"
          >
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setActiveFilter(f.key)}
                  className="rounded-xl px-5 py-2 text-xs sm:text-sm font-extrabold text-black transition cursor-pointer"
                  style={{
                    backgroundColor: isActive ? "#F5BD35" : "transparent",
                    border: isActive
                      ? "2px solid #596683"
                      : "2px solid transparent",
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        {/* شبكة الكروت — تظهر بالتدريج وبسلاسة */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => {
            const theme = item.theme || {};
            const primary = theme.primary || "#F5BD35";
            const softBg = theme.softBg || "#FFF5D9";
            const border = theme.border || "#596683";

            return (
              <RevealOnScroll
                key={`${activeFilter}-${item.id}`}
                delay={Math.min(index * 0.07, 0.42)}
                y={24}
                className="h-full"
              >
                <article
                  className="h-full rounded-3xl bg-white overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between border-2 text-black"
                  style={{ borderColor: border }}
                >
                  <div>
                    <div
                      className="p-5 border-b flex items-center justify-between gap-3"
                      style={{
                        backgroundColor: softBg,
                        borderColor: `${primary}55`,
                      }}
                    >
                      <h2 className="text-lg sm:text-xl font-black leading-snug text-black flex-1">
                        {item.title}
                      </h2>

                      {theme.iconSrc && (
                        <img
                          src={theme.iconSrc}
                          alt={theme.iconAlt || item.title}
                          className="h-12 w-12 rounded-2xl object-cover border-2 bg-white shrink-0"
                          style={{ borderColor: primary }}
                        />
                      )}
                    </div>

                    <div className="p-5 space-y-3">
                      <p className="text-sm font-bold leading-relaxed text-black">
                        {item.shortDesc}
                      </p>
                      <p className="text-xs sm:text-sm leading-relaxed text-black">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2">
                    <div
                      className="rounded-2xl p-3.5 mb-4 border"
                      style={{
                        backgroundColor: softBg,
                        borderColor: `${primary}66`,
                      }}
                    >
                      <div className="text-base sm:text-lg font-black text-black">
                        {item.priceText}
                      </div>
                      {item.subPriceText && (
                        <div className="text-xs font-bold text-black mt-1">
                          {item.subPriceText}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSubscribeClick(item)}
                      className="w-full rounded-xl py-2.5 px-4 text-xs sm:text-sm font-extrabold text-white transition hover:opacity-90 cursor-pointer border border-[#596683]/30"
                      style={{ backgroundColor: primary }}
                    >
                      اشترك الآن
                    </button>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* مودال احتياطي للتفاصيل في حال لم يتم تمرير onSelectItemDetails */}
        {fallbackItem && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 border-2 border-[#596683] text-black space-y-4 shadow-2xl">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-black text-black">
                  {fallbackItem.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setFallbackItem(null)}
                  className="rounded-lg px-2.5 py-1 text-sm font-black bg-[#F5BD35] text-black cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <p className="text-sm font-semibold leading-relaxed text-black">
                {fallbackItem.description}
              </p>
              {fallbackItem.scheduleNote && (
                <p className="text-xs font-bold rounded-xl bg-[#FFF5D9] p-3 text-black">
                  {fallbackItem.scheduleNote}
                </p>
              )}
              <div className="font-black text-base text-black">
                {fallbackItem.priceText}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}