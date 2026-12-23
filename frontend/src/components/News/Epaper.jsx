import React from 'react'
import { Link } from 'react-router'
import newsimage from '../../assets/news.svg'

export default function Epaper() {
  return (
    <section className='flex flex-col sm:flex-row items-center gap-6 bg-[#edf3fa] border border-[#dde5ef] rounded-[10px] p-6'>
        <div className='w-40 shrink-0 bg-white border border-[#dde5ef] shadow-sm p-3'>
            <h3 className='text-lg font-bold text-center text-[#14263d]'>राजमुद्रा प्रिंट</h3>
            <img src={newsimage} alt="" className='w-full aspect-video object-cover mt-2' />
            <div className='space-y-1 mt-2'>
                <div className="h-1 bg-slate-300"></div>
                <div className="h-1 bg-slate-300"></div>
                <div className="h-1 bg-slate-300"></div>
            </div>
        </div> 

        {/* //content */}

        <div>
            <span className="text-[11px] font-bold tracking-widest text-[#194d93]">
            Digital Edition
            </span>
            <h3 className="text-2xl font-bold
                    text-[#14263d] my-2"> Read the E-Newspaper</h3>
            <p className="text-sm text-[#627185] mb-4">Browse newspaper editions by date.</p>
           <Link
           to="/epaper"
           className="inline-block bg-[#244d86]
                    text-white text-sm font-bold
                    px-4 py-2.5 rounded-lg hover:bg-[#194d93]"
           >
            Open archive
           </Link>
        </div>


    </section>
  )
}
