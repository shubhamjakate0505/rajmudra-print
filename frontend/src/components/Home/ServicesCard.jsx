import { ArrowBigDown, ArrowRight } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'
export default function ServicesCard({ service }) {
  return (
    <article className="bg-white border border-[#dce5ef]
    rounded-[14px] overflow-hidden
    grid grid-cols-[100px_minmax(0,1fr)]
    lg:flex lg:flex-col
    shadow-sm transition-all duration-200
    lg:hover:-translate-y-1 hover:shadow-lg">
      <div
        className={`relative min-h-40 lg:min-h-0
        lg:h-33 flex items-center justify-center
        overflow-hidden ${service.background}`}
      >
        <span
          className={`absolute z-10 top-3 left-2
        lg:left-3 text-[8px] lg:text-[10px]
        font-extrabold tracking-wide ${service.textColor}`}
        >{service.tag}</span>
        <img src={service.image} alt=""
          className="w-44 max-w-none h-full object-contain
        lg:w-full lg:max-w-full"
        />
      </div>

      {/* card cantain */}
      <div className='p-5 lg:p-5 flex flex-col flex-1 min-w-0'>
        <h3
          className='text-[21px] lg:text-[25px] font-bold tracking-tight text-[#14263d]'
        >{service.title}</h3>

        <span
          lang='mr'

          className={`text-[13px] lg:text-[15px]
        font-semibold mt-1 ${service.textColor}`}
        >{service.marathi}</span>
        <p
          className="text-xs lg:text-sm text-[#526276]
    leading-relaxed mt-2 lg:mt-3
    mb-3 lg:mb-4 flex-1"
        > {service.description}</p>
        <Link
          to={service.path}
          className={`flex items-center justify-between
        px-3 py-2.5 lg:px-4 lg:py-3
        rounded-lg text-white
        text-xs lg:text-sm font-bold
        transition-colors ${service.buttonColor}`}
        >
          {service.buttonText}
          <ArrowRight size={18} />
        </Link>
      </div>
    </article>
  )
}
