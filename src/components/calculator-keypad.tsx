import type { Dispatch } from 'react';
import { calculatorKeys } from '@/lib/calculator-keys';
import {
  type CalculatorAction,
  type CalculatorOperator,
  type CalculatorState,
} from '@/lib/calculator';

type CalculatorKeypadProps = {
  dispatch: Dispatch<CalculatorAction>;
  state: CalculatorState;
};

const buttonStyle =
  'flex min-h-14 items-center justify-center rounded-control border border-border bg-secondary text-xl font-medium text-secondary-foreground transition duration-150 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98]';

function isOperatorAction(
  action: CalculatorAction
): action is { type: 'operator'; value: CalculatorOperator } {
  return action.type === 'operator';
}

export default function CalculatorKeypad({ dispatch, state }: CalculatorKeypadProps) {
  return (
    <div aria-label="Calculator keypad" className="grid grid-cols-4 gap-3" role="group">
      {calculatorKeys.map((key) => {
        const selected =
          isOperatorAction(key.action) &&
          state.operator === key.action.value &&
          state.waitingForOperand;
        const variant =
          key.tone === 'equals'
            ? 'border-primary bg-primary text-primary-foreground hover:bg-primary/90'
            : key.tone === 'operator' || selected
              ? 'border-primary/30 bg-accent text-accent-foreground hover:bg-accent/80'
              : '';
        const layout =
          key.layout === 'wide' ? 'col-span-2' : key.layout === 'tall' ? 'row-span-2' : '';

        return (
          <button
            aria-label={key.accessibleName}
            aria-pressed={key.tone === 'operator' ? selected : undefined}
            className={`${buttonStyle} ${variant} ${layout}`}
            key={key.label}
            onClick={() => dispatch(key.action)}
            type="button"
          >
            {key.label}
          </button>
        );
      })}
    </div>
  );
}
