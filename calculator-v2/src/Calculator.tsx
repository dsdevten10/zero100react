import { useState } from "react";
import Display from "./Components/Display";
import Keypad from "./Components/Keypad";
import type { CalculatorState } from "./logic/CalculatorLogic";
import { calculate, initialState } from "./logic/CalculatorLogic";

export default function Calculator() {
  const [state, setState] = useState<CalculatorState>(initialState);

  const handleKeyPress = (key: string) => {
    setState(prev => calculate(prev, key));
  };

  return (
    <div className="calculator-container">
      <h1>Calculator</h1>
      <Display value={String(state.currentValue)} underValue={state.operator ? `${state.previousValue} ${state.operator}` : ""} />
      <Keypad onKeyPress={handleKeyPress} />
    </div>
  );
}
