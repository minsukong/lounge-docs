"use client";

import type { ComponentProps, ReactNode } from "react";
import { useId, useState } from "react";
import { Button } from "@lounge/ui/button";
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
};

export function AuthField({ label, hideLabel, help, error, action, password, className, inlineLabel, ...props }: FieldProps) {
  const id = useId();
  const [revealed, setRevealed] = useState(false);
  const type = password ? (revealed ? "text" : "password") : props.type;
  return (
    <div className={cn(
      "min-w-0 gap-2",
      inlineLabel ? "grid grid-cols-[2.9375rem_minmax(0,1fr)] items-center" : "flex flex-col",
      className,
    )}>
      <Label htmlFor={id} className={cn("text-sm leading-normal", hideLabel && "sr-only")}>{label}</Label>
      <div className="flex items-center gap-2">
        <div className="relative min-w-0 flex-1">
          <Input
            {...props}
            id={id}
            type={type}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || help ? id + "-message" : undefined}
            className={cn(password && "pr-11", inlineLabel && "h-8")}
          />
          {password && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute top-0 right-0 text-muted-foreground"
              aria-label={revealed ? "비밀번호 숨기기" : "비밀번호 보기"}
              aria-pressed={revealed}
              onClick={() => setRevealed(!revealed)}
            >
              {revealed ? <LoungeIcon name="eye-off" className="size-4" aria-hidden /> : <LoungeIcon name="eye" className="size-4" aria-hidden />}
            </Button>
          )}
        </div>
        {action}
      </div>
      {(error || help) && (
        <p id={id + "-message"} role={error ? "alert" : undefined} className={cn("text-sm", inlineLabel && "col-span-2", error ? "text-destructive" : "text-muted-foreground")}>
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

export function PasswordPair({ password, confirmation, errors, hideLabel, className }: {
  password: ComponentProps<typeof Input>;
  confirmation: ComponentProps<typeof Input>;
  errors?: { password?: string; confirmation?: string };
  hideLabel?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col", hideLabel ? "gap-2" : "gap-5", className)}>
      <AuthField
        {...password} label="비밀번호" hideLabel={hideLabel} password autoComplete="new-password"
        placeholder={hideLabel ? "비밀번호 입력해주세요.(영문+숫자+특수문자 8자)" : "영문+숫자+특수기호 8자이상"} error={errors?.password}
      />
      <AuthField
        {...confirmation} label="비밀번호 확인" hideLabel={hideLabel} password autoComplete="new-password"
        placeholder={hideLabel ? "비밀번호를 다시 한번 입력해주세요." : "비밀번호를 다시 입력해주세요."} error={errors?.confirmation}
      />
    </div>
  );
}

export const passwordRules = {
  required: "비밀번호를 입력해주세요.",
  minLength: { value: 8, message: "비밀번호는 8자 이상으로 입력해주세요." },
  validate: (value: string) =>
    (/[a-z]/i.test(value) && /[0-9]/.test(value) && /[^a-z0-9\s]/i.test(value)) || "영문, 숫자, 특수문자를 포함해주세요.",
};
