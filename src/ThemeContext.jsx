import { createContext, useState } from "react";
import { languages } from "./data";

export const ThemeContext = createContext({
  prevLang: "Hebrew",
  language: "Hebrew",
  toggle: () => {},
});

export default function ThemeContextProvider({ children }) {
  const [valueProvider, setValueProvider] = useState("Hebrew");
  const [prevLang, setPrevLang] = useState("Hebrew");

  const toggleLang = (otherLang) => {
    if (languages.includes(otherLang)) {
      setPrevLang(valueProvider);
      setValueProvider(otherLang);
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        prevLang: prevLang,
        language: valueProvider,
        toggle: toggleLang,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
