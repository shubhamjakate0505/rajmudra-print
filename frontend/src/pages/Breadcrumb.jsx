import { ChevronDown, ChevronRight, ChevronsDown } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

export default function Breadcrumb() {
  return (
   <nav
   aria-label="Breadcrumb"
   className='flex items-center gap-2 text-sm mb-6'
   >
    <Link
    to="/"
    className='text-[#62748b] hover:text-[#14263d]'
    >
        Home
    </Link>
    <ChevronRight size={14} className="text-[#94a3b8]" />

    <Link
    to="/news"
    className='text-[#62748b] hover:text-[#14263d]'
    >
        News
    </Link>
      <ChevronRight size={14} className="text-[#94a3b8]" />
      <span className='font-semibold'>
        Local updates
      </span>
   </nav>
  )
}
