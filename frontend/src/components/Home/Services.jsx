import React from "react";
import ServicesCard from "./ServicesCard";
import { useLanguage } from "../../hooks/useLanguage";

import newsImage from "../../assets/news.svg";
import idCardImage from "../../assets/id-card.svg";
import competitionImage from "../../assets/competitions.svg";

const services = [
    {
        id: "news",
        translationKey: "services.news",
        image: newsImage,
        path: "/news",
        background: "bg-[#edf3ff]",
        textColor: "text-[#2563eb]",
        buttonColor: "bg-[#2563eb] hover:bg-blue-700"
    },
    {
        id: "id-cards",
        translationKey: "services.idCards",
        image: idCardImage,
        path: "/id-cards",
        background: "bg-[#e8f5ef]",
        textColor: "text-[#047857]",
        buttonColor: "bg-[#047857] hover:bg-emerald-800"
    },
    {
        id: "competitions",
        translationKey: "services.competitions",
        image: competitionImage,
        path: "/competitions",
        background: "bg-[#fff1dc]",
        textColor: "text-[#a64b08]",
        buttonColor: "bg-[#a64b08] hover:bg-amber-800"
    }
];

export default function Services() {

    const { language, t } = useLanguage();

    return (
        <section
            aria-labelledby="services-heading"
            className="max-w-290 mx-auto px-4 sm:px-7 pb-8"
        >

            {/* Section Heading */}

            <div className="flex items-center justify-between gap-3 mb-4">

                <h2
                    id="services-heading"
                    className="text-[13px] font-bold tracking-widest text-[#40536a]"
                >
                    {language === "both"
                        ? t("services.heading", "en")
                        : t("services.heading")
                    }

                    {language === "both" && (
                        <span
                            lang="mr"
                            className="ml-2 text-xs font-semibold tracking-normal"
                        >
                            {t("services.heading", "mr")}
                        </span>
                    )}
                </h2>

                <span className="hidden md:block text-xs text-[#66778b]">
                    {t("services.subtitle")}
                </span>

            </div>

            {/* Service Cards */}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {services.map((service) => (

                    <ServicesCard
                        key={service.id}
                        service={{
                            ...service,

                            title: language === "both"
                                ? t(`${service.translationKey}.title`, "en")
                                : t(`${service.translationKey}.title`),

                            marathi: language === "both"
                                ? t(`${service.translationKey}.title`, "mr")
                                : "",

                            tag: t(`${service.translationKey}.tag`),

                            description: t(`${service.translationKey}.description`),

                            buttonText: t(`${service.translationKey}.button`)
                        }}
                    />

                ))}

            </div>

        </section>
    );
}