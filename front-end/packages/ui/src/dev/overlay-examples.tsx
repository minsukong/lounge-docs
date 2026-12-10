"use client";

import { Button } from "../components/button";
import { Drawer, DrawerBody, DrawerClose, DrawerDescription, DrawerGrip, DrawerPanel, DrawerSwipeArea, DrawerTitle, DrawerTrigger } from "../components/drawer";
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

export function DrawerExample() {
  return (
    <Drawer>
      <div className="flex flex-wrap items-center gap-3">
        <DrawerTrigger render={<Button variant="secondary" />}>드로어 열기</DrawerTrigger>
        <DrawerSwipeArea className="flex min-h-11 cursor-grab items-center rounded-sm border border-border px-4 text-sm active:cursor-grabbing">
          위로 끌어 열기
        </DrawerSwipeArea>
      </div>
      <DrawerPanel className="mx-auto w-full max-w-md rounded-t-[1.25rem]">
        <DrawerGrip className="mx-auto" />
        <DrawerBody className="flex flex-col gap-3 px-5 pb-5">
          <DrawerTitle className="text-lg font-bold">하단 드로어</DrawerTitle>
          <DrawerDescription className="text-sm text-muted-foreground">
            상단 손잡이를 아래로 끌거나 닫기 버튼으로 닫을 수 있습니다.
          </DrawerDescription>
          <DrawerClose render={<Button className="mt-3" />}>닫기</DrawerClose>
        </DrawerBody>
      </DrawerPanel>
    </Drawer>
  );
}
