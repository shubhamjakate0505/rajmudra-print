import React, { useState } from 'react'
import NewsHeader from '../components/News/NewsHeader'
import Newsnavigations from '../components/News/Newsnavigations'
import newsData from '../Data/NewsData'
import Footer from "../components/common/Footer.jsx"
import NewsCard from '../components/News/NewsCard.jsx'
import LeadStory from '../components/News/LeadStory.jsx'
import Topstories from '../components/News/Topstories.jsx'
import NewsSide from '../components/News/NewsSide.jsx'
import Epaper from '../components/News/Epaper.jsx'
import Advertisement from '../components/News/Advertisement.jsx'

export default function News() {
  const [activeCategory,setActiveCategory]=useState("All")
  const [searchQuery,setSearchQuery]=useState("")

  //Frist article from article
  const featureArticle=newsData[0]

  //top stories
  const topStories=newsData.slice(1,4)

  //side bar
  const sidebarStories=newsData.slice(1,5)
  const filternews=newsData.filter((article)=>{
    const matchesCategory= 
      activeCategory === "All" || article.category === activeCategory;

    const matchSearch=
      article.title.toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchSearch;
  })

  return (
   <main className='min-h-screen bg-[#f8fafc]'>
    <section className='max-w-290 mx-auto px-4 sm:px-7 py-8'>
      <NewsHeader/>
      <Newsnavigations
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        setSearchQuery={setSearchQuery}
      />

        {
          activeCategory ==="All" && !searchQuery && (
            <div className="grid grid-cols-1
        lg:grid-cols-[1.5fr_1fr_0.85fr]
        gap-6 my-6">
              <LeadStory article={featureArticle}/>

              <Topstories articles={topStories}/>

              <NewsSide articles={sidebarStories}/>

            </div>
          )
        }


        <div className='flex items-center justify-between border-t-2 border-[#14263d] mt-7 pt-4'> 
          <h2 className="text-[23px] font-bold text-[#14263d]">
            {
              searchQuery ? "Search Result":activeCategory ==="All" ?"Latest Strories" : `${activeCategory} news`
            }
          </h2>
          <span className="text-sm text-[#627185]">
            {filternews.length}articles
            
          </span>
        </div>

      <div className='mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>


        {
          filternews.length===0 && (
            <div className='p-4  text-center bg-white borderborder-dashed border-[#bdcad4] rounded-xl
        text-[#637086]'>
              No matching Result
            </div>
          )
        }
           {

        filternews.map((article)=>(
          <NewsCard 
          key={article.id}
          article={article}/>
        ))
      }

      </div>
      
        <div className='mt-6'> 
          <Epaper/>
        </div>

        <div className='mt-6'>
          <Advertisement/>
        </div>
    </section>
    <Footer/>
   </main>
  )
}
