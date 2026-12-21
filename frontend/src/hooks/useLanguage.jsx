import { useContext } from 'react'
import { LanguageContext} from '../context/LanguageContext'
import en from '../translation/en';
import mr from '../translation/mr';
export function useLanguage() {
    const context=useContext(LanguageContext);

    if(!context){
        throw new Error(
            "useLanguage must be used within LanguageProvider"
        )

    }

  function t(key, bothMode = "combined") {
    const english = en[key] ?? key;
    const marathi = mr[key] ?? english;

    if (context.language === "mr") {
        return marathi;
    }

    if (context.language === "both") {

        if (bothMode === "en") {
            return english;
        }

        if (bothMode === "mr") {
            return marathi;
        }

        return english === marathi
            ? english
            : `${english}/${marathi}`;
    }

    return english;
}
  return {
    ...context,
    t
  };
}
