import { useState } from "react";

const DUMMY_NOTICES = [
  {
    id: 1,
    category: "학사정보",
    daysAgo: 2,
    title: "2026학년도 2학기 국내 다른 대학 수학 안내",
    summary:
      "2026학년도 2학기 국내 다른 대학 학점교류(수학) 신청 안내로, 대학별 안내문과 신청 기한은 첨부파일을 참고하시기 바랍니다.",
  },
  {
    id: 2,
    category: "학사정보",
    daysAgo: 2,
    title: "2026학년도 하기 계절학기 시험 및 성적평가 실시 안내",
    summary:
      "제공해주신 본문 내용이 비어 있어, 제목을 바탕으로 작성한 요약입니다. 2026학년도 여름 계절학기 시험 일정과 성적 평가 방식을 안내합니다.",
  },
  {
    id: 3,
    category: "학사정보",
    daysAgo: 4,
    title: "2026학년도 후기2차 신약전문대학원 신입생 모집",
    summary:
      "충남대학교 신약전문대학원에서 2026학년도 후기 2차 신입생을 모집하며, 인터넷 원서접수 기간과 전형 일정을 공지합니다.",
  },
  {
    id: 4,
    category: "학사정보",
    daysAgo: 4,
    title: "2026학년도 하기 계절학기 대전교통공사 오픈캠퍼스 참여자 모집 안내",
    summary:
      "DSC공유대학 재학생을 대상으로 현장 견학 및 교통산업 교육을 제공하는 '대전교통공사 오픈캠퍼스' 참여자를 모집합니다.",
  },
  {
    id: 5,
    category: "학사정보",
    daysAgo: 4,
    title: "등록금 반환 신청 메뉴 개설 안내",
    summary:
      "2026년 6월 29일(월)부터 휴학·자퇴·제적생을 위한 온라인 등록금 반환 신청 서비스가 개설되었음을 안내합니다.",
  },
  {
    id: 6,
    category: "학사정보",
    daysAgo: 4,
    title: "2026학년도 2학기 현장실습학기제(백마인턴십) 운영 안내",
    summary:
      "충남대학교에서 2026학년도 2학기 백마인턴십(현장실습학기제) 운영을 안내합니다. 현장실습 신청 절차와 인정 학점을 확인하세요.",
  },
  {
    id: 7,
    category: "학사정보",
    daysAgo: 7,
    title: "2026학년도 하기방학특별학기 1차 폐강 및 개설승인 강좌 확정 안내",
    summary:
      "2026학년도 하기방학특별학기 1차 폐강 강좌가 확정되어, 해당 수강생을 위한 수강신청 변경 기간을 함께 안내합니다.",
  },
];

const CATEGORIES = ["전체", "학사정보"];

function relativeLabel(days) {
  if (days < 7) return `${days}일 전`;
  return `${Math.floor(days / 7)}주 전`;
}

function NoticeCard({ notice }) {
  return (
    <article className="group bg-white rounded-2xl border border-slate-200/70 p-6 transition-all duration-200 hover:border-slate-300 hover:shadow-[0_4px_20px_-4px_rgba(15,23,42,0.08)]">
      <div className="flex items-center justify-between mb-3.5">
        <span className="text-[11px] font-semibold tracking-wide text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
          {notice.category}
        </span>
        <span className="text-xs text-slate-400">{relativeLabel(notice.daysAgo)}</span>
      </div>
      <h3 className="font-bold text-slate-900 text-[17px] leading-snug mb-2 line-clamp-2">
        {notice.title}
      </h3>
      <p className="text-[13.5px] text-slate-500 leading-relaxed mb-4 line-clamp-2">
        {notice.summary}
      </p>
      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        className="inline-flex items-center gap-1 text-[13px] font-medium text-indigo-600 group-hover:gap-1.5 transition-all"
      >
        원문 보기
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="mt-px">
          <path
            d="M3 9L9 3M9 3H4M9 3V8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </article>
  );
}

function SubscribeBox() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/70 p-6">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">📩</span>
        <h2 className="font-bold text-slate-900 text-[15px]">새 공지 이메일 알림</h2>
      </div>
      <p className="text-[13px] text-slate-500 leading-relaxed mb-4">
        구독하면 새 학사공지가 올라올 때마다 메일로 받아볼 수 있어요.
      </p>

      {submitted ? (
        <div className="text-[13px] text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2.5">
          {email}로 구독 완료! 새 공지가 올라오면 알려드릴게요.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="이메일 주소를 입력하세요"
            className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all"
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white text-sm font-medium rounded-lg py-2.5 hover:bg-indigo-700 active:scale-[0.99] transition-all"
          >
            구독하기
          </button>
        </form>
      )}
    </div>
  );
}

export default function CnuNoticeUI() {
  const [activeCategory, setActiveCategory] = useState("전체");

  const filtered =
    activeCategory === "전체"
      ? DUMMY_NOTICES
      : DUMMY_NOTICES.filter((n) => n.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#F7F8FA] font-sans">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <header className="mb-8">
          <h1 className="text-[26px] font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <span>🎓</span> CNU 학사공지 알림
          </h1>
          <p className="text-slate-500 mt-1.5 text-[15px]">
            충남대학교 학사공지를 한곳에서 모아보고, 새 공지를 이메일로 받아보세요.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-start">
          <div>
            <div className="flex gap-2 mb-6">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-[13.5px] font-medium transition-colors ${
                    activeCategory === cat
                      ? "bg-slate-900 text-white"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filtered.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200/70 p-12 text-center">
                <p className="text-slate-400 text-sm">해당 카테고리에 공지가 없어요.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filtered.map((n) => (
                  <NoticeCard key={n.id} notice={n} />
                ))}
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-10">
            <SubscribeBox />
          </aside>
        </div>
      </div>
    </div>
  );
}
