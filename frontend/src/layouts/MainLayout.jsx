import React from 'react'
import Navbar from '../components/common/Navbar'

export default function MainLayout() {
  return (
    <div className='min-h-screen bg-[#f8fafc] text-[#14263d] font-[Arial,sans-serif]'>
      <Navbar/>
      <main className='max-w-290 max-auto px-7'>
       <Outlet />
      </main>
    </div>
  )
}
