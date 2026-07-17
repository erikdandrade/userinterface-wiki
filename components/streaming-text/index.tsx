"use client";

import { useEffect, useState } from "react";

import styles from "./styles.module.css";

interface StreamingTextProps {
  text: string;
}

function StreamingText({ text }: StreamingTextProps) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    setShown("");
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, 9);
    return () => clearInterval(id);
  }, [text]);

  return (
    <p className={styles.prose}>
      {shown}
      <span
        className={styles.caret}
        data-streaming={shown.length < text.length || undefined}
      />
    </p>
  );
}

export { StreamingText };
