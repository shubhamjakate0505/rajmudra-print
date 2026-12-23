import React from 'react'

export default function LeadStory({article}) {
  return (
   <article>
        <img src={article.image} alt={article.title} 
        className='w-full aspect-16/10 object-cover rounded-md'
        />

        <span className='block mt-2 text-[11px] font-extrabold tracking-wide text-[#194d93]'>
             LEAD STORY · SAMPLE
        </span>
        
        <h2
        className="font-serif font-bold
                text-[30px] lg:text-[36px]
                leading-tight text-[#14263d] my-2"
        >
            {article.title}
        </h2>
        <p className="text-sm text-[#526175] leading-relaxed">
            {article.description}
        </p>
        <span className="block mt-3 text-xs text-[#627185]">Editorial preview</span>
   </article>
  )
}
