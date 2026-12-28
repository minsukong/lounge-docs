import { SubLayout } from "../../components/layout/sub-layout";
import styles from "./processing-screen.module.css";

/** 카드사 응답을 기다리는 화면(H-1 카드 확인, I-3-2 이용권 승인). 뒤로 가기와 중복 요청 막기는 연동 때 처리합니다(TBD). */
export function ProcessingScreen({ title, description, className }: { title: string; description?: string; className?: string }) {
  return (
    <SubLayout className={className} title={title}>
      <div role="status" className="grid flex-1 place-content-center justify-items-center text-center leading-normal">
        <span aria-hidden className={styles.card}><span className={styles.line} /></span>
        <p className="mt-8 text-lg font-bold whitespace-pre-line">{title}</p>
        {description && <p className="mt-1 text-base whitespace-pre-line text-bottom-menu-foreground">{description}</p>}
      </div>
    </SubLayout>
  );
}
