import React from 'react'
import { Link } from 'react-router'
export default function Navbar() {
  return (
    <header className='bg-white border-b border-[#dfe6ee]'>
        <div className="max-w-290 mx-auto px-7 min-h-17.5 flex items-center">
            <Link to="/" className='flex items-center gap-2.5'>
                <span className='w-10 h-10 rounded-[9px] bg-[#841d26] text-white flex items-center justify-center text-[19px] font-bold'>
                     र
                </span>
               
           
            <div>
                <h2 className='text-[22px] front-extrabold text-[#841d26] tracking-tight'>
                    राजमुद्रा प्रिंट
                </h2>
                <p className='text-[10px] font-medium tracking-[1.5px] text-[#516176]'>
                     RAJMUDRA PRINT
                </p>
            </div>
             </Link>
        </div>

    </header>
  )
}
