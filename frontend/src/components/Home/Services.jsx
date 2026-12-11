import React from 'react'
import ServicesCard from './ServicesCard';
import newsImage from '../../assets/news.svg'
import idCardImage from '../../assets/id-card.svg'
import competitionImage from '../../assets/competitions.svg'


const services = [
    {
        id: "news",
        title: "Daily News",
        marathi: "ताज्या बातम्या",
        tag: "MEDIA",
        description: "Local stories, regional updates and digital newspaper editions.",
        image: newsImage,
        path: "/news",
        buttonText: "Read News",
        background: "bg-[#edf3ff]",
        textColor: "text-[#2563eb]",
        buttonColor: "bg-[#2563eb] hover:bg-blue-700"
    },
    {
        id: "id-cards",
        title: "ID Card Services",
        marathi: "ओळखपत्र सेवा",
        tag: "PRINTING",
        description: "Custom designs and bulk orders for schools, colleges and businesses.",
        image: idCardImage,
        path: "/id-cards",
        buttonText: "View Designs",
        background: "bg-[#e8f5ef]",
        textColor: "text-[#047857]",
        buttonColor: "bg-[#047857] hover:bg-emerald-800"
    },
    {
        id: "competitions",
        title: "Competitions",
        marathi: "शैक्षणिक स्पर्धा",
        tag: "EDUCATION",
        description: "Discover upcoming events, register and explore past achievements.",
        image: competitionImage,
        path: "/competitions",
        buttonText: "Explore Events",
        background: "bg-[#fff1dc]",
        textColor: "text-[#a64b08]",
        buttonColor: "bg-[#a64b08] hover:bg-amber-800"
    }
];

export default function Services() {
    return (
        <section
            aria-labelledby="services-heading"
            className='max-w-290 mx-auto px-4 sm:px-7 pb-8'
        >

            {/* section haeding */}
            <div className="flex items-center justify-between gap-3 mb-4">
                <h2
                id="services-heading"
                className="text-[13px] font-bold tracking-widest text-[#40536a]"
                >Explore our Services
                    <span
                    lang='mr'
                    className="ml-2 text-xs font-semibold tracking-normal"
                    >आमच्या सेवा</span>
                </h2>
                <span className="hidden md:block text-xs text-[#66778b]">
                    Choose your destination
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {
                    services.map((service) => (
                        <ServicesCard
                            key={service.id}
                            service={service}
                        />
                    ))
                }
            </div>


        </section>


    )
}
