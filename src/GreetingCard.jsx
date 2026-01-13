import { ThemeContext } from "./ThemeContext";
import { useContext } from "react";
import Translate from "./translate";

export default function GreetingsList({ text }) {
      const {prevLang, language} = useContext(ThemeContext);
  return (
    <>
      <div>
      <Translate text={text} />
      </div>
    </>
  );
}
