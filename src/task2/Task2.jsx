import { useState } from "react";
import styles from "./app.module.css";
import data from "./data.json";

const listElement = (number, activeIndex, onClick, title) => {
  return (
    <li
      key={number}
      className={
        styles["steps-item"] +
        " " +
        `${activeIndex === number - 1 && styles.active}` +
        " " +
        `${activeIndex >= number && styles.done}`
      }
    >
      <button onClick={onClick} className={styles["steps-item-button"]}>
        {number}
      </button>
      {title}
    </li>
  );
};

export default function Task2() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleChangeStep = (index) => {
    setActiveIndex(index);
  };

  const handleNextStep = () => {
    if (activeIndex < data.length - 1) {
      setActiveIndex(activeIndex + 1);
    } else {
      setActiveIndex(0);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>{data[activeIndex].title}</h1>
        <div className={styles.steps}>
          <div className={styles["steps-content"]}>
            {/* Для получения активного контента использйте steps и activeIndex */}
            {data[activeIndex].content}
          </div>
          <ul className={styles["steps-list"]}>
            {data.map((item, index) =>
              listElement(
                index + 1,
                activeIndex,
                () => handleChangeStep(index),
                item.title
              )
            )}
          </ul>
          <div className={styles["buttons-container"]}>
            <button
              className={styles.button}
              disabled={!activeIndex}
              onClick={() => setActiveIndex(activeIndex - 1)}
            >
              Назад
            </button>
            <button className={styles.button} onClick={handleNextStep}>
              {activeIndex === data.length - 1 ? "Начать сначала" : "Далее"}
              {/* "Начать сначала", можно сделать этой же кнопкой, просто подменять обработчик и текст в зависимости от условия */}
              {/* Или заменять всю кнопку в зависимости от условия */}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
