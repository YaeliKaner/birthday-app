import { ThemeContext } from "./ThemeContext";
import { useContext } from "react";
import Translate from "./Translate";
export default function BirthDate({ dateOfBirth }) {
  const { prevLang, language } = useContext(ThemeContext);
  // console.log(language);
  const dob = new Date(dateOfBirth);
  const today = new Date();
  const age = today.getFullYear() - dob.getFullYear();
  const textToTranslate = `Congratulations! You are ${age} years old and your date of birth is ${dob.toLocaleDateString()}`;
  return (
    <>
      <Translate text={textToTranslate} />
      {/* <h2>Congratulations! You are {age} years old and your date of birth is {dob.toLocaleDateString()}</h2> */}
    </>
  );
}
