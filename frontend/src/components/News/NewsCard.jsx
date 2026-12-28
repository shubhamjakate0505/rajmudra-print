import React from 'react'
import { Link } from 'react-router'

export default function NewsCard({ article }) {
  return (
   <Link to={`/news/${article.id}`} className='block'>
    <article className='bg-white border border-[#dde5ef] rounded-[9px] overflow-hidden p-4'>
      <img src={article.image}
        className='w-full aspect-video object-cover'
        alt="related img" />
      <span
        className='text-xs font-bold uppercase text-[#194d93]'
      >{article.category}
      </span>
      <h3 className="text-[19px] font-bold text-[#14263d] mt-2"> {article.title}</h3>
      <p className="text-sm text-[#526175] mt-2">{article.description}</p>
    </article>
   
   
   </Link>
  )
}
