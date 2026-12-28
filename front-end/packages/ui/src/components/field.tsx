"use client";

import { Field as Primitive } from "@base-ui/react/field";
import { Input } from "./input";
import { Label } from "./label";

export function Field({ label, optional, description, descriptionPosition = "after", error, ...control }: {
  label: string;
  /** 라벨 옆 "(선택)" 표시. 문구를 바꾸려면 문자열을 넣습니다. */
  optional?: boolean | string;
  description?: string;
  descriptionPosition?: "before" | "after";
  error?: string;
} & React.ComponentProps<typeof Primitive.Control>) {
  const help = description && <Primitive.Description className="text-sm leading-normal text-muted-foreground">{description}</Primitive.Description>;
  return (
    <Primitive.Root className="grid gap-2" disabled={control.disabled} invalid={error ? true : undefined}>
      <Primitive.Label render={<Label disabled={Boolean(control.disabled)} required={Boolean(control.required)} optional={optional} />}>{label}</Primitive.Label>
      {descriptionPosition === "before" && help}
      <Primitive.Control {...control} render={control.render ?? <Input />} />
      {descriptionPosition === "after" && help}
      <Primitive.Error match={error ? true : "valueMissing"} className="text-xs leading-normal text-destructive">{error ?? "필수 항목을 입력해 주세요."}</Primitive.Error>
    </Primitive.Root>
  );
}
