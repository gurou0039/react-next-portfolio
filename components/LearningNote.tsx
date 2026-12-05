"use client";

import { useId, useState } from "react";
import styles from "./LearningNote.module.css";

export function LearningNote() {
  const [open, setOpen] = useState(false);
  const noteId = useId();

  return (
    <div>
      <button
        type="button"
        className={styles.button}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={noteId}
      >
        {open ? "学習メモを閉じる" : "学習メモを開く"}
      </button>
      <p id={noteId} className={styles.note} hidden={!open}>
        Blenderでは形や厚みの付け方を、Web制作では画面幅や操作方法に合わせた見せ方を練習しています。
      </p>
    </div>
  );
}
