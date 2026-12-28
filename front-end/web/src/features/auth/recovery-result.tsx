import { LoungeIcon } from "@lounge/ui/icon";
import { Button } from "@lounge/ui/button";
import { AuthMethodIcon } from "./auth-method-icon";
import { AuthActions, AuthHeading, AuthTextButton } from "./auth-layout";
import { PasswordResetIllustration } from "./auth-illustrations";
import type { AccountMatch, AuthActionHandler } from "./auth.types";

// Figma C-5: 계정마다 테두리 카드(아바타 + 아이디 + 가입일 / 가입 수단 아이콘), 카드 사이 8px.
function MatchedAccounts({ accounts }: { accounts: AccountMatch[] }) {
  return (
    <ul className="flex w-full flex-col gap-2">
      {accounts.map(({ maskedId, joinedAt, method }, index) => (
        <li className="flex items-center gap-3 rounded-md border border-border px-5 py-3 text-left text-sm leading-normal" key={[maskedId, method, joinedAt, index].join("-")}>
          <LoungeIcon name="avatar-small" size={48} />
          <div className="flex min-w-0 flex-col gap-1">
            <p className="break-all">{maskedId}</p>
            {(joinedAt || method) && (
              <div className="flex items-center gap-1">
                {joinedAt && <span>{joinedAt}</span>}
                {joinedAt && method && <span aria-hidden>/</span>}
                {method && <AuthMethodIcon method={method} compact />}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function RecoveryResult({ accounts, onAction }: {
  accounts?: AccountMatch[];
  onAction: AuthActionHandler;
}) {
  return (
    <>
      {accounts ? (
        <div className="flex flex-col items-center gap-9 pt-5 text-center">
          <div className="flex flex-col gap-2">
            <AuthHeading className="leading-[1.3]">회원님의 아이디</AuthHeading>
            <p className="text-sm leading-normal text-muted-foreground">가입일이 최근인 순서로 보여드려요.</p>
          </div>
          <MatchedAccounts accounts={accounts} />
          <AuthTextButton onClick={() => onAction({ type: "show-recovery", kind: "reset-password" })}>비밀번호 찾기</AuthTextButton>
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 py-5 text-center">
          <PasswordResetIllustration className="text-foreground" />
          <AuthHeading>비밀번호 재설정이 완료되었습니다.</AuthHeading>
          <p className="text-sm leading-normal">더 라운지를 이용해 주셔서 감사합니다.<br />로그인 후 서비스를 이용해주세요.</p>
        </div>
      )}
      <AuthActions>
        <Button type="button" variant="secondary" size="lg" onClick={() => onAction({ type: "home" })}>메인으로</Button>
        <Button type="button" size="lg" onClick={() => onAction({ type: "back-to-login" })}>로그인하기</Button>
      </AuthActions>
    </>
  );
}
