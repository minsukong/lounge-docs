import { LoungeIcon } from "@lounge/ui/icon";
import type { Period } from "../../components/period-sheet";
import type { PointEntry } from "./point-screen";
import type { ProfileEditProps } from "./profile-edit-screen";

/** Story 확인용 예시 데이터(Figma 문구 그대로). 실제 값은 화면을 쓰는 쪽에서 넘깁니다. */
export const samplePoints: PointEntry[] = [
  { id: "1", kind: "적립", title: "로그인", date: "2026-00-00", amount: 10 },
  { id: "2", kind: "사용", title: "상품구매 [2020011254541]", date: "2026-00-00", amount: -10 },
  { id: "3", kind: "소멸", title: "유효기간 만료", date: "2026-00-00", amount: -10 },
];
export const sampleToday = "2026-12-16";
export const samplePeriod: Period = { start: "2025-12-16", end: sampleToday };
export const reversedPeriod: Period = { start: "2026-12-10", end: "2026-11-01" };

/** 아이디와 연결된 SNS 계정을 함께 보여 줍니다. */
const accounts = <>dfsjkdjkdf@naver.com<span className="mt-1 flex items-center justify-end gap-1.5"><LoungeIcon name="link-kakao" size={18} aria-label="카카오" />djfkldfk@kakao.com</span></>;
const person = (name: string, gender: string) => [{ label: "이름", value: name }, { label: "성별", value: gender }, { label: "휴대폰번호", value: "010-****-0000" }];
export const sampleProfile: ProfileEditProps = {
  summary: [{ label: "아이디", value: accounts }, ...person("홍*순", "여")],
  identityEditable: true,
  email: "odjdkfkf@na.o.kr",
  englishName: "PARK SUNMI",
};
export const foreignProfile: ProfileEditProps = {
  ...sampleProfile,
  summary: [{ label: "아이디", value: "KAKAO@NAKA.CO.KR" }, ...person("PARK *****IANDREA", "여")],
  identityEditable: false,
  englishName: "PARK SUNMIANDREA",
};
export const childProfile: ProfileEditProps = {
  ...sampleProfile,
  summary: [{ label: "아이디", value: accounts }, ...person("박*선", "여")],
  guardian: [{ label: "보호자 이름", value: "홍*순" }, { label: "성별", value: "여" }, { label: "휴대폰번호", value: "010-****-0000" }],
  identityEditable: false,
  englishName: "PARK MISUN",
};
