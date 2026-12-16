import { Megaphone ,ArrowRight } from 'lucide-react'
import {Link} from "react-router"
import React from 'react'

export default function Advertise() {
  return (
    <section className='max-w-290 mx-auto  px-4 sm:px-7 pb-7'>
    <div className='flex flex-wrap lg:flex-nowrap items-center gap-3 lg:gap-6 bg-white border border-[#dce5ef]
    rounded-[14px] p-5 lg:p-6'>
      <div
      className="w-12 h-12
                    lg:w-20 lg:h-20
                    shrink-0 rounded-[13px]
                    bg-[#edf2f8] text-[#14263d]
                    flex items-center justify-center">
        <Megaphone size={18}/>
      </div>

      <div className='flex-1 min-w-0'>
        <p className='text-[11px] font-bold tracking-[1.6px] text-[#516176] mb-1.75'>Advertise with us</p>
        <h2
        
        className="text-[21px] lg:text-[24px]
                        font-bold tracking-tight
                        leading-tight text-[#14263d]"
        >Grow your Business with us </h2>
        <p
        lang='mr'
        className="text-[15px] font-semibold
                            text-[#516176] mt-1"
        >तुमच्या व्यवसायाला द्या नवी ओळख.</p>
        <p className="text-[13px] text-[#516176] mt-2">Newspaper, digital and social media promotions.</p>
      </div>

      <Link
      to="/advertise"
      className="w-full lg:w-auto shrink-0
                        flex items-center justify-center gap-3
                        bg-[#14263d] hover:bg-[#243b55]
                        text-white text-sm font-semibold
                        px-4 py-3 rounded-lg
                        transition-colors"
                
      >Explore advertising<span><ArrowRight size={17}/></span></Link>
    </div>

    </section>
  )
}
