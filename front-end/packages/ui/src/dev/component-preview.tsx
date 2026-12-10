"use client";

import { useId } from "react";
import { LoungeIcon } from "../components/icon";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { Checkbox } from "../components/checkbox";
import { Input } from "../components/input";
import { Label } from "../components/label";
import { Textarea } from "../components/textarea";
import { OverlayExamples } from "./overlay-examples";

export function ComponentPreview() {
  const id = useId();

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 py-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">lounge 공통 UI</h1>
        <p className="text-sm leading-normal text-muted-foreground">버튼 종류와 크기, 입력 상태, 팝업 동작을 확인할 수 있어요.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>버튼과 배지</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Third</Button>
              <Button variant="destructive">Destructive</Button>
              <Button size="icon-sm" variant="ghost" aria-label="추가"><LoungeIcon name="plus" aria-hidden="true" /></Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge>기본</Badge>
              <Badge variant="secondary">보조</Badge>
              <Badge variant="destructive">사용 중지</Badge>
              <Badge variant="outline">안내</Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>입력과 선택</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor={id + "-email"}>이메일</Label>
              <Input id={id + "-email"} type="email" placeholder="name@example.com" />
            </div>
            <div className="space-y-1">
              <Label htmlFor={id + "-note"}>메모</Label>
              <Textarea
                id={id + "-note"}
                rows={2}
                aria-invalid
                aria-describedby={id + "-note-error"}
                placeholder="메모를 입력해 주세요."
              />
              <p id={id + "-note-error"} className="text-sm text-destructive">메모를 입력해 주세요.</p>
            </div>
            <div className="flex min-h-11 items-center gap-2">
              <Checkbox id={id + "-select"} />
              <Label htmlFor={id + "-select"} className="min-h-11">항목 선택</Label>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>팝업</CardTitle></CardHeader>
          <CardContent><OverlayExamples /></CardContent>
        </Card>
      </div>
    </div>
  );
}
