import React from 'react'
import newsImage from "../../assets/news.svg"
import { ArrowRight } from 'lucide-react'
export default function NewspaperCard() {
  return (
  <article className='flex flex-col sm:flex-row items-center gap-6 bg-white border border-[#dfe5ea] rounded-lg p-5'>

        {/* Newspaper  */}
        <div className='w-36 sm:44 shrink-0'>
            <img src={newsImage} alt="rajmudra Print" 
            className='w-full object-contain'
            />

        </div>

          {/* Newspaper Information */}

        <div className='flex-1'>
            <span className='text-xs font-bold uppercase tracking-wide text-[#244d86]'>
                sample Edition
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold
                    text-[#14263d] mt-4">
                8 December 2026
            </h2>
            <p className="text-sm text-[#62748b] mt-4">
                Two-page reader demonstration ·
                    Not an official edition
            </p>

            <button className="inline-flex items-center gap-2
                    bg-[#244d86] text-white font-semibold
                    rounded-lg px-5 py-3 mt-3 cursor-pointer">
                  Read sample
                  <ArrowRight size={18}/>
            </button>

        </div>

  </article>
  )
}
