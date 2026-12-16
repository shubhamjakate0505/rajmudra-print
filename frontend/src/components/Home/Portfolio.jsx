import React from 'react'
import {Link} from "react-router"
import idCardImage from "../../assets/id-card.svg";
import competitionImage from "../../assets/competitions.svg"
import {ArrowRight, Megaphone} from "lucide-react"
const portfolioData = [
  {
    id: 1,
    title: "ID Card Projects",
    marathi: "ओळखपत्र प्रकल्प",
    description: "Design samples",
    image: idCardImage,
    path: "/id-cards",
    bgColor: "bg-[#eaf5f3]",
  },
  {
    id: 2,
    title: "Previous Competitions",
    marathi: "मागील स्पर्धा",
    description: "Event archive preview",
    image: competitionImage,
    path: "/competitions?tab=Previous%20events",
    bgColor: "bg-[#fff5e5]",
  },
  {
    id: 3,
    title: "Advertising Work",
    marathi: "जाहिरात सेवा",
    description: "Promotional services",
    image: null,
    path: "/advertise",
    bgColor: "bg-[#edf2fa]",
  }
]


export default function Portfolio() {
  return (
    <section className='max-w-290 mx-auto px-4 sm:px-7 py-10'>

      <div className='flex flex-col md:flex-row md:items-end
                      md:justify-between justify-between gap-3 mb-6'>
        <div>
          <span className='text-[11px] font-bold tracking-[2px] text-[#41536a]'>
            OUR PORTFOLIO
          </span>

          <h2 className='text-[26px] font-extrabold text-[#14263d] tracking-tight mt-1'>A glimpse of our work</h2>
          <p
            lang='mr'
            className='text-[15px] md:text-[17px] font-semibold text-[#344c67] mt-1'>आमच्या कामाची एक झलक</p>
        </div>

        <p className='text-[14px] text-[#516176] max-w-80 leading-relaxed'>Explore our designs, events and promotional services.</p>

      </div>

      {/* Cards */}
    <div className='grid grid-cols-1 md:grid-cols-3 gap-5' >
      {
        portfolioData.map((item)=>(
          <Link
          key={item.id}
          path={item.path}
          className='group block bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300'
          >

          {/* image section  */}
          <div
          className={`${item.bgColor} h-40 flex items-center justify-center overflow-hidden`}
          >
            {
              item.image ? (
                <img  
                className='w-full h-40 object-contain group-hover:scale-105 transition-transform
                        duration-300'
                src={item.image}
                 alt="" />

              ):(
                 <Megaphone
                        size={80}
                        strokeWidth={1.5}
                        className="text-[#344c67] -rotate-12"
                    />
              )
            }

          </div>
          {/* card contains  */}
          <div className='p-4'>
              <h3 className="text-[18px] font-bold text-[#14263d]">
                {item.title}
                </h3>
              <p
              lang='mr'
              className='text-[14px] font-semibold text-[#344c67] mt-1'
              >{item.marathi}</p>
               <div className="flex items-center justify-between mt-4">

                    <span className="text-[13px] text-[#516176]">
                        {item.description}
                    </span>

                    <ArrowRight
                        size={18}
                        className="text-[#14263d]
                        group-hover:translate-x-1
                        transition-transform duration-300"
                    />

                </div>
          </div>
          </Link>
        ))
      }
    </div>

    </section>
  )
}
