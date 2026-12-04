"use client";

import { useState } from "react";
import styles from "./portfolio.module.css";

export function FloorSwitch() {
  const [closed, setClosed] = useState(false);

  return (
    <div className={styles.switchDemo} data-closed={closed}>
      <ol className={styles.switchSteps} aria-label="Signal path">
        <li>
          <span className={styles.switchLabel}>Floor switch</span>
          <span className={styles.switchValue}>{closed ? "Pressed" : "Released"}</span>
        </li>
        <li>
          <span className={styles.switchLabel}>Circuit</span>
          <span className={styles.switchValue}>{closed ? "Closed" : "Open"}</span>
        </li>
        <li>
          <span className={styles.switchLabel}>Computer input</span>
          <span className={styles.switchValue}>{closed ? "Arrow key down" : "No key pressed"}</span>
        </li>
      </ol>
      <button
        type="button"
        className={styles.switchControl}
        aria-pressed={closed}
        onClick={() => setClosed(!closed)}
      >
        Floor switch
      </button>
      <output className={styles.switchStatus}>
        {closed ? "The computer sees a key press." : "Press the switch to close the circuit."}
      </output>
    </div>
  );
}
