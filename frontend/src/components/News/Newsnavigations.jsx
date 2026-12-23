import React, { useState } from 'react'




const categories = [
    { id: "All", label: "Latest" },
    { id: "Local", label: "Local" },
    { id: "Maharashtra", label: "Maharashtra" },
    { id: "Education", label: "Education" },
    { id: "Sports", label: "Sports" },
    { id: "Business", label: "Business" }
];

export default function Newsnavigations({activeCategory,setActiveCategory,setSearchQuery,onSearch}) {

   
    console.log(activeCategory)

    const [searchText,SetsearchText]=useState("")

    function handelcategorychange(category){
        setActiveCategory(category)
        SetsearchText("")
        setSearchQuery("")
    }

    function handleSubmit(e){
        
        e.preventDefault();
         setActiveCategory("All");
        setSearchQuery(searchText.trim())
    }

    return (
        <>
            <div className='flex items-center flex-wrap gap-1.5 py-3.25 border-b border-[#dde5ef]'>
                <nav
                aria-label="News categories"
                className='flex items-center gap-1.5 flex-wrap'
                >
                    {
                        categories.map((category) => (
                            <button
                            key={category.id}
                            onClick={()=>handelcategorychange(category.id)}
                            className={`px-3 py-2 text-[13px] font-bold rounded-md text-[#14263d]  cursor-pointer
                                    ${
                                        activeCategory===category.id
                                        ? "bg-[#14263d] text-white"
                                        : "text-[#14263d] hover:bg-[#eaf1fb]"
                                    }
                                `}
                            >
                                {category.label}
                            </button>
                        )

                        )
                    }
                </nav>

                {/* search bar */}
                <form onSubmit={handleSubmit}
                className='flex items-center gap-2 ml-0 lg:ml-auto w-full lg:w-auto mt-2 lg:mt-0'
                >

                    <input 
                    type="text" 
                    aria-label="Search news"
                    placeholder='Search news...'
                    value={searchText}
                    className="border border-[#dde5ef] bg-white
        rounded-md px-3 py-2 text-sm"
                    onChange={(e)=>SetsearchText(e.target.value)}
                    />
                     <button
                        type="submit"
                        className="text-[13px] font-bold
                        text-[#14263d] px-3 py-2.5
                        rounded-md hover:bg-[#eaf1fb]"
                    >
                        Search
                    </button>

                </form>
            </div>

            {/* Temporary Demo Notice */}
            <p className="text-xs text-[#637086] py-3
                border-b border-[#dde5ef]">
                DESIGN PREVIEW · All article text and illustrations
                are samples, not live news.
            </p>
        </>
    )
}
