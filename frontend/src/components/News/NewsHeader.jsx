import { ArrowLeft, Newspaper, Play } from 'lucide-react'
import { Link } from 'react-router'
import React from 'react'

export default function NewsHeader() {
    return (
        <header>
            <Link
                to="/"
                className='inline-flex items-center gap-1.5 text-xs font-bold text-[#64748b]'>
                <ArrowLeft size={13} />
                All Rajmudra Print services
            </Link>

            {/* //news masthead */}
            <div className='flex flex-col md:flex-row md:items-end justify-between gap-5  pt-4 pb-5 border-b-[3px] border-[#14263d]'>


                {/* left */}
                <div>
                    <span className='text-[11px] font-extrabold tracking-[1.8px] text-[#194d93] uppercase'>
                        Regional Digital News
                    </span>
                    <h1
                        lang='mr'
                        className='text-[39px] md:text-[clamp(36px,6vw,72px)] font-serif font-bold leading-[1.15] tracking-[-2px] text-[#14263d] my-2'
                    >राजमुद्रा प्रिंट</h1>
                    <p>
                        <span className='text-[13px] text-[#627185] mt-2'> बातम्या आणि आपल्या परिसरातील घडामोडी</span>
                        {"."}
                        News & community stories
                    </p>

                </div>

                {/* Right Content */}   
                <div className='shrink-0'>
                <div className='flex items-center gap-2'>

                    <Link
                    to="/epaper"
                    className='flex items-center gap-1.5 bg-white border border-[#dde5ef] rounded-md px-4.5 py-3.5
                    text-[13px] font-bold text-[#14263d]  hover:bg-[#eaf1fb]'
                    >   
                    <Newspaper size={15}/>  
                        E-paper
                    </Link>
                    <Link
                    className='flex items-center gap-1.5 bg-white border border-[#dde5ef] rounded-md px-4.5 py-3.5
                    text-[13px] font-bold text-[#14263d]  hover:bg-[#eaf1fb]'
                    >
                        <Play size={15}/>
                        videos
                    </Link>
                </div>

                <p
                className='mt-2 text-[13px] text-[#627185]'
                >Editorial design preview</p>
            </div>





            </div>
            

            
        </header>
    )
}
