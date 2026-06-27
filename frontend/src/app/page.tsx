"use client";

import type { CSSProperties } from "react";
import { useState } from "react";

const keywords = ["산업공학", "데이터분석", "최적화", "AI", "머신러닝", "딥러닝", "모델링"];

const starStyles = Array.from({ length: 86 }, (_, index) => {
  const seed = index + 1;
  const size = 1 + ((seed * 17) % 34) / 10;
  const duration = 7 + ((seed * 23) % 18);
  const delay = -((seed * 19) % 24);
  const opacity = 0.18 + ((seed * 29) % 72) / 100;

  return {
    "--star-left": `${(seed * 47) % 100}%`,
    "--star-top": `${-18 - ((seed * 31) % 95)}vh`,
    "--star-size": `${size}px`,
    "--star-opacity": opacity.toFixed(2),
    "--star-duration": `${duration}s`,
    "--star-delay": `${delay}s`,
    "--star-drift": `${((seed * 13) % 90) - 45}px`,
  } as CSSProperties;
});

const profile = {
  name: "황현석",
  role: "Industrial Engineering / Data Analysis",
  intro:
    "산업공학을 전공하며, 데이터 분석과 최적화 기반 문제 해결 역량을 키워온 황현석입니다. 여러 대외활동을 통해 역량을 쌓았고, 최근 LH 공모전에서는 교통사고 데이터 분석, 공간 클러스터링, 회귀모델 기반 위험요인 도출 프로젝트를 수행했습니다.",
  ambition: "앞으로는 데이터와 AI를 활용해 산업현장의 비효율을 개선하고 싶습니다.",
};

const project = {
  title: "신도시 교통사고 데이터 기반 위험도 분석",
  period: "2025.01 - 2025.03",
  role: "데이터 분석 담당 / EDA 및 모델링 전담",
  summary: "교통사고, 교통량, 유동인구, 도로망 데이터를 통합해 위험요인을 찾고 안전시설물 배치 전략으로 연결한 프로젝트입니다.",
};

const workItems = [
  "교통사고 데이터 2,130건과 교통량, 유동인구, 도로망 데이터 통합 및 전처리",
  "데이터 용량 최적화: 2.74GB에서 358MB로 축소",
  "HDBSCAN 기반 공간 클러스터링 수행",
  "음이항 회귀모델 기반 사고 위험요인 분석",
  "Moran's I를 활용한 공간 자기상관 분석",
  "교차로 중심 사고 패턴 및 취약 구간 도출",
  "분석 결과 기반 교통 안전 시설물 배치 전략 수립",
];

const outcomes = [
  "데이터 용량 87% 감소로 분석 처리 속도와 효율 개선",
  "과속비율 영향력 IRR 1.959 도출로 주요 사고 위험요인 규명",
  "교차로 사고 비중 57.2% 확인으로 핵심 관리 대상 공간 정의",
  "공간 클러스터링 기반 지역별 사고 유형 구조화",
];

const additionalProjects = [
  {
    title: "웰니스 앱 사용자 리텐션 분석 프로젝트",
    tags: ["리텐션", "코호트 분석", "K-Means", "이벤트 로그"],
    description:
      "웰니스 앱의 사용자 프로필 및 이벤트 로그 데이터 약 175만 건을 분석해 신규 유입, 알림 반응, 온보딩 완료 여부, 초기 핵심 행동이 리텐션에 미치는 영향을 검증했습니다.",
    details: [
      "장애 기간 데이터를 제외하고 W1, W2, W4 리텐션 기준 정의",
      "코호트 분석과 행동 기반 K-Means 클러스터링으로 잔존율이 높은 사용자군과 이탈 위험군 도출",
      "알림 오픈과 온보딩 완료 사용자의 W4 리텐션이 높고, 초기 D0 핵심 행동 유도가 장기 잔존에 중요함을 확인",
    ],
  },
  {
    title: "러시아 북극항로 정책 변화 분석",
    tags: ["정책 분석", "크롤링", "시계열 분석", "키워드 매칭"],
    description:
      "러시아 크렘린 공식 발표문을 기반으로 2016년부터 2026년까지 북극항로, 북극 개발, LNG, 무르만스크, 야말 등 주요 키워드를 수집하고 분석한 연구 프로젝트입니다.",
    details: [
      "영어 및 러시아어 자료 약 3,000건 크롤링",
      "키워드 매칭과 시계열 분석으로 푸틴 정부의 북극항로 정책 방향과 주요 전환점 도출",
      "회의 녹취 전사, 키워드 체계화, 핵심 발언 큐레이션, 워킹페이퍼 작성 수행",
    ],
  },
  {
    title: "소아 패혈증 조기 예측 모델 고도화",
    tags: ["의료 AI", "EHR", "CatBoost", "MNAR"],
    description:
      "PHEMS Hackathon 데이터를 활용해 소아 중환자실 환자가 24시간 이내 패혈증으로 진행될 가능성을 예측하는 머신러닝 프로젝트를 진행하고 있습니다.",
    details: [
      "EHR 기반 검사, 활력징후, 약물, 인구통계 데이터 통합",
      "MNAR 결측 처리와 시간 기반 파생변수 설계",
      "CatBoost 기반 이진분류 모델의 예측 성능 개선 목표",
    ],
  },
];

const featuredProjects = [
  {
    title: project.title,
    meta: `${project.period} / ${project.role}`,
    tags: ["교통사고", "공간 데이터", "HDBSCAN", "회귀분석"],
    description: project.summary,
    details: [...workItems, ...outcomes],
  },
  ...additionalProjects.map((item) => ({
    title: item.title,
    meta: item.tags.join(" / "),
    tags: item.tags,
    description: item.description,
    details: item.details,
  })),
];

const stacks = [
  { label: "Language", value: "Python" },
  { label: "Libraries", value: "Pandas, NumPy, GeoPandas, Scikit-learn, HDBSCAN, Statsmodels" },
  { label: "Visualization", value: "Matplotlib, Seaborn" },
  { label: "Skills", value: "데이터 전처리, 공간 데이터 분석, 클러스터링, 회귀분석" },
];

const courses = [
  "최적화모형과 응용",
  "경영과학",
  "공학통계",
  "회귀분석",
  "제조공학",
  "데이터마이닝",
  "데이터분석",
  "공급사슬관리",
  "데이터구조및알고리즘",
  "산업데이터과학",
  "작업설",
  "머신러닝",
  "딥러닝",
  "이산수학",
  "공학선형대수학",
];

const courseGroups = [
  {
    label: "전체",
    items: courses,
  },
  {
    label: "최적화/OR",
    items: ["최적화모형과 응용", "경영과학", "공급사슬관리"],
  },
  {
    label: "통계/분석",
    items: ["공학통계", "회귀분석", "데이터마이닝", "데이터분석", "산업데이터과학"],
  },
  {
    label: "AI/컴퓨팅",
    items: ["데이터구조및알고리즘", "머신러닝", "딥러닝"],
  },
  {
    label: "공학기초",
    items: ["제조공학", "작업설", "이산수학", "공학선형대수학"],
  },
];

const extras = [
  {
    title: "데이터 분석 역량 보완 활동",
    items: [
      "공모전과 개인 프로젝트를 통한 모델링 실험 경험",
      "교통사고 위험도 분석, 공간 클러스터링, 아이디어톤 등 데이터 분석 프로젝트 수행",
      "모델 성능 개선을 위한 변수 설계 및 전처리 반복 경험",
    ],
  },
  {
    title: "문제 해결 방식",
    items: [
      "데이터 기반으로 문제를 구조화하고 분석 결과를 실행 가능한 전략으로 연결",
      "단순 분석을 넘어 정책과 의사결정까지 이어지는 문제 해결을 지향",
    ],
  },
  {
    title: "관심 분야",
    items: ["Python 기반 데이터 처리와 머신러닝 역량 학습", "다양한 도메인 학습", "DX/AX 분야"],
  },
];

export default function Home() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeCourseGroup, setActiveCourseGroup] = useState(courseGroups[0]);
  const activeProject = featuredProjects[activeProjectIndex];

  return (
    <main className="min-h-screen bg-[var(--color-carbon-black)] text-[var(--color-bone-gray)]">
      <div className="star-field" aria-hidden="true">
        {starStyles.map((style, index) => (
          <span key={index} className="star" style={style} />
        ))}
      </div>
      <section className="relative min-h-[92vh] overflow-hidden border-b border-[var(--color-bone-gray)]/20">
        <img
          src="/images/people/hwang-hyunseok.jpg"
          alt="황현석 증명사진"
          className="absolute inset-0 h-full w-full object-cover object-[65%_center] grayscale contrast-125 md:object-center"
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative flex min-h-[92vh] flex-col justify-between px-6 py-6 sm:px-10 lg:px-12">
          <header className="flex items-start justify-between gap-6">
            <div>
              <p className="text-[18px] leading-none">H:S</p>
              <nav className="mt-3 flex flex-col gap-2 text-[13px] leading-[1.2] text-[var(--color-iron-gray)]">
                <a href="#about" className="w-fit hover:text-[var(--color-bone-gray)]">
                  About
                </a>
                <a href="#career" className="w-fit hover:text-[var(--color-bone-gray)]">
                  Career
                </a>
                <a href="#skills" className="w-fit hover:text-[var(--color-bone-gray)]">
                  Skills
                </a>
                <a href="#coursework" className="w-fit hover:text-[var(--color-bone-gray)]">
                  Coursework
                </a>
              </nav>
            </div>
            <p className="max-w-[12rem] text-right text-[13px] leading-[1.2] text-[var(--color-iron-gray)]">{profile.role}</p>
          </header>

          <div className="max-w-[1280px] pb-8">
            <p className="text-[13px] uppercase leading-[1.2] text-[var(--color-iron-gray)]">Portfolio introduction</p>
            <h1 className="mt-4 max-w-[10ch] text-[52px] leading-[0.95] text-[var(--color-bone-gray)] sm:text-[64px] lg:text-[75px]">
              {profile.name}
            </h1>
            <p className="mt-5 max-w-[42rem] text-[18px] leading-[1.35] text-[var(--color-bone-gray)]">{profile.intro}</p>
          </div>
        </div>
      </section>

      <section id="about" className="border-b border-[var(--color-bone-gray)]/20 px-6 py-10 sm:px-10 lg:px-12">
        <div className="grid max-w-[1280px] gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-[13px] uppercase leading-[1.2] text-[var(--color-iron-gray)]">Keywords</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {keywords.map((keyword) => (
                <span key={keyword} className="border border-[var(--color-bone-gray)] px-4 py-2 text-[15px] leading-[1.2] text-[var(--color-bone-gray)]">
                  #{keyword}
                </span>
              ))}
            </div>
          </div>
          <p className="text-[36px] leading-[1.05] text-[var(--color-bone-gray)] sm:text-[45px]">{profile.ambition}</p>
        </div>
      </section>

      <section id="career" className="border-b border-[var(--color-bone-gray)]/20 px-6 py-10 sm:px-10 lg:px-12">
        <div className="max-w-[1280px]">
          <div className="grid gap-6 border-t border-[var(--color-coral-flare)] pt-5 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-[13px] uppercase leading-[1.2] text-[var(--color-iron-gray)]">Project explorer</p>
              <h2 className="mt-4 text-[36px] leading-[1.05] text-[var(--color-coral-flare)] sm:text-[45px]">{activeProject.title}</h2>
              <p className="mt-5 text-[15px] leading-[1.4] text-[var(--color-iron-gray)]">{activeProject.meta}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.tags.map((tag) => (
                  <span key={tag} className="border border-[var(--color-bone-gray)]/35 px-3 py-1 text-[13px] leading-[1.2] text-[var(--color-iron-gray)]">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-8 text-[13px] uppercase leading-[1.2] text-[var(--color-iron-gray)]">
                {String(activeProjectIndex + 1).padStart(2, "0")} / {String(featuredProjects.length).padStart(2, "0")}
              </p>
            </div>
            <div>
              <p className="max-w-[44rem] text-[18px] leading-[1.35]">{activeProject.description}</p>
              <ul className="mt-8 grid gap-3 text-[15px] leading-[1.45] text-[var(--color-bone-gray)]/90 md:grid-cols-2">
                {activeProject.details.map((detail) => (
                  <li key={detail} className="border-t border-[var(--color-bone-gray)]/20 pt-3">
                    * {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-[var(--color-bone-gray)]/20 pt-5">
            <p className="text-[13px] uppercase leading-[1.2] text-[var(--color-iron-gray)]">Select project</p>
            <div className="mt-5 grid gap-3 lg:grid-cols-4">
              {featuredProjects.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveProjectIndex(index)}
                  className={`border-t px-0 pt-4 text-left transition-colors ${
                    activeProjectIndex === index
                      ? "border-[var(--color-coral-flare)] text-[var(--color-coral-flare)]"
                      : "border-[var(--color-bone-gray)]/35 text-[var(--color-bone-gray)] hover:border-[var(--color-coral-flare)] hover:text-[var(--color-coral-flare)]"
                  }`}
                >
                  <span className="block text-[13px] leading-[1.2] text-[var(--color-iron-gray)]">0{index + 1}</span>
                  <span className="mt-2 block text-[18px] leading-[1.15]">{item.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="border-b border-[var(--color-bone-gray)]/20 px-6 py-10 sm:px-10 lg:px-12">
        <div className="max-w-[1280px]">
          <p className="text-[13px] uppercase leading-[1.2] text-[var(--color-iron-gray)]">Technical stack</p>
          <div className="mt-5 grid gap-4 lg:grid-cols-4">
            {stacks.map((stack) => (
              <div key={stack.label} className="border-t border-[var(--color-bone-gray)]/35 pt-4">
                <p className="text-[13px] uppercase leading-[1.2] text-[var(--color-iron-gray)]">{stack.label}</p>
                <p className="mt-3 text-[18px] leading-[1.25] text-[var(--color-bone-gray)]">{stack.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="coursework" className="border-b border-[var(--color-bone-gray)]/20 px-6 py-10 sm:px-10 lg:px-12">
        <div className="grid max-w-[1280px] gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[13px] uppercase leading-[1.2] text-[var(--color-iron-gray)]">Coursework</p>
            <h2 className="mt-4 max-w-[12ch] text-[36px] leading-[1.05] text-[var(--color-bone-gray)] sm:text-[45px]">
              산업공학과 데이터 기반 학습 이력
            </h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {courseGroups.map((group) => (
                <button
                  key={group.label}
                  type="button"
                  onClick={() => setActiveCourseGroup(group)}
                  className={`border px-3 py-2 text-[13px] leading-[1.2] transition-colors ${
                    activeCourseGroup.label === group.label
                      ? "border-[var(--color-coral-flare)] text-[var(--color-coral-flare)]"
                      : "border-[var(--color-bone-gray)]/35 text-[var(--color-iron-gray)] hover:border-[var(--color-bone-gray)] hover:text-[var(--color-bone-gray)]"
                  }`}
                >
                  {group.label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {activeCourseGroup.items.map((course) => (
              <p key={course} className="border-t border-[var(--color-bone-gray)]/35 pt-3 text-[15px] leading-[1.25] text-[var(--color-bone-gray)]">
                {course}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-10 sm:px-10 lg:px-12">
        <div className="max-w-[1280px]">
          <p className="text-[13px] uppercase leading-[1.2] text-[var(--color-iron-gray)]">Etc.</p>
          <div className="mt-5 grid gap-8 lg:grid-cols-3">
            {extras.map((group) => (
              <section key={group.title} className="border-t border-[var(--color-coral-flare)] pt-4">
                <h2 className="text-[24px] leading-[1.1] text-[var(--color-bone-gray)]">{group.title}</h2>
                <ul className="mt-5 space-y-3 text-[15px] leading-[1.45] text-[var(--color-bone-gray)]/90">
                  {group.items.map((item) => (
                    <li key={item}>* {item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <footer className="mt-24 border-t border-[var(--color-bone-gray)]/20 pt-5 text-[13px] leading-[1.2] text-[var(--color-iron-gray)]">
            황현석 / Data Analysis Portfolio
          </footer>
        </div>
      </section>
    </main>
  );
}
