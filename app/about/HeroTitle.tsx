import type { CSSProperties } from "react";
import "./hero-title.css";

const firstName = "Brett";
const lastName = "Hannan";

function letterTiming(index: number): CSSProperties & { "--hero-letter-index": number } {
  return { "--hero-letter-index": index };
}

function letters(word: string, offset: number) {
  return Array.from(word, (letter, index) => (
    <span className="hero-title-letter" key={index} style={letterTiming(offset + index)}>
      {letter}
    </span>
  ));
}

export default function HeroTitle() {
  return (
    <h1 id="cover-title" className="hero-title" aria-label={`${firstName} ${lastName}`}>
      <span>{letters(firstName, 0)}</span>{" "}
      <span>
        {letters(lastName, firstName.length)}
        <span
          className="period hero-title-period"
          aria-hidden="true"
          style={letterTiming(firstName.length + lastName.length - 1)}
        >
          .
        </span>
      </span>
    </h1>
  );
}
