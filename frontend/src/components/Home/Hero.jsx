import { useLanguage } from "../../hooks/useLanguage";

export default function Hero() {
    const { language, t } = useLanguage();

    return (
        <section className="bg-[#f8fafc]">
            <div className="max-w-290 mx-auto px-4 sm:px-7 pt-7 pb-6 md:pt-10 md:pb-8 text-center">

                {/* Overline */}
                <div className="inline-flex items-center gap-2">
                    <span className="w-5 h-px bg-[#9aacc2]" />

                    <span className="text-[11px] font-bold tracking-[2.2px] text-[#41536a]">
                        {t("hero.overline", "en")}
                    </span>

                    <span className="w-5 h-px bg-[#9aacc2]" />
                </div>

                {/* Main Heading */}
                <h1 className="text-[37px] md:text-[clamp(37px,4.6vw,59px)] font-extrabold leading-[1.07] tracking-tight text-[#14263d] my-3">
                    {t("hero.heading1", "en")}
                    <br />
                    {t("hero.heading2", "en")}
                </h1>

                {/* Tagline */}
                <p
                    lang={language === "en" ? "en" : "mr"}
                    className="text-[15px] md:text-[19px] font-semibold text-[#344c67] my-2"
                >
                    {t("hero.tagline", "mr")}
                </p>

                {/* Description */}
                <p className="max-w-152.5 mx-auto text-[13px] md:text-[15px] leading-relaxed text-[#516176]">
                    {t("hero.description", "en")}
                </p>

            </div>
        </section>
    );
}