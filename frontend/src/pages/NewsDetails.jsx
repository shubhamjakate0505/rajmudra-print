import React from 'react'
import Breadcrumb from './Breadcrumb'
import Advertisement from '../components/News/Advertisement'
import ArticleHeader from '../components/News/ArticleHeader'

import ArticalContent from '../components/News/ArticalContent'
import Topstories from '../components/News/Topstories'
import top from "../Data/NewsData.js"
import RelatedNews from '../components/News/RelatedNews.jsx'
import { useParams } from 'react-router'

export default function NewsDetails() {
    const {id}=useParams();

    const currentArticle=top.find(
        (item)=>String(item.id)===id
    )

 if(!currentArticle){
    return <p>Article not Found</p>
 }   


    const reletedArticle=top.filter((item)=>item.id !==id).slice(0,3)
    return (
        <main className='min-h-screen bg-[#f8fafc]'>
            <div className="max-w-290 mx-auto px-4 sm:px-7 py-6">
                <Breadcrumb />
                <div className='grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8'>
                    <article className='min-w-0'>
                        <ArticleHeader article={currentArticle} />
                        <ArticalContent article={currentArticle}/>

                    </article>

                    {/* sidebar */}
                    <aside className="space-y-6">
                        <Advertisement />
                        <h2 className="text-xl font-bold text-[#14263d] mb-4">
                            Latest News
                        </h2>
                        <Topstories articles={top} />
                    </aside>

                </div>
                <RelatedNews articles={reletedArticle}/>




            </div>
        </main>

    )
}
