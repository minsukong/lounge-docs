"use client";

import { Button } from "../components/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../components/dialog";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "../components/sheet";

export function OverlayExamples() {
  return (
    <div className="flex flex-wrap gap-3">
      <Dialog>
        <DialogTrigger render={<Button variant="secondary" />}>다이얼로그 열기</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>동작을 확인해 주세요.</DialogTitle>
            <DialogDescription>닫은 뒤 열기 버튼에 포커스가 돌아오는지 확인해 주세요.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary" />}>취소</DialogClose>
            <DialogClose render={<Button />}>확인</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Sheet>
        <SheetTrigger render={<Button variant="outline" />}>하단 시트 열기</SheetTrigger>
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>하단 시트</SheetTitle>
            <SheetDescription>화면 아래에서 열리는 시트입니다.</SheetDescription>
          </SheetHeader>
          <SheetFooter><SheetClose render={<Button />}>닫기</SheetClose></SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
