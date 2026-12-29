import React from 'react'
import {ArrowRight} from "lucide-react"
import {Link} from "react-router"
export default function EpaperHeader() {
  return (
   <section className="border-t-2 border-[#14263d] pt-5">
        <div className='flex flex-wrap items-center justify-between gap-3'>
            <h2 className='text-3xl font-bold text-[#14263d]'>E-Newspaper archive</h2>
            <Link 
            to={'/news'}
            className='flex items-center gap-2 text-sm text-[#14263d] hover:underline'
            >

            back to news
            <ArrowRight size={16} />
            </Link>
        </div>  
        <p className='text-sm mt-5 text-[#62748b]'> No real newspaper PDFs have been supplied.
        The edition below is a sample layout only.</p>


   </section>
  )
}
