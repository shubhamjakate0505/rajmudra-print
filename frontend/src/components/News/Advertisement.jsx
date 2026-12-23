import React from 'react'
import { Link } from 'react-router'

export default function Advertisement() {
  return (
    <div className="bg-[#f2f4f7] border border-dashed
            border-[#c5d0dd] rounded-lg p-5 text-center">
        <span className="text-[10px] tracking-widest
                text-[#64748b]">
            ADVERTISEMENT SPACE · DEMO
        </span>

        <h3
        className='text-[19px] font-bold text-[#14263d] py-2'
        >Reach your local audience</h3>

        <p className="text-[13px] text-[#627185] mb-3"> Reserved for approved advertisements.</p>

         <Link
                to="/advertise"
                className="text-sm font-bold
                text-[#194d93] hover:underline"
            >
                Advertise with us →
            </Link>
    </div>
  )
}
