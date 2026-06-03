'use client';

import { useRouter } from 'next/navigation';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { createQuiz } from '@/services/api';
import QuestionField from '@/components/QuestionField/QuestionField';
import styles from './QuizForm.module.css';

const optionSchema = z.object({
  value: z.string().min(1, 'Option cannot be empty'),
  isCorrect: z.boolean(),
});

const questionSchema = z.object({
  type: z.enum(['boolean', 'input', 'checkbox']),
  text: z.string().min(1, 'Question text is required'),
  options: z.array(optionSchema).optional(),
});

const quizSchema = z.object({
  title: z.string().min(1, 'Quiz title is required'),
  questions: z.array(questionSchema).min(1, 'Add at least one question'),
});

export type QuizFormData = z.infer<typeof quizSchema>;

export default function QuizForm() {
  const router = useRouter();
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<QuizFormData>({
    resolver: zodResolver(quizSchema),
    defaultValues: {
      title: '',
      questions: [{ type: 'boolean', text: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'questions' });

  const onSubmit = async (data: QuizFormData) => {
    await createQuiz({
      title: data.title,
      questions: data.questions.map((q) => ({
        type: q.type,
        text: q.text,
        options: q.options?.map((o) => o.value),
        correct: q.options?.filter((o) => o.isCorrect).map((o) => o.value),
      })),
    });
    router.push('/quizzes');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="title">
          Quiz Title
        </label>
        <input
          id="title"
          className={styles.input}
          placeholder="e.g. JavaScript Fundamentals"
          {...register('title')}
        />
        {errors.title && <p className={styles.error}>{errors.title.message}</p>}
      </div>

      <div className={styles.questionsBlock}>
        <p className={styles.sectionLabel}>Questions</p>
        <div className={styles.questions}>
          {fields.map((field, index) => (
            <QuestionField
              key={field.id}
              index={index}
              control={control}
              register={register}
              errors={errors}
              onRemove={() => remove(index)}
              canRemove={fields.length > 1}
            />
          ))}
        </div>
        <button
          type="button"
          className={styles.addBtn}
          onClick={() => append({ type: 'boolean', text: '' })}
        >
          + Add Question
        </button>
      </div>

      <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
        {isSubmitting ? 'Creating…' : 'Create Quiz'}
      </button>
    </form>
  );
}
