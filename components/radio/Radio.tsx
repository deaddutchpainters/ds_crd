import { useId, useState, type ChangeEvent } from 'react';
import { AlertIcon } from './AlertIcon';
import './Radio.css';

export interface RadioOption {
  /** The value reported when this option is selected. Unique within one Radio. */
  value: string;
  /** The option label (CRD § Anatomy). */
  label: string;
  /** A quieter second line under the option label (F4). */
  description?: string;
  /** The option can't be selected (S5, S6). */
  disabled?: boolean;
}

export interface RadioProps {
  /** The question being asked (F1). */
  label: string;
  /** Two or more options (F2). */
  options: RadioOption[];
  /** Extra help under the group label (F5). */
  hint?: string;
  /**
   * The error message. Setting it puts Radio in its error state (S8, S9). The consumer decides
   * when Radio is invalid (S11).
   */
  error?: string;
  /** Disables the whole Radio (S7). */
  disabled?: boolean;
  /** Controlled selection. `null` means nothing selected yet (F11). */
  value?: string | null;
  /** Uncontrolled starting selection. Leave out to start empty (F11). */
  defaultValue?: string;
  /** Called with the newly selected value. */
  onChange?: (value: string) => void;
  /** Form field name. Generated when left out. */
  name?: string;
  className?: string;
}

export function Radio({
  label,
  options,
  hint,
  error,
  disabled = false,
  value,
  defaultValue,
  onChange,
  name,
  className,
}: RadioProps) {
  const id = useId();
  const groupName = name ?? `radio-${id}`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const hasError = Boolean(error);

  if (import.meta.env.DEV && options.length < 2) {
    console.error(`[Radio] "${label}" has ${options.length} option(s). Radio needs two or more (F2).`);
  }

  const isControlled = value !== undefined;
  const [inner, setInner] = useState<string | null>(defaultValue ?? null);
  const selected = isControlled ? value : inner;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInner(e.target.value);
    onChange?.(e.target.value);
  };

  const describedBy = [hint ? hintId : null, hasError ? errorId : null].filter(Boolean).join(' ') || undefined;

  return (
    <fieldset
      className={['ds-radio', className].filter(Boolean).join(' ')}
      disabled={disabled}
      aria-describedby={describedBy}
      data-control-status={hasError ? 'error' : undefined}
    >
      <legend className="ds-radio__legend">{label}</legend>
      {hint && (
        <p className="ds-radio__hint" id={hintId}>
          {hint}
        </p>
      )}

      <div className="ds-radio__options">
        {options.map((option) => {
          const optionId = `${id}-${option.value}`;
          const labelId = `${optionId}-label`;
          const descriptionId = option.description ? `${optionId}-description` : undefined;
          return (
            <label className="ds-radio__option" key={option.value} htmlFor={optionId}>
              <span className="ds-radio__control">
                <input
                  className="ds-radio__input"
                  type="radio"
                  id={optionId}
                  name={groupName}
                  value={option.value}
                  checked={selected === option.value}
                  disabled={option.disabled}
                  onChange={handleChange}
                  aria-labelledby={labelId}
                  aria-describedby={descriptionId}
                  aria-invalid={hasError || undefined}
                />
              </span>
              <span className="ds-radio__text">
                <span className="ds-radio__label" id={labelId}>
                  {option.label}
                </span>
                {option.description && (
                  <span className="ds-radio__description" id={descriptionId}>
                    {option.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>

      {hasError && (
        // No live region: the consumer's error summary announces errors (A5).
        <p className="ds-radio__error" id={errorId}>
          <AlertIcon className="ds-radio__error-icon" />
          <span>{error}</span>
        </p>
      )}
    </fieldset>
  );
}
