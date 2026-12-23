import React from 'react'

export default function Topstories({ articles }) {
    return (
        <section className='flex flex-col gap-4'>
            {
                articles.map((article) => (
                    <article
                        key={article.id}
                        className="grid grid-cols-[90px_minmax(0,1fr)]
    gap-3 pb-3 border-b border-[#dde5ef]"
                    >
                        <img src={article.image} alt={article.title}
                            className="w-full aspect-square
                        object-cover rounded-md"

                        />

                        <div>
                            <span className="text-[11px] font-bold
                            uppercase text-[#194d93]">
                                {
                                    article.category
                                }
                            </span>
                            <h3 className="text-[15px] font-bold
                            text-[#14263d] leading-snug mt-1">
                                {
                                    article.title
                                }
                            </h3>
                            <p className="text-xs text-[#627185] mt-1">
                                Sample article
                            </p>

                        </div>
                    </article>
                ))
            }

        </section>
    )
}
