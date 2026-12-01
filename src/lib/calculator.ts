export type CalculatorOperator = '+' | '−' | '×' | '÷';

export interface CalculatorState {
  display: string;
  expression: string;
  previousValue: number | null;
  operator: CalculatorOperator | null;
  waitingForOperand: boolean;
  error: string | null;
}

export type CalculatorAction =
  | { type: 'digit'; value: string }
  | { type: 'decimal' }
  | { type: 'operator'; value: CalculatorOperator }
  | { type: 'equals' }
  | { type: 'backspace' }
  | { type: 'clear' };

export const initialCalculatorState: CalculatorState = {
  display: '0',
  expression: '',
  previousValue: null,
  operator: null,
  waitingForOperand: false,
  error: null,
};

function formatResult(value: number): string | null {
  if (!Number.isFinite(value)) return null;
  return String(Number(value.toPrecision(12)));
}

function evaluate(left: number, right: number, operator: CalculatorOperator): number | null {
  switch (operator) {
    case '+':
      return left + right;
    case '−':
      return left - right;
    case '×':
      return left * right;
    case '÷':
      return right === 0 ? null : left / right;
  }
}

function errorState(message: string): CalculatorState {
  return {
    ...initialCalculatorState,
    display: 'Error',
    expression: message,
    waitingForOperand: true,
    error: message,
  };
}

function enterDigit(state: CalculatorState, value: string): CalculatorState {
  if (!/^\d$/.test(value)) return state;
  const current = state.error ? initialCalculatorState : state;
  const display = current.waitingForOperand
    ? value
    : current.display === '0'
      ? value
      : current.display;
  const digitCount = display.replace(/[-.]/g, '').length;

  if (!current.waitingForOperand && current.display !== '0') {
    if (digitCount > 16) return current;
    return { ...current, display: `${display}${value}`, error: null };
  }

  return { ...current, display, waitingForOperand: false, error: null };
}

export function calculatorReducer(
  state: CalculatorState,
  action: CalculatorAction
): CalculatorState {
  switch (action.type) {
    case 'digit':
      return enterDigit(state, action.value);
    case 'decimal': {
      const current = state.error ? initialCalculatorState : state;
      if (current.display.includes('.') && !current.waitingForOperand) {
        return current;
      }
      return {
        ...current,
        display: current.waitingForOperand ? '0.' : `${current.display}.`,
        waitingForOperand: false,
        error: null,
      };
    }
    case 'operator': {
      if (state.error) return state;
      if (state.operator && state.previousValue !== null) {
        if (state.waitingForOperand) {
          return {
            ...state,
            operator: action.value,
            expression: `${state.display} ${action.value}`,
          };
        }
        const right = Number(state.display);
        const result = evaluate(state.previousValue, right, state.operator);
        if (result === null) return errorState('Cannot divide by zero');
        const display = formatResult(result);
        if (display === null) return errorState('Result is out of range');
        return {
          ...state,
          display,
          expression: `${display} ${action.value}`,
          previousValue: result,
          operator: action.value,
          waitingForOperand: true,
          error: null,
        };
      }
      const previousValue = Number(state.display);
      return {
        ...state,
        expression: `${state.display} ${action.value}`,
        previousValue,
        operator: action.value,
        waitingForOperand: true,
        error: null,
      };
    }
    case 'equals': {
      if (
        state.error ||
        state.operator === null ||
        state.previousValue === null ||
        state.waitingForOperand
      ) {
        return state;
      }
      const right = Number(state.display);
      const result = evaluate(state.previousValue, right, state.operator);
      if (result === null) return errorState('Cannot divide by zero');
      const display = formatResult(result);
      if (display === null) return errorState('Result is out of range');
      return {
        ...initialCalculatorState,
        display,
        expression: `${state.expression} ${state.display} =`,
        waitingForOperand: true,
      };
    }
    case 'backspace': {
      if (state.error) return initialCalculatorState;
      if (state.waitingForOperand) {
        return state.operator ? state : initialCalculatorState;
      }
      const display = state.display.slice(0, -1);
      return { ...state, display: display && display !== '-' ? display : '0' };
    }
    case 'clear':
      return initialCalculatorState;
  }
}
