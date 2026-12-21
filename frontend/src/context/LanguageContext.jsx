import { createContext, useEffect, useState } from "react";



export const LanguageContext=createContext(null);


export function LanguageProvider({children}){
        const [language,setLanguage]=useState(()=>{
            return localStorage.getItem("language") || "both";
        });


    useEffect(()=>{
        localStorage.setItem("language",language)
    },[language]);

    return (
        <LanguageContext.Provider value={{language,setLanguage}}>
            {children}
        </LanguageContext.Provider>
    )
}
