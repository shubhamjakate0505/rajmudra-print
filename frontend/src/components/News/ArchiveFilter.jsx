import { CalendarDays } from 'lucide-react'
import { useRef } from 'react'
import React from 'react'

export default function ArchiveFilter({ selectDate, filterDate, SetselectDate, onFind,onShow }) {

    const dateRef = useRef(null)

    function submithandler(e) {
        e.preventDefault()
        onFind();
    }



    return (
        <form onSubmit={submithandler}
            className='flex flex-wrap gap-2 items-end mt-6'
        >

            <div className='flex flex-col gap-2'>
                <label htmlFor="editionDate"
                    className='text-sm font-semibold text-[#14263d]'
                > Edition date</label>

                <div className='relative'>
                    <input
                        ref={dateRef}
                        type="date"
                        id='editionDate'
                        value={selectDate}
                        onChange={(e) => SetselectDate(e.target.value)}
                        className="bg-white border border-[#dfe5ea]
                        rounded-lg px-4 py-3 text-sm"
                    />
                   
                </div>
            </div>

            <button type='submit'
                className='bg-[#244d86] text-white font-semibold px-5 py-3 rounded-lg cursor-pointer'
            >Find edition</button>


            <button
            onClick={onShow()}
                type='button'
                className="bg-white border border-[#dfe5ea]
          rounded-lg px-5 py-3 font-semibold
          text-[#14263d] cursor-pointer"
            >Show all</button>



        </form>
    )
}
