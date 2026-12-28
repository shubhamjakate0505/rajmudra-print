import React from 'react'
import NewsCard from './NewsCard'

export default function RelatedNews({articles=[]}) {
  return (
   <section className='mt-10 border-t border-[#c5d0dd] pt-6'>
    <h2 className="text-2xl font-bold text-[#14263d] mb-5"> Related News</h2>
 
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
        
        {
            articles.slice(0,3).map((item)=>(
                <NewsCard key={item.id} article={item}/>
            )

            )
        }

    </div>

   </section>
  )
}
