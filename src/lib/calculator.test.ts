import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculatorReducer,
  initialCalculatorState,
  type CalculatorOperator,
  type CalculatorState,
} from './calculator';

type TestAction =
  | { type: 'digit'; value: string }
  | { type: 'decimal' }
  | { type: 'operator'; value: CalculatorOperator }
  | { type: 'equals' }
  | { type: 'backspace' }
  | { type: 'clear' };

function calculate(...actions: TestAction[]): CalculatorState {
  return actions.reduce(calculatorReducer, initialCalculatorState);
}

test('calculates the four basic operations', () => {
  assert.equal(
    calculate(
      { type: 'digit', value: '8' },
      { type: 'operator', value: '+' },
      { type: 'digit', value: '4' },
      { type: 'equals' }
    ).display,
    '12'
  );
  assert.equal(
    calculate(
      { type: 'digit', value: '8' },
      { type: 'operator', value: '−' },
      { type: 'digit', value: '4' },
      { type: 'equals' }
    ).display,
    '4'
  );
  assert.equal(
    calculate(
      { type: 'digit', value: '8' },
      { type: 'operator', value: '×' },
      { type: 'digit', value: '4' },
      { type: 'equals' }
    ).display,
    '32'
  );
  assert.equal(
    calculate(
      { type: 'digit', value: '8' },
      { type: 'operator', value: '÷' },
      { type: 'digit', value: '4' },
      { type: 'equals' }
    ).display,
    '2'
  );
});

test('chains operations in calculator order and handles decimal precision', () => {
  assert.equal(
    calculate(
      { type: 'digit', value: '2' },
      { type: 'operator', value: '+' },
      { type: 'digit', value: '3' },
      { type: 'operator', value: '×' },
      { type: 'digit', value: '4' },
      { type: 'equals' }
    ).display,
    '20'
  );
  assert.equal(
    calculate(
      { type: 'digit', value: '0' },
      { type: 'decimal' },
      { type: 'digit', value: '1' },
      { type: 'operator', value: '+' },
      { type: 'digit', value: '0' },
      { type: 'decimal' },
      { type: 'digit', value: '2' },
      { type: 'equals' }
    ).display,
    '0.3'
  );
});

test('reports division by zero without returning a numeric result', () => {
  const result = calculate(
    { type: 'digit', value: '9' },
    { type: 'operator', value: '÷' },
    { type: 'digit', value: '0' },
    { type: 'equals' }
  );
  assert.equal(result.display, 'Error');
  assert.equal(result.error, 'Cannot divide by zero');
});

test('supports backspace and clear', () => {
  assert.equal(
    calculate({ type: 'digit', value: '4' }, { type: 'digit', value: '2' }, { type: 'backspace' })
      .display,
    '4'
  );
  assert.deepEqual(
    calculate({ type: 'digit', value: '4' }, { type: 'clear' }),
    initialCalculatorState
  );
});
