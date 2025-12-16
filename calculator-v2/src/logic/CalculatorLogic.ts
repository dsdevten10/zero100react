export type CalculatorState = {
  previousValue: number | null; // numero già confermato
  currentValue: number;         // numero in digitazione o risultato
  operator: string | null;      // operatore selezionato
};

// Stato iniziale
export const initialState: CalculatorState = {
  previousValue: null,
  currentValue: 0,
  operator: null
};

// Funzione pura aggiornata con C
export function calculate(state: CalculatorState, input: string): CalculatorState {

  // ======================
  // CASO 0: RESET C
  // ======================
  if (input === "C") {
    return initialState; // reset completo
  }

  // ======================
  // CASO 1: INPUT NUMERICO
  // ======================
  if (!isNaN(Number(input))) {
    return {
      ...state,
      currentValue: Number(`${state.currentValue}${input}`)
    };
  }

  // ======================
  // CASO 2: OPERATORE
  // ======================
  const operators = ["+", "-", "*", "/", "%"];
  if (operators.includes(input)) {
    return {
      previousValue: state.currentValue,
      currentValue: 0,
      operator: input
    };
  }

  // ======================
  // CASO 3: CALCOLO (=)
  // ======================
  if (input === "=" && state.previousValue !== null && state.operator !== null) {
    let result = state.currentValue;

    switch (state.operator) {
      case "+": result = state.previousValue + state.currentValue; break;
      case "-": result = state.previousValue - state.currentValue; break;
      case "*": result = state.previousValue * state.currentValue; break;
      case "/": result = state.previousValue / state.currentValue; break;
      case "%": result = state.previousValue % state.currentValue; break;
    }

    return {
      previousValue: null,
      currentValue: result,
      operator: null
    };
  }

  return state;
}
