export type Audience = "domestic" | "foreign";
export type MemberType = Audience | "child";
export type SocialProvider = "kakao" | "naver" | "google" | "apple";
export type LoginMethod = SocialProvider | "biometric" | "pin";
export type IdentityMethod = "certificate" | "phone" | "card" | "kakao-bank" | "toss";
export type RecoveryKind = "find-id" | "reset-password";
export type Channel = "phone" | "email";
export type Purpose = RecoveryKind | "profile-email";
export type PinMode = "login" | "create" | "confirm";
export type MonthlyLimit = 100000 | 150000 | 200000;

export type ContactFields = {
  accountId: string;
  name: string;
  contact: string;
};

type Challenge = {
  destination: ContactFields;
  code?: string;
  remainingSeconds: number;
};

export type AccountMatch = {
  maskedId: string;
  joinedAt?: string;
  method?: LoginMethod;
};

export type VerificationView =
  | { step: "request"; values?: Partial<ContactFields>; stacked?: boolean }
  | (Challenge & { step: "verify" | "expired" })
  | { step: "reset"; accountId: string }
  | { step: "found"; accounts: AccountMatch[] }
  | { step: "complete" };

export type AuthNotice = {
  id?: string;
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** 확인 버튼을 누르면 이어서 보낼 동작. */
  onConfirmAction?: "start-social-signup" | "back-to-login" | "signup" | "link-social" | "home";
};

export type ProfileDetails = {
  accountId?: string;
  name?: string;
  sex?: string;
  phone?: string;
  guardian?: { name: string; phone: string; email: string };
};

export type AuthView =
  | { screen: "login"; audience?: Audience; providers?: readonly SocialProvider[]; recent?: SocialProvider; notice?: AuthNotice }
  | { screen: "password-login"; accountId?: string; rememberId?: boolean; notice?: AuthNotice }
  | { screen: "pin"; mode: PinMode; filledSlots?: number; notice?: AuthNotice }
  | { screen: "recovery"; kind: RecoveryKind; channel?: Channel; verification: VerificationView; notice?: AuthNotice }
  | { screen: "member-type"; selected?: MemberType }
  | { screen: "identity"; subject?: "member" | "guardian"; social?: boolean; notice?: AuthNotice }
  | { screen: "existing-account"; joinedAt?: string; maskedId: string; provider?: SocialProvider }
  | { screen: "signup-method"; member: MemberType }
  | { screen: "credentials"; member: MemberType; accountId?: string; accountIdError?: string }
  | { screen: "terms"; member: MemberType; social?: boolean; detail?: TermId; highlightedTerm?: TermId; accepted?: TermId[]; documents?: Partial<Record<TermId, string>>; effectiveDates?: Partial<Record<TermId, string>> }
  | { screen: "profile"; member: MemberType; details?: ProfileDetails; passportName?: string; email?: string; codeSent?: boolean; remainingSeconds?: number; verifiedEmail?: string; notice?: AuthNotice }
  | { screen: "guardian"; email?: string; consentOpen?: boolean; consentChecked?: boolean }
  | { screen: "signup-complete"; social?: boolean; member: MemberType; name: string; connectedProvider?: SocialProvider; toast?: string };

export type TermId =
  | "service" | "privacy" | "third-party" | "overseas"
  | "email" | "sms" | "push" | "marketing";

export type AuthAction =
  | { type: "back" | "close" | "cancel" | "home" | "back-to-login" | "start-social-signup" | "signup" | "register-card" | "link-social" }
  | { type: "show-recovery"; kind: RecoveryKind }
  | { type: "select-member"; member: MemberType }
  | { type: "select-password"; member?: MemberType }
  | { type: "select-pin" | "reset-pin" }
  | { type: "pin-entered"; mode: PinMode; pin: string }
  | { type: "biometric"; intent: "login" | "link" }
  | { type: "social"; provider: SocialProvider; intent: "login" | "signup" | "link"; member?: MemberType }
  | { type: "login"; accountId: string; password: string; rememberId: boolean }
  | { type: "verify-identity"; method: IdentityMethod; subject: "member" | "guardian" }
  | { type: "send-code"; purpose: Purpose; channel: Channel; destination: ContactFields }
  | { type: "confirm-code"; purpose: Purpose; channel: Channel; destination: ContactFields; code: string }
  | { type: "reset-password"; password: string }
  | { type: "check-account-id"; member: MemberType; accountId: string }
  | { type: "set-credentials"; member: MemberType; accountId: string; password: string }
  | { type: "accept-terms"; member: MemberType; terms: TermId[] }
  | { type: "update-profile"; member: MemberType; name?: string; passportName: string }
  | { type: "guardian-consent"; email: string; monthlyLimit: MonthlyLimit };

export type AuthActionHandler = (action: AuthAction) => void;
