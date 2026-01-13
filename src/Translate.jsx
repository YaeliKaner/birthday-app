
import { useState, useEffect, useContext } from "react";
import { ThemeContext } from "./ThemeContext";


export default function Translate({text}){
    const {prevLang, language} = useContext(ThemeContext);
    const [translated, setTranslated] = useState(text);

    useEffect (() => {
        const source = prevLang;
        const target = language;
        fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`)
        .then(res => res.json())
        .then(data => setTranslated(data.responseData.translatedText));

    },[text, language, prevLang]);

    return(
        <>
        {translated}
        </>
    )
}