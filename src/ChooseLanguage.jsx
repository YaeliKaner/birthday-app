import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import { languages } from "./data";

export default function ChooseLanguage() {
  const { prevLang, language, toggle } = useContext(ThemeContext);
  console.log("prev: ", prevLang);
  console.log("cuurent: ", language);

  const changeLang = (e) => {
    toggle(e.target.value);
  };

  return (
    <>
      <select value={language} onChange={changeLang}>
        {languages.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>
    </>
  );
}
