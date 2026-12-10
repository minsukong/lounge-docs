"use client";

import { useId } from "react";
import { Button } from "./button";
import { Input } from "./input";

type Question = {
  id: string;
  label: string;
  description?: string;
  choices: string[];
  defaultSelected?: string[];
  required?: boolean;
  freeform?: { label: string; placeholder?: string };
};
type QuestionnaireProps = {
  questions: Question[];
  submitLabel?: string;
  submitDisabled?: boolean;
  shortcuts?: boolean | "numeric";
} & (
  | { multiple?: false; onSubmit: (answers: Record<string, FormDataEntryValue>) => void }
  | { multiple: true; onSubmit: (answers: Record<string, string[]>) => void }
);

export function Questionnaire(props: QuestionnaireProps) {
  const id = useId();
  return (
    <form className="grid w-full gap-4" onSubmit={event => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      props.questions.forEach((question, index) => {
        if (!question.freeform) return;
        const name = id + "-freeform-" + index;
        const written = String(data.get(name) ?? "").trim();
        data.delete(name);
        if (written) {
          if (props.multiple) data.append(question.id, written);
          else data.set(question.id, written);
        }
      });
      const missing = props.questions.find(q => q.required && !data.has(q.id));
      if (missing) {
        const fieldName = missing.freeform ? id + "-freeform-" + props.questions.indexOf(missing) : missing.id;
        const input = Array.from(form.elements).find(e => e instanceof HTMLInputElement && e.name === fieldName) as HTMLInputElement | undefined;
        input?.setCustomValidity(missing.freeform ? "방법을 선택하거나 직접 입력해 주세요." : "한 개 이상 선택해 주세요.");
        form.reportValidity();
        return;
      }
      if (props.multiple) {
        props.onSubmit(Object.fromEntries(props.questions.map(q => [q.id, data.getAll(q.id).map(String)])));
      } else {
        props.onSubmit(Object.fromEntries(data));
      }
    }}>
      {props.questions.map((q, qi) => (
        <fieldset key={q.id} aria-describedby={q.description ? id + "-desc-" + qi : undefined}
          onChange={event => {
            for (const input of event.currentTarget.querySelectorAll("input")) input.setCustomValidity("");
            if (q.freeform && !props.multiple && event.target instanceof HTMLInputElement) {
              if (event.target.type === "text" && event.target.value.trim()) {
                for (const option of event.currentTarget.querySelectorAll<HTMLInputElement>('input[type="radio"]')) option.checked = false;
              } else if (event.target.type === "radio") {
                const written = event.currentTarget.querySelector<HTMLInputElement>('input[type="text"]');
                if (written) written.value = "";
              }
            }
          }}
          onKeyDown={event => {
            if (!props.shortcuts || event.altKey || event.ctrlKey || event.metaKey || !(props.shortcuts === "numeric" ? /^[1-9]$/ : /^[a-z]$/i).test(event.key)) return;
            if (event.target instanceof HTMLInputElement && event.target.type === "text") return;
            const index = props.shortcuts === "numeric" ? Number(event.key) - 1 : event.key.toUpperCase().charCodeAt(0) - 65;
            const input = event.currentTarget.querySelectorAll<HTMLInputElement>('input[type="radio"], input[type="checkbox"]')[index];
            if (input) { event.preventDefault(); input.focus(); input.click(); }
          }}>
          <legend className="text-base font-medium leading-normal">{q.label}{q.required && <span className="sr-only"> (필수)</span>}</legend>
          {q.description && <p id={id + "-desc-" + qi} className="text-sm leading-normal text-muted-foreground">{q.description}</p>}
          <div className="mt-4 grid gap-2">
            {q.choices.map((choice, i) => (
              <label key={choice} className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-sm font-medium hover:bg-muted has-[:checked]:border-foreground/40 has-[:checked]:bg-muted has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
                <input type={props.multiple ? "checkbox" : "radio"} name={q.id} value={choice} defaultChecked={q.defaultSelected?.includes(choice)} required={!props.multiple && !q.freeform && q.required}
                  className="size-4 shrink-0 appearance-none rounded-full border border-input bg-background checked:border-(length:--radio-checked-border-width) checked:border-primary" />
                <span className="flex-1">{choice}</span>
                {props.shortcuts && i < (props.shortcuts === "numeric" ? 9 : 26) && <kbd className="grid size-5 place-items-center rounded-md border bg-background text-[0.6875rem] font-normal text-muted-foreground">{props.shortcuts === "numeric" ? i + 1 : String.fromCharCode(65 + i)}</kbd>}
              </label>
            ))}
            {q.freeform && <Input type="text" name={id + "-freeform-" + qi} aria-label={q.freeform.label} placeholder={q.freeform.placeholder} />}
          </div>
        </fieldset>
      ))}
      <Button className="justify-self-end" type="submit" disabled={props.submitDisabled}>{props.submitLabel ?? "응답 제출"}</Button>
    </form>
  );
}
