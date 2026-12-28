// Figma 최종본(2026-12-28) 화면 그림. 단순 도형이라 SVG를 그대로 옮기고 색은 토큰(currentColor·primary)으로 맞춘다.

/** D-5 비밀번호 재설정 완료: 비밀번호 칸 + 방패 체크(Figma 8134:35248). */
export function PasswordResetIllustration({ className }: { className?: string }) {
  return (
    <svg width="54" height="33" viewBox="0 0 54 33" fill="none" aria-hidden className={className}>
      <path d="M4 .75h38A3.25 3.25 0 0 1 45.25 4v14A3.25 3.25 0 0 1 42 21.25H4A3.25 3.25 0 0 1 .75 18V4A3.25 3.25 0 0 1 4 .75Z" stroke="currentColor" strokeWidth="1.5" />
      <path fill="currentColor" d="M11.205 14h-1.41l.135-2.034-1.725 1.135-.705-1.194 1.86-.9-1.86-.913.705-1.195 1.725 1.135L9.795 8h1.41l-.135 2.034 1.725-1.135.705 1.195-1.86.9 1.86.9-.705 1.194-1.725-1.135.135 2.034Zm8 0h-1.41l.135-2.034-1.725 1.135-.705-1.194 1.86-.9-1.86-.913.705-1.195 1.725 1.135L17.795 8h1.41l-.135 2.034 1.725-1.135.705 1.195-1.86.9 1.86.9-.705 1.194-1.725-1.135.135 2.034Zm8 0h-1.41l.135-2.034-1.725 1.135-.705-1.194 1.86-.9-1.86-.913.705-1.195 1.725 1.135L25.795 8h1.41l-.135 2.034 1.725-1.135.705 1.195-1.86.9 1.86.9-.705 1.194-1.725-1.135.135 2.034Z" />
      <path className="fill-primary" d="M53.596 20.848c0 6.749-4.724 10.123-10.339 12.08a1.35 1.35 0 0 1-.904-.013C36.724 30.971 32 27.597 32 20.848V11.4a1.35 1.35 0 0 1 1.35-1.35c2.7 0 6.074-1.62 8.422-3.671a1.6 1.6 0 0 1 2.052 0c2.362 2.065 5.723 3.671 8.423 3.671a1.35 1.35 0 0 1 1.35 1.35v9.448Z" />
      <path d="m38.749 19.498 2.7 2.7 5.399-5.4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** E-3 이미 가입한 회원: 사람 + 체크(Figma 8134:35345). */
export function ExistingMemberIllustration({ className }: { className?: string }) {
  return (
    <svg width="57" height="55" viewBox="0 0 57 55" fill="none" aria-hidden className={className}>
      <path d="M1.5 46.5a19.9 19.9 0 0 1 3.134-10.85 19.6 19.6 0 0 1 8.402-7.38 19.3 19.3 0 0 1 10.981-1.548c2.284.35 4.477 1.108 6.483 2.227M33.35 14c0 6.904-5.485 12.5-12.25 12.5S8.85 20.904 8.85 14 14.335 1.5 21.1 1.5 33.35 7.096 33.35 14Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="43.5" cy="41.5" r="13" className="fill-primary" />
      <path d="m38.5 41.5 3.333 3 6.667-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
