import React from 'react'

const aboutPoints = [
    {
        id: "01",
        title: "Regional Media",
        marathi: "प्रादेशिक माध्यमे",
    },
    {
        id: "02",
        title: "Educational Institutions",
        marathi: "शैक्षणिक संस्था",
    },
    {
        id: "03",
        title: "Business Services",
        marathi: "व्यावसायिक सेवा",
    },
];

export default function About() {
  return (
    <section className='max-w-290 mx-auto px-4 sm:px-7
            pb-10 scroll-mt-24'>
       
       
       <div className='grid grid-cols-1 md:grid-cols-[1.25fr_1fr] gap-6 md:gap-9 rounded-2xl bg-[#14263d] text-white p-6 md:px-9 md:py-9'>

         <div >   
            <p className='text-[11px] font-bold tracking-[1.6px] text-[#a8c2dd] mb-2'>ABOUT MEDIAHUB</p>
            <h3 className='text-[25px] md:text-[29px]
                        font-bold tracking-tight leading-tight'>Rooted in our community.</h3>
            <h3 lang='mr'
             className="text-lg font-semibold text-[#d6e5f5] mt-1"
            >आपल्या समाजाशी जोडलेले.</h3>
            <p className="text-sm text-[#cfdaea] leading-relaxed mt-3">We bring regional journalism, 
                professional printing and educational opportunities together, 
                helping local communities and institutions connect.
            </p>
        </div>
        <div>
            {
                aboutPoints.map((item)=>(
                    <div
                    key={item.id}
                    className='flex items-center gap-4 py-2 border-b border-white/15 last:border-0'
                    >
                        <span
                        
                        className="text-xs font-bold
                                text-[#a8c2dd]"
                        >{item.id}</span>
                        <div>
                            <h2 className="text-[15px] font-semibold">{item.title}</h2>
                            <p
                            lang='mr'
                            className="text-xs font-semibold text-[#d6e5f5] mt-1"
                            >{item.marathi}</p>
                        </div>
                    </div>
                    
                    
                ))
            }
        </div>


       </div>
    </section>
  )
}
