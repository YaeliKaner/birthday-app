import { ThemeContext } from "./ThemeContext";
import { useContext } from "react";
import GreetingCard from "./GreetingCard";

export default function GreetingsList({ greetings }) {
  const {prevLang, language} = useContext(ThemeContext);
  return (
    <>
      <div>
        {greetings.map((greeting, index) => (
          <GreetingCard key={index} text={greeting} />
        ))}
      </div>
    </>
  );
}
