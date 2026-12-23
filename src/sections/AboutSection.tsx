import { SectionTitle } from "@/components/common/SectionTitle";
import User from "@/assets/icons/User.svg";
import Mail from "@/assets/icons/mail.svg";
import Edu from "@/assets/icons/school.svg";
import License from "@/assets/icons/badge.svg";

interface AboutItem {
  id: string;
  label: string;
  desc: string[]; // 항상 배열로 통일
  icon: string;
}

const ABOUT_ITEMS: AboutItem[] = [
  { id: "profile", label: "이름", desc: ["조민선"], icon: User },
  {
    id: "contact",
    label: "이메일",
    desc: ["cminsun0930@gmail.com"],
    icon: Mail,
  },
  {
    id: "education",
    label: "학력",
    desc: [
      "(2022.03~2026.02)",
      "청운대학교 인천캠퍼스",
      "(멀티미디어학과) 졸업",
    ],
    icon: Edu,
  },
  {
    id: "license",
    label: "자격증",
    desc: ["(2025.09) 정보처리기사", "(2025.02) 컴퓨터활용능력 1급"],
    icon: License,
  },
];

export default function AboutSection() {
  return (
    <SectionTitle title="About me">
      <div className="flex flex-col md:max-w-200 md:w-full md:flex-1  md:flex-row md:items-start">
        {ABOUT_ITEMS.map((item, idx) => {
          const isLast = idx === ABOUT_ITEMS.length - 1;

          return (
            <div
              key={item.id}
              className="flex items-stretch w-full md:flex-1 md:flex-col"
            >
              <div className="flex flex-col items-center md:w-full md:flex-row">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-900 bg-[#FCD503] text-slate-900">
                  <img src={item.icon} alt="" className="h-8 w-8" />
                </div>

                {!isLast && (
                  <div className="my-1 w-px flex-1 bg-slate-700 md:hidden" />
                )}

                <div
                  className={`hidden h-px bg-slate-700 md:block ${
                    isLast ? "w-32" : "flex-1"
                  }`}
                />
              </div>

              <div className="ml-4 pb-8 md:mt-4 md:ml-0 md:pr-6 md:pb-0 text-start">
                <h3 className="font-bold text-slate-900">{item.label}</h3>
                <div className="mt-1 text-sm text-slate-600 leading-relaxed">
                  {item.desc.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionTitle>
  );
}
