import { ArrowRight, ArrowUpRight } from 'lucide-react';
import React from 'react'
import { Link } from "react-router";
const phoneNumber = "";
const whatsappNumber = "";
export default function Contact() {

    return (
        <section
            id='contact'
            className='max-w-290 mx-auto px-4 sm:px-7 pb-7 scroll-mt-24'>
            <div
                className='flex flex-col md:flex-row  md:items-center justify-between gap-6 bg-[#eaf6ef] border border-[#cde3d6]
    rounded-[14px] p-6  md:px-7.5 md:7.65'
            >
                <div className='flex-1'>
                    <p className='text-[11px]  font-bold tracking-[1.6px] text-[#047857] mb-2'>Get in touch</p>
                    <h2 className='text-[25px] md:text-[29px] font-bold tracking-tight  text-[#14263d]'>Let's work together.</h2>
                    <p
                        lang='mr'
                        className="text-lg font-semibold
                            text-[#516176] mt-1"

                    >आजच आमच्याशी संपर्क साधा.</p>
                    <p className="text-[13px] text-[#516176] mt-2">Tell us what you need. We'll help you find the right service.</p>
                </div>
                <div className='flex flex-wrap gap-3 md:justify-end md:max-w-66'>

                    <button
                    type='button'
                    disabled={!whatsappNumber}
                    onClick={()=>{
                        window.open(
                            `https://wa.me/${whatsappNumber}`,
                            "_blank",
                            "noopener,noreferrer"
                        )
                    }}

                        className="flex items-center gap-2
                            bg-[#047857] text-white
                            hover:bg-emerald-800 px-4 py-3
                            rounded-lg font-semibold text-sm
                            cursor-pointer transition-colors
                            disabled:cursor-not-allowed"
                    > Whatsapp
                     <ArrowUpRight size={16} />
                    </button>
                    <button
                        type='button'
                         disabled={!phoneNumber}
                         onClick={() => {
                            window.location.href =
                                `tel:${phoneNumber}`;
                        }}
                        className="bg-white px-4 py-3
                            rounded-lg border border-[#b8cfc4]
                            text-[#145a42] text-sm font-semibold
                            hover:bg-emerald-50 cursor-pointer
                            transition-colors
                            disabled:cursor-not-allowed"
                    >Call us</button>
                    <Link
                        className="flex items-center
                            md:justify-end gap-1 w-full
                            text-xs text-[#145a42] underline"
                    > Request an ID card quote
                     <ArrowRight size={13} />
                    </Link>
                </div>
            </div>

        </section>
    )
}
