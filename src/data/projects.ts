import portfolioImg from "@/assets/portfolio.png";
import cinenoteImg from "@/assets/cinenote.png";
import jejuImg from "@/assets/jeju.png";

export interface ProjectDetail {
  overview: string;
  features?: string[];
  troubleshooting?: { title: string; problem: string; solution: string }[];
  retrospective?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  type: "개인 프로젝트" | "팀 프로젝트";
  image: string;
  stacks: string[];
  summary: string;
  githubUrl: string;
  demoUrl?: string;
  readme?: string;
  figmaUrl?: string;
  detail?: ProjectDetail;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "portfolio",
    title: "포트폴리오 웹사이트",
    period: "2026.12.16 ~ 2026.12.23",
    type: "개인 프로젝트",
    image: portfolioImg,
    stacks: ["TypeScript", "React", "Tailwind CSS","Gemini AI"],
    summary: "React, TypeSciprt를 이용하여 작업한 프로젝트입니다.",
    githubUrl: "https://github.com/minsun0930/portfolio",
    demoUrl: "https://ms-portfolio-dev.vercel.app/",
    detail: {
    overview: [
      'Figma로 UI/UX 레이아웃을 설계하고 React·TypeScript·Tailwind CSS로 구현한 단일 페이지 포트폴리오입니다.',
      '프로젝트 데이터를 분리하고 공통 컴포넌트를 모듈화해 유지보수성과 반응형 사용성을 높이는 데 집중했습니다.',
    ].join('\n'),
    features: [
      '타이핑 애니메이션 히어로 및 섹션 앵커 스크롤 구현',
      '데이터 기반 카드 그리드 및 상세 모달(ESC·외부 클릭 닫기, 스크롤 잠금)',
      '반응형 레이아웃',
    ],
    troubleshooting: [
      {
        title: '모달 내 긴 본문 스크롤 및 상단 정보 고정',
        problem:
          '상세 README 내용이 길어질수록 모달 전체가 길어져 닫기 버튼과 링크 접근성이 떨어짐',
        solution:
          '모달 컨테이너를 flex-col로 잡고 상단 헤더(shrink-0)는 고정, 본문 영역만 flex-1 overflow-y-auto 내부 스크롤로 분리',
      },
    ],
  },
  },
  {
    id: "cinenote",
    title: "CINENOTE - 영화 기록 사이트",
    period: "2026.09.14 ~ 2026.10.05",
    type: "개인 프로젝트",
    image: cinenoteImg,
    stacks: [
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Zustand",
      "TanStack Query",
    ],
    summary:
      "단순히 영화 검색뿐만 아니라 사용자가 찜 / 리뷰를 남기며 기록 날짜가 시각화 되어 캘린더 UI에 노출됩니다",
    githubUrl: "https://github.com/minsun0930/cine-note",
    demoUrl: "https://cine-note-opal.vercel.app/",
    figmaUrl:
      "https://www.figma.com/design/Pf2RbLZFqki0fBY2VLGvJ5/%EC%98%81%ED%99%94-%EA%B8%B0%EB%A1%9D-%EC%82%AC%EC%9D%B4%ED%8A%B8?node-id=374-8567&t=x3Maaq0ZpZ1vKnGS-1",
    detail: {
      overview:
        "TMDB API 기반 영화 검색과 Supabase 인증·리뷰 기록을 제공하는 웹 앱입니다.\n마이페이지 캘린더에 감상 기록이 날짜별로 시각화되도록 구성해 꾸준히 방문하고 기록하는 재미를 더했습니다.",
      features: [
        "TMDB API 기반 영화 데이터 연동 및 검색",
        "Supabase 인증 및 평점·리뷰 CRUD",
        "TanStack Query 서버 상태 캐싱 및 Zustand 전역 상태 관리",
        "Tailwind CSS 반응형 UI 및 다크모드 구현",
      ],
      troubleshooting: [
        {
          title: "영화 슬라이더 드래그 후 카드 클릭 오작동",
          problem:
            "슬라이더를 드래그한 뒤 마우스를 놓을 때 의도치 않게 카드 클릭 이벤트가 발생해 상세 페이지로 이동함",
          solution:
            "포인터 이동 거리를 기준으로 드래그 여부를 판별하고, 드래그 직후에는 카드 클릭 핸들러가 실행되지 않도록 차단",
        },
    
        {
          title: "동일 사용자의 중복 리뷰 제출 방지",
          problem:
            "네트워크 지연이나 재시도 상황에서 같은 리뷰가 중복 저장될 위험이 있음",
          solution:
            "Supabase reviews 테이블에 Unique 제약 조건을 설정해 DB 레벨에서 데이터 무결성을 확보",
        },
        {
          title: "비동기 검색·조회 시 로딩 지연",
          problem:
            "검색 및 탭 전환 시 불필요한 API 재요청으로 화면 전환이 늦어짐",
          solution:
            "TanStack Query 캐싱과 쿼리 키 관리를 적용해 동일 요청을 재사용하고 스켈레톤 UI로 체감 지연 감소",
        },
      ],
    },
  },
  {
    id: "jeju",
    title: "제주 관광 홈페이지 리디자인 및 반응형 구현",
    period: "2024.03.02 ~ 2024.06.15",
    type: "팀 프로젝트",
    image: jejuImg,
    stacks: ["HTML", "CSS"],
    summary: "바닐라 HTML/CSS로 디자인부터 작업한 프로젝트입니다.",
    githubUrl: "https://github.com/minsun0930/project-JejuVisit-01",
    demoUrl: "https://projectvisitjeju.vercel.app/",
    detail: {
    overview: [
      '2024년 기준 VisitJeju 관광 사이트의 UI/UX 사용성 문제를 분석하고, PC·태블릿·모바일에 대응하도록 리디자인한 개인 프로젝트입니다. 2026년에 로고와 Footer를 수정한 뒤 재배포했습니다. [기능은 구현하지 않고 오로지 화면만 구현한 프로젝트입니다.]',
    ].join('\n'),
    features: [
      'Adobe XD 기반 멀티 디바이스(PC·태블릿·모바일) 와이어프레임 및 레이아웃 설계',
      'HTML5·CSS3 반응형 그리드 및 화면 크기별 UI 구현',
      '로고·Footer 정비 및 정적 배포 파이프라인 반영',
    ],
    troubleshooting: [
      {
        title: '디바이스별 해상도 차이로 인한 레이아웃 깨짐',
        problem:
          '기존 포털의 정보 밀도가 높아 태블릿·모바일 전환 시 요소 간격과 비율이 어긋남',
        solution:
          '설계 단계부터 브레이크포인트별 구조를 나누고 CSS3 반응형 규칙으로 재정비해 멀티 디바이스 기초 구조를 확보',
      },
    ],
  },
  },
];
