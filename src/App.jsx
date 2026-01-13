
import { useContext } from "react";
import ThemeContextProvider, { ThemeContext } from './ThemeContext'
import { greetings } from "./data";
import ChooseLanguage from "./ChooseLanguage";
import BirthDate from "./BirthDate";
import GreetingsList from "./GreetingsList";
import "./App.css";

function App() {
  const {prevLang, language} = useContext(ThemeContext);
  return (
    <>
    <ThemeContextProvider>
      <ChooseLanguage />
      <BirthDate dateOfBirth = '2021-12-14'/>
      <GreetingsList greetings = {greetings}/>
      </ThemeContextProvider>
    </>
  );
}

export default App;
