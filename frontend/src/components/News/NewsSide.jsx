import React from 'react'
import Advertisement from './Advertisement'

export default function NewsSide({articles}) {
  return (
  <aside className='lg:border lg:border-[#dde5ef] lg:pl-5'>
    <h2 className='text-lg font-bold text-[#14263d] mb-4'>Explore more</h2>

    {
        articles.map((article,index)=>(
            <div
            key={article.id}
            className='grid grid-cols-[28px_1fr] gap-2 py-3 border-t border-[#dde5ef]'
            >
                <span
                className="text-2xl font-bold text-[#95abc6]"
                >{String(index+1).padStart(2,"0")}</span>
                <h3
                className="text-[15px] font-bold text-[#14263d]"
                >{article.title}</h3>
            </div>
        ))
    }
    <div className='mt-5'>
        <Advertisement/>
    </div>
  </aside>
  )
}
