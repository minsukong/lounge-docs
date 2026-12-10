"use client";

import { Field as Primitive } from "@base-ui/react/field";
import { Input } from "./input";
import { Label } from "./label";

export function Field({ label, description, descriptionPosition = "after", error, ...control }: {
  label: string;
  description?: string;
  descriptionPosition?: "before" | "after";
  error?: string;
} & React.ComponentProps<typeof Primitive.Control>) {
  const help = description && <Primitive.Description className="text-sm leading-normal text-muted-foreground">{description}</Primitive.Description>;
  return (
    <Primitive.Root className="grid gap-2" disabled={control.disabled} invalid={error ? true : undefined}>
      <Primitive.Label render={<Label invalid={Boolean(error)} disabled={Boolean(control.disabled)} required={Boolean(control.required)} />}>{label}</Primitive.Label>
      {descriptionPosition === "before" && help}
      <Primitive.Control {...control} render={control.render ?? <Input />} />
      {descriptionPosition === "after" && help}
      <Primitive.Error match={error ? true : "valueMissing"} className="text-sm text-destructive">{error ?? "필수 항목을 입력해 주세요."}</Primitive.Error>
    </Primitive.Root>
  );
}
