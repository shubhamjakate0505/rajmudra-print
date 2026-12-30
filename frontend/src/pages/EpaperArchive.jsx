import React, { useState } from 'react'
import EpaperHeader from '../components/News/EpaperHeader'
import ArchiveFilter from '../components/News/ArchiveFilter'
import NewspaperCard from '../components/News/NewspaperCard';
import epaperdata from "../Data/Epaper.js"
// import NewsCard from "../components/News/NewsCard.jsx"

export default function EpaperArchive() {
  const [selectDate,SetselectDate]=useState('');
  const [filterDate,SetfilterDate]=useState('');



  return (
    <main className='min-h-screen bg-[#f8fafc]'>
        <div className="max-w-290 mx-auto px-4 sm:px-7 py-8">
            
            
            {/* //header */}
            
              <EpaperHeader/>

              {/* Archive Filter */}

              <ArchiveFilter
              selectDate={selectDate}
              filterDate={filterDate}
              SetselectDate={SetselectDate}
              onFind={()=>SetfilterDate(selectDate)}
              onShow={()=>{
                SetselectDate("");
                SetfilterDate("");
              }
                
              }
              />

              <div className='mt-6'>
                    
                <NewspaperCard />
              </div>
          
            
        </div>
    </main>
  )
}
