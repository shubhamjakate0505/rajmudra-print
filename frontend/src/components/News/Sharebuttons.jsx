import { Link, MessageCircle, MailDot, AtSign } from 'lucide-react'
import React from 'react'

export default function Sharebuttons() {

    const buttonstyle = `flex items-center justify-center 
    w-9 h-9 border border-[#c5d0dd] rounded-md
    text-[#14263d] hover:bg-[#14263d] hover:text-white
    transition-colors cursor-pointer`


    return (
        <div className='flex items-center gap-3'>

            <button className={buttonstyle} title="Copy Link">
                <Link size={16} />
            </button>

            <button className={buttonstyle} title="Share on WhatsApp">
                <MessageCircle size={16} />
            </button>

            <button className={buttonstyle} title="Share on Facebook">
                <MailDot size={16} />
            </button>

            <button className={buttonstyle} title="Share on X">
                <AtSign size={16} />
            </button>

        </div>
    )
}
