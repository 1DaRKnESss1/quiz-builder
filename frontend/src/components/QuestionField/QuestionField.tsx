/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useFieldArray, useWatch } from 'react-hook-form';
import type {
  ArrayPath,
  Control,
  FieldErrors,
  Path,
  UseFormRegister,
} from 'react-hook-form';
import type { QuizFormData } from '@/components/QuizForm/QuizForm';
import styles from './QuestionField.module.css';

interface Props {
  index: number;
  control: Control<QuizFormData>;
  register: UseFormRegister<QuizFormData>;
  errors: FieldErrors<QuizFormData>;
  onRemove: () => void;
  canRemove: boolean;
}

export default function QuestionField({
  index,
  control,
  register,
  errors,
  onRemove,
  canRemove,
}: Props) {
  const type = useWatch({ control, name: `questions.${index}.type` });

  // react-hook-form does not support dynamic nested array paths in TypeScript —
  // the double cast is the documented workaround.
  const { fields: optionFields, append: appendOption, remove: removeOption } = useFieldArray({
    control,
    name: `questions.${index}.options` as unknown as ArrayPath<QuizFormData>,
  });

  const questionError = errors.questions?.[index];

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.badge}>Q{index + 1}</span>
        <select
          className={styles.select}
          {...register(`questions.${index}.type`)}
        >
          <option value="boolean">True / False</option>
          <option value="input">Short Answer</option>
          <option value="checkbox">Multiple Choice</option>
        </select>
        {canRemove && (
          <button
            type="button"
            className={styles.removeBtn}
            onClick={onRemove}
            aria-label="Remove question"
          >
            ×
          </button>
        )}
      </div>

      <div className={styles.body}>
        <label className={styles.label}>Question text</label>
        <input
          className={styles.input}
          placeholder="Enter your question…"
          {...register(`questions.${index}.text`)}
        />
        {questionError?.text && (
          <p className={styles.error}>{questionError.text.message}</p>
        )}

        {type === 'boolean' && (
          <p className={styles.hint}>Respondents will choose True or False.</p>
        )}

        {type === 'input' && (
          <p className={styles.hint}>Respondents will type a short text answer.</p>
        )}

        {type === 'checkbox' && (
          <div className={styles.options}>
            <label className={styles.label}>
              Options{' '}
              <span className={styles.hint}>(check to mark as correct)</span>
            </label>
            {optionFields.map((opt, optIndex) => (
              <div key={opt.id} className={styles.optionRow}>
                <input
                  type="checkbox"
                  className={styles.optionCheck}
                  {...register(
                    `questions.${index}.options.${optIndex}.isCorrect` as Path<QuizFormData>,
                  )}
                />
                <input
                  className={styles.optionInput}
                  placeholder={`Option ${optIndex + 1}`}
                  {...register(
                    `questions.${index}.options.${optIndex}.value` as Path<QuizFormData>,
                  )}
                />
                {optionFields.length > 1 && (
                  <button
                    type="button"
                    className={styles.optionRemove}
                    onClick={() => removeOption(optIndex)}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              className={styles.addOptionBtn}
              onClick={() => appendOption({ value: '', isCorrect: false } as any)}
            >
              + Add option
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
