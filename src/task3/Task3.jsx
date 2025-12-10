import { useState } from "react";
import "./calc.css";

const calcNumbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const calcOperands = ["=", "+", "-", "C"];

const calc = (inputValue, operand) => {
  if (inputValue.includes(operand)) {
    const [first, second] = inputValue.split(operand);
    if (operand === "-") {
      return Number(first) - Number(second);
    } else {
      return Number(first) + Number(second);
    }
  }
};

export default function Task3() {
  const [value, setValue] = useState("");
  const [currentOperand, setOperand] = useState("");

  const handleOperand = (operand) => {
    if (operand === "C") {
      setValue("");
      setOperand(null);
      return;
    }

    if (operand === "=") {
      if (!currentOperand) return;

      const result = calc(value, currentOperand);
      setValue(String(result));
      setOperand(null);
      return;
    }

    setValue((prev) => {
      if (currentOperand) {
        return prev.replace(currentOperand, operand);
      }

      return prev + operand;
    });

    setOperand(operand);
  };

  return (
    <div className="calcContainer">
      <div className="calc">
        <input
          className="inptCalcField"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="0"
        ></input>
        <section className="operandSect">
          <ul className="operandBtn">
            {calcOperands.map((operand) => (
              <li key={operand} onClick={() => handleOperand(operand)}>
                {operand}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <ul className="calcBtnsList">
            {calcNumbers.map((num) => (
              <li
                key={num}
                onClick={() => setValue((prev) => (prev += `${num}`))}
              >
                {num}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
