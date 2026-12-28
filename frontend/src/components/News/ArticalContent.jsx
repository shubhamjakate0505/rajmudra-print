import React from 'react'
import punebus from '../../assets/punebus.jpg'
export default function ArticalContent({article}) {
    return (
        <div className='mt-5'>
            {/* img */}
            <figure>
                <img src={article.image} alt={article.title} 
                className='w-full aspect-video object-cover rounded-lg'
                />
                <figcaption  className="text-[12px] text-[#62748b] mt-2">
                    A PMPML bus on a city route in Pune.
                </figcaption>

            </figure>

            {/* Article content  */}
            <div className="mt-5 space-y-4 text-[15px] 
        leading-7 text-[#334155]">
                <p>
                    {article.description}
                </p>
                <p>
                   {article.description}
                </p>
                <p>
                   {article.description}
                </p>
            </div>
        </div>
    )
}
