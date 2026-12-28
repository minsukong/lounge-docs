"use client";

import type { ComponentProps, ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { Checkbox } from "@lounge/ui/checkbox";
import { Input } from "@lounge/ui/input";
import { Label } from "@lounge/ui/label";
import { cn } from "@lounge/ui/utils";
import { LoungeIcon } from "@lounge/ui/icon";

type FieldProps = ComponentProps<typeof Input> & {
  label: string;
  hideLabel?: boolean;
  help?: string;
  error?: string;
  action?: ReactNode;
  password?: boolean;
  inlineLabel?: boolean;
  /** 라벨 옆 필수 표시(빨간 *). */
  requiredMark?: boolean;
  /** 입력값 지우기(x) 버튼. 비밀번호 칸은 기본으로 보입니다(Figma A-4). */
  clearable?: boolean;
  /** 입력칸 오른쪽 안쪽에 붙는 내용(예: 인증 남은 시간). */
  trailing?: ReactNode;
};

function clearInput(input: HTMLInputElement | null) {
  if (!input) return;
  // react-hook-form(uncontrolled)과 일반 onChange 모두 알 수 있게 실제 input 이벤트로 비운다.
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input, "");
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.focus();
}

export function AuthField({ label, hideLabel, help, error, action, password, className, inlineLabel, requiredMark, clearable = password, trailing, ref, onChange, ...props }: FieldProps) {
  const id = useId();
  const [revealed, setRevealed] = useState(false);
  const input = useRef<HTMLInputElement | null>(null);
  const [filled, setFilled] = useState(Boolean(props.value ?? props.defaultValue));
  // react-hook-form은 기본값을 ref로 넣으므로 그린 뒤 실제 값으로 다시 확인한다.
  useEffect(() => { if (input.current?.value) setFilled(true); }, []);
  const showClear = clearable && filled && !props.readOnly && !props.disabled;
  const trailingCount = (password ? 1 : 0) + (showClear ? 1 : 0);
  const type = password ? (revealed ? "text" : "password") : props.type;
  return (
    <div className={cn(
      "min-w-0 gap-2",
      inlineLabel ? "grid grid-cols-[2.9375rem_minmax(0,1fr)] items-center" : "flex flex-col",
      className,
    )}>
      <Label htmlFor={id} required={requiredMark} className={cn("text-sm leading-normal", hideLabel && "sr-only")}>{label}</Label>
      <div className="flex items-center gap-2">
        <div className="relative min-w-0 flex-1">
          <Input
            {...props}
            ref={(node: HTMLInputElement | null) => {
              input.current = node;
              if (typeof ref === "function") ref(node);
              else if (ref) ref.current = node;
            }}
            onChange={(event) => { setFilled(event.currentTarget.value !== ""); onChange?.(event); }}
            id={id}
            type={type}
            data-filled={filled ? "" : undefined}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || help ? id + "-message" : undefined}
            className={cn(trailingCount === 1 && "pr-9", trailingCount === 2 && "pr-15", trailing ? "pr-16" : undefined, inlineLabel && "h-8")}
          />
          {(trailingCount > 0 || trailing) && (
            <div className="absolute inset-y-0 right-2.5 flex items-center gap-2">
              {trailing}
              {showClear && (
                <button type="button" aria-label="입력 지우기" onClick={() => clearInput(input.current)}
                  className="grid size-5 place-items-center rounded-full outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)">
                  <span className="grid size-4 place-items-center rounded-full bg-muted"><LoungeIcon name="x" className="size-3" aria-hidden /></span>
                </button>
              )}
              {password && (
                <button type="button" aria-label={revealed ? "비밀번호 숨기기" : "비밀번호 보기"} aria-pressed={revealed} onClick={() => setRevealed(!revealed)}
                  className="grid size-5 place-items-center rounded-sm outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)">
                  <LoungeIcon name={revealed ? "eye-off" : "eye"} className="size-4" aria-hidden />
                </button>
              )}
            </div>
          )}
        </div>
        {action}
      </div>
      {(error || help) && (
        <p id={id + "-message"} role={error ? "alert" : undefined} className={cn("text-xs leading-normal", inlineLabel && "col-span-2", error ? "text-destructive" : "text-muted-foreground")}>
          {error ?? help}
        </p>
      )}
    </div>
  );
}

export function AuthCheck({ label, checked, indeterminate, onChange, className }: {
  label: ReactNode;
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}) {
  const id = useId();
  return (
    <Label htmlFor={id} className={cn("flex min-h-8 cursor-pointer items-start gap-2 py-1 text-sm leading-normal font-normal", className)}>
      <Checkbox id={id} checked={checked} indeterminate={indeterminate} onCheckedChange={onChange} className="mt-0.5" />
      <span>{label}</span>
    </Label>
  );
}

export function PasswordPair({ password, confirmation, errors, labels = ["비밀번호", "비밀번호 확인"], help, className }: {
  password: ComponentProps<typeof Input>;
  confirmation: ComponentProps<typeof Input>;
  errors?: { password?: string; confirmation?: string };
  labels?: readonly [string, string];
  /** 확인 칸 아래 안내(오류가 없을 때). */
  help?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <AuthField
        {...password} label={labels[0]} requiredMark password autoComplete="new-password"
        placeholder="영문+숫자+특수문자 8~20자" error={errors?.password}
      />
      <AuthField
        {...confirmation} label={labels[1]} requiredMark password autoComplete="new-password"
        placeholder="비밀번호를 다시 입력해주세요." error={errors?.confirmation} help={help}
      />
    </div>
  );
}

export const passwordRules = {
  required: "비밀번호를 입력해주세요.",
  validate: (value: string) =>
    (value.length >= 8 && value.length <= 20 && /[a-z]/i.test(value) && /[0-9]/.test(value) && /[^a-z0-9\s]/i.test(value))
    || "비밀번호는 영문, 숫자, 특수문자를 조합하여 8~20자로 입력해주세요.",
};
