import React from 'react'

import competitionImage from "../../assets/competitions.svg"
import { ArrowRight, CalendarDays, GraduationCap } from 'lucide-react';
import { Link } from 'react-router';
const featuredEvent = {
    id: "drawing-2027",
    title: "State-level drawing competition",
    marathi: "राज्यस्तरीय चित्रकला स्पर्धा",
    date: "2027-01-11",
    expiresAt: "2027-01-11T23:59:59+05:30",
    eligibility: "Class 1–10",
    image: competitionImage,
    path: "/competitions/drawing-2027"
};

export default function FeatureEvent() {

    const isExpired =
        new Date() > new Date(featuredEvent.expiresAt);
    if (isExpired) return null;
    return (
        <section className='max-w-290 mx-auto px-4 sm:px-7'>

            <div
                className='flex flex-wrap lg:flex-nowrap
                items-center gap-3 lg:gap-5
                bg-[#fff8ed] border border-[#e9d1ad]
                rounded-[14px] p-3.5 lg:px-5 lg:py-4'
            >
                <div className="w-16.5 h-17.5
                    lg:w-23.5 lg:h-22
                    shrink-0 rounded-[10px]
                    bg-[#fff0d9] overflow-hidden
                    flex items-center justify-center">
                    <img src={featuredEvent.image} alt="" className='w-39 lg:w-47.5 max-w-none' />
                </div>

                {/* event Information */}
                <div className='flex-1 min-w-0'>
                    <p className='text-[11px] font-blod tracking-widest text-[#98500d] mb-1.5'> FEATURED EVENT</p>

                    <h2 className="text-lg lg:text-[22px]
                        font-bold leading-tight text-[#14263d]">
                        {featuredEvent.title}
                    </h2>

                    <p lang='mr'
                        className="text-sm text-[#744718] mt-1">
                        {featuredEvent.marathi}
                    </p>


                    <div className="flex flex-wrap
                        items-center gap-2 lg:gap-3.5
                        text-xs text-[#765e40] mt-2">

                        <span className='flex items-center gap-1.5'>
                            <CalendarDays size={14} />
                            <time datetime={featuredEvent.date}>
                                {
                                    new Date(featuredEvent.date)
                                        .toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric",
                                            timeZone: "Asia/Kolkata"
                                        })
                                }
                            </time>
                        </span>

                        <span className='flex items-center gap-1.5'>
                            <GraduationCap size={15} />
                            {featuredEvent.eligibility}
                        </span>
                    </div>
                </div>
                <Link
                    to={featuredEvent.path}
                    className="w-full lg:w-auto
                    flex items-center justify-center gap-3
                    bg-[#a64b08] hover:bg-amber-800
                    text-white font-semibold text-sm
                    px-4 py-3 rounded-lg
                    transition-colors shrink-0"
                >
                    View event &amp; register
                    <ArrowRight size={17} />
                </Link>
            </div>



        </section>
    )
}
