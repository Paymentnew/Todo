import type { CalculatorAction } from './calculator';

export type CalculatorKey = {
  label: string;
  accessibleName: string;
  action: CalculatorAction;
  tone?: 'operator' | 'equals';
  layout?: 'wide' | 'tall';
};

function digitKey(value: string): CalculatorKey {
  return {
    label: value,
    accessibleName: value,
    action: { type: 'digit', value },
  };
}

export const calculatorKeys: CalculatorKey[] = [
  { label: 'AC', accessibleName: 'Clear', action: { type: 'clear' } },
  { label: '⌫', accessibleName: 'Backspace', action: { type: 'backspace' } },
  {
    label: '÷',
    accessibleName: 'Divide',
    action: { type: 'operator', value: '÷' },
    tone: 'operator',
  },
  {
    label: '×',
    accessibleName: 'Multiply',
    action: { type: 'operator', value: '×' },
    tone: 'operator',
  },
  digitKey('7'),
  digitKey('8'),
  digitKey('9'),
  {
    label: '−',
    accessibleName: 'Subtract',
    action: { type: 'operator', value: '−' },
    tone: 'operator',
  },
  digitKey('4'),
  digitKey('5'),
  digitKey('6'),
  {
    label: '+',
    accessibleName: 'Add',
    action: { type: 'operator', value: '+' },
    tone: 'operator',
  },
  digitKey('1'),
  digitKey('2'),
  digitKey('3'),
  {
    label: '=',
    accessibleName: 'Equals',
    action: { type: 'equals' },
    tone: 'equals',
    layout: 'tall',
  },
  {
    label: '0',
    accessibleName: 'Zero',
    action: { type: 'digit', value: '0' },
    layout: 'wide',
  },
  {
    label: '.',
    accessibleName: 'Decimal point',
    action: { type: 'decimal' },
  },
];
