"use client";

import { useState } from "react";
import { Button } from "@lounge/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@lounge/ui/dialog";
import { AuthField } from "../auth/auth-fields";
import { SalesActions } from "./sales-layout";

/** 쿠폰 등록(SC-ORD-F010000). 카드사 제휴 쿠폰은 카드번호 앞 6자리도 받습니다. */
export function CouponDialog({ open, withCardNumber = false, error, onClose, onRegister }: { open: boolean; withCardNumber?: boolean; error?: string; onClose: () => void; onRegister?: (values: { coupon: string; card?: string }) => void }) {
  const [coupon, setCoupon] = useState("");
  const [card, setCard] = useState("");
  return (
    <Dialog open={open} onOpenChange={(next) => { if (!next) onClose(); }}>
      <DialogContent showCloseButton={false} className="max-w-80 gap-0 rounded-md ring-0" overlayClassName="bg-black/30 supports-backdrop-filter:backdrop-blur-sm">
        <DialogTitle className="py-1.5 text-lg leading-normal font-bold">쿠폰 등록</DialogTitle>
        <div className="grid gap-4">
          <AuthField label="쿠폰번호" placeholder="쿠폰번호 입력" value={coupon} error={error} onChange={(event) => setCoupon(event.currentTarget.value)} />
          {withCardNumber && <AuthField label="카드번호 앞자리 입력" inputMode="numeric" placeholder="카드번호 앞 6자리" value={card} onChange={(event) => setCard(event.currentTarget.value.replace(/\D/g, "").slice(0, 6))} />}
        </div>
        <SalesActions className="mt-6"><Button size="lg" variant="secondary" onClick={onClose}>취소</Button><Button size="lg" onClick={() => onRegister?.({ coupon, card: withCardNumber ? card : undefined })}>등록</Button></SalesActions>
      </DialogContent>
    </Dialog>
  );
}
