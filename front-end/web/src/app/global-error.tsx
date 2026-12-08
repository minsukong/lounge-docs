"use client";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="ko">
      <body style={{ margin: "3rem 1.25rem", fontFamily: "system-ui, sans-serif" }}>
        <main role="alert" style={{ maxWidth: "28rem", marginInline: "auto" }}>
          <h1>화면을 표시할 수 없습니다.</h1>
          <p>잠시 후 다시 시도해 주세요.</p>
          <button type="button" onClick={reset} style={{ minHeight: "2.5rem", paddingInline: "0.625rem" }}>
            다시 시도
          </button>
        </main>
      </body>
    </html>
  );
}
