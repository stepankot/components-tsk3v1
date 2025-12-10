import { useState } from "react";
import "./style.css";

export default function Task1() {
  const [value, setValue] = useState("");
  const [itemList, setItemList] = useState([]);
  const [isHidenError, setIsHidenError] = useState(true);

  const openPrompt = () => {
    const value = prompt("Введите значение > 3");
    if (value.trim().length < 3) {
      return setIsHidenError(false);
    }
    setIsHidenError(true);
    setValue(value);
  };

  const handleAddItem = () => {
    if (value) {
      setItemList((prev) => [...prev, value]);
      setValue("");
      setIsHidenError(true);
    }
  };

  const isValueEmpty = value ? false : true;

  return (
    <div className="app">
      <h1 className="page-heading">Ввод значения</h1>
      <p className="no-margin-text">
        Текущее значение <code></code>: "
        <output className="current-value">{value}</output>"
      </p>
      <div className="error" hidden={isHidenError}>
        Введенное значение должно содержать минимум 3 символа
      </div>
      <div className="buttons-container">
        <button className="button" onClick={openPrompt}>
          Ввести новое
        </button>
        <button
          className="button"
          onClick={handleAddItem}
          disabled={isValueEmpty}
        >
          Добавить в список
        </button>
      </div>
      <div className="list-container">
        <h2 className="list-heading">Список:</h2>
        <p className="no-margin-text">
          {itemList.length === 0 ? "Нет добавленных элементов" : ""}
        </p>
        <ul className="list">
          {itemList &&
            itemList.map((item, index) => (
              <li className="list-item" key={index}>
                {item}
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
