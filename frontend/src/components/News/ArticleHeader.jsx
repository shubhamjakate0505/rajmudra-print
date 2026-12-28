import { CalendarDays, Clock, User } from 'lucide-react'
import React from 'react'
import Sharebuttons from './Sharebuttons'

export default function ArticleHeader({article}) {
  return (
    <header className='border-b border-[#c5d0dd] pb-5'>
        <span className='inline-block bg-[#a61624] text-white text-[11px] font-bold px-3 py-1 rounded uppercase'>
            {article.category}
            
        </span>

        <h1 className='text-3xl md:text-4xl font-bold text-[#14263d] leading-tight mt-3'>{article.title}</h1>
        <h1 className='text-xl text-[#62748b] mt-2'> पुण्यात सार्वजनिक वाहतूक सेवेला नवे बळ</h1>

        <div className='flex flex-wrap items-center gap-4 text-[13px] text-[#62748b] mt-3'>

            <span className='flex items-center gap-2'>
                <User size={16}/>
                Rajmudra News Desk
            </span>
            
            <span className='flex items-center gap-2'>
                <CalendarDays size={16}/>
                 28 Dec 2026
            </span>
            <span className='flex items-center gap-2'>
                <Clock size={16}/>
                4 min read
            </span>
            <div className="md:ml-auto">
  <Sharebuttons />
</div>
        
        </div>

    </header>
  )
}
