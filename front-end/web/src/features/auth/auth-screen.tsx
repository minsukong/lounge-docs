"use client";

import { useState } from "react";
import { AuthAlert, AuthLayout } from "./auth-layout";
import { GuardianScreen } from "./guardian-screen";
import { IdentityScreen } from "./identity-screen";
import { LoginPicker, PasswordLogin } from "./login-screens";
import { PinScreen } from "./pin-screen";
import { ProfileScreen } from "./profile-screen";
import { RecoveryScreen } from "./recovery-screen";
import { SignupComplete } from "./signup-complete";
import { ExistingAccount, MemberTypeScreen, SignupCredentials, SignupMethod } from "./signup-entry";
import { TermsScreen } from "./terms-screen";
import type { AuthActionHandler, AuthView } from "./auth.types";

type Props = { view: AuthView; onAction: AuthActionHandler; title?: string };

function titleFor(view: AuthView) {
  switch (view.screen) {
    case "login":
    case "password-login":
      return "로그인";
    case "pin":
      return view.mode === "login" ? "로그인" : "잠금 비밀번호 설정";
    case "recovery":
      return view.kind === "find-id" ? "아이디 찾기" : "비밀번호 찾기";
    case "signup-complete":
      return "회원가입 완료";
    default:
      return "회원가입";
  }
}

function AuthContent({ view, onAction }: Props) {
  switch (view.screen) {
    case "login": return <LoginPicker view={view} onAction={onAction} />;
    case "password-login": return <PasswordLogin view={view} onAction={onAction} />;
    case "pin": return <PinScreen mode={view.mode} filledSlots={view.filledSlots} onAction={onAction} />;
    case "recovery": return <RecoveryScreen view={view} onAction={onAction} />;
    case "member-type": return <MemberTypeScreen selected={view.selected} onAction={onAction} />;
    case "identity": return <IdentityScreen subject={view.subject} onAction={onAction} />;
    case "existing-account": return <ExistingAccount joinedAt={view.joinedAt} maskedId={view.maskedId} provider={view.provider} onAction={onAction} />;
    case "signup-method": return <SignupMethod member={view.member} onAction={onAction} />;
    case "credentials": return <SignupCredentials member={view.member} accountId={view.accountId} accountIdError={view.accountIdError} onAction={onAction} />;
    case "terms": return <TermsScreen view={view} onAction={onAction} />;
    case "profile": return <ProfileScreen view={view} onAction={onAction} />;
    case "guardian": return <GuardianScreen view={view} onAction={onAction} />;
    case "signup-complete": return <SignupComplete view={view} onAction={onAction} />;
  }
}

export function AuthScreen({ view, onAction, title }: Props) {
  const [dismissedNotice, setDismissedNotice] = useState<string>();
  const notice = "notice" in view ? view.notice : undefined;
  const noticeKey = notice?.id ?? notice?.message;

  return (
    <AuthLayout
      title={title ?? titleFor(view)}
      // 잠금 비밀번호 설정(가입 완료 뒤)은 뒤로 가기 대신 닫기만 있다(Figma G-3).
      closeOnly={view.screen === "pin" && view.mode !== "login"}
      onBack={() => onAction({ type: view.screen === "pin" && view.mode !== "login" ? "close" : "back" })}
    >
      <AuthContent view={view} onAction={onAction} />
      {notice && (
        <AuthAlert
          open={noticeKey !== dismissedNotice}
          notice={notice}
          onDismiss={() => setDismissedNotice(noticeKey)}
          onConfirm={() => {
            if (notice.onConfirmAction) onAction({ type: notice.onConfirmAction });
          }}
        />
      )}
    </AuthLayout>
  );
}
