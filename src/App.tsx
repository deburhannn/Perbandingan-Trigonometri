import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import { MPI_SECTIONS } from './data/curriculumData';
import type { MpiProgressState, ReflectionState, SectionId, SideRole } from './types/mpi';
import {
  clearProgressState,
  getInitialSectionFromUrl,
  loadProgressState,
  saveProgressState,
} from './utils/storage';
import { BerandaSection } from './components/sections/BerandaSection';
import { TujuanSection } from './components/sections/TujuanSection';
import { ApersepsiSection } from './components/sections/ApersepsiSection';
import { MateriSection } from './components/sections/MateriSection';
import { ContohSoalSection } from './components/sections/ContohSoalSection';
import { LatihanSection } from './components/sections/LatihanSection';
import { KuisSection } from './components/sections/KuisSection';
import { RefleksiSection } from './components/sections/RefleksiSection';
import { GlosariumSection } from './components/sections/GlosariumSection';
import { ProfilSection } from './components/sections/ProfilSection';

export default function App() {
  const [state, setState] = useState<MpiProgressState>(() => {
    const loaded = loadProgressState();
    const urlSection = getInitialSectionFromUrl(loaded.currentSection);
    const visited = loaded.visitedSections.includes(urlSection)
      ? loaded.visitedSections
      : [...loaded.visitedSections, urlSection];
    return {
      ...loaded,
      currentSection: urlSection,
      visitedSections: visited,
    };
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    saveProgressState(state);
  }, [state]);

  const currentIdx = MPI_SECTIONS.findIndex((s) => s.id === state.currentSection);
  const currentMeta = MPI_SECTIONS[currentIdx] ?? MPI_SECTIONS[0];
  const prevMeta = currentIdx > 0 ? MPI_SECTIONS[currentIdx - 1] : null;
  const nextMeta =
    currentIdx < MPI_SECTIONS.length - 1 ? MPI_SECTIONS[currentIdx + 1] : null;

  const progressPercentage = Math.round(
    (state.visitedSections.length / MPI_SECTIONS.length) * 100
  );

  const navigateTo = (section: SectionId) => {
    setState((prev) => {
      const visited = prev.visitedSections.includes(section)
        ? prev.visitedSections
        : [...prev.visitedSections, section];
      const completed = prev.completedSections.includes(prev.currentSection)
        ? prev.completedSections
        : [...prev.completedSections, prev.currentSection];
      return {
        ...prev,
        currentSection: section,
        visitedSections: visited,
        completedSections: completed,
      };
    });
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTarget = (targetId: string) => {
    setState((prev) => {
      const exists = prev.selectedTargets.includes(targetId);
      const nextTargets = exists
        ? prev.selectedTargets.filter((id) => id !== targetId)
        : [...prev.selectedTargets, targetId];
      return { ...prev, selectedTargets: nextTargets };
    });
  };

  const handleUpdateApersepsiNote = (caseId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      apersepsiNotes: {
        ...prev.apersepsiNotes,
        [caseId]: note,
      },
    }));
  };

  const handleSavePracticeAnswer = (
    questionId: string,
    isCorrect: boolean,
    userAnswer: string | Record<string, SideRole>
  ) => {
    setState((prev) => {
      const existing = prev.practiceAnswers[questionId];
      return {
        ...prev,
        practiceAnswers: {
          ...prev.practiceAnswers,
          [questionId]: {
            isCorrect: isCorrect || Boolean(existing?.isCorrect),
            attempts: (existing?.attempts ?? 0) + 1,
            userAnswer,
          },
        },
      };
    });
  };

  const handleResetPractice = () => {
    setState((prev) => ({ ...prev, practiceAnswers: {} }));
  };

  const handleRecordQuiz = (result: {
    score: number;
    total: number;
    percentage: number;
    passed: boolean;
  }) => {
    setState((prev) => ({
      ...prev,
      quizHistory: [
        ...prev.quizHistory,
        {
          ...result,
          dateIso: new Date().toISOString(),
        },
      ],
    }));
  };

  const handleUpdateReflection = (updated: ReflectionState) => {
    setState((prev) => ({
      ...prev,
      reflection: updated,
    }));
  };

  const handleResetAllProgress = () => {
    const fresh = clearProgressState();
    setState(fresh);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasStarted =
    state.visitedSections.length > 1 || state.currentSection !== 'beranda';
  const latestQuizPercentage =
    state.quizHistory.length > 0
      ? state.quizHistory[state.quizHistory.length - 1].percentage
      : null;
  const practiceCorrectCount = Object.values(state.practiceAnswers).filter(
    (a) => a.isCorrect
  ).length;

  const nonBerandaVisited = state.visitedSections.filter((s) => s !== 'beranda');
  const resumeSectionId: SectionId =
    nonBerandaVisited.length > 0
      ? nonBerandaVisited[nonBerandaVisited.length - 1]
      : 'tujuan';
  const resumeSectionMeta =
    MPI_SECTIONS.find((s) => s.id === resumeSectionId) ?? MPI_SECTIONS[1];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar: Strictly 3 zones on desktop, compact <= 60px height */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Title */}
          <button
            type="button"
            onClick={() => navigateTo('beranda')}
            className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            TrigoSMK
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Navigasi Cepat"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {(
              [
                { id: 'beranda', label: 'Beranda' },
                { id: 'materi', label: 'Materi' },
                { id: 'contoh', label: 'Contoh Soal' },
                { id: 'latihan', label: 'Latihan' },
                { id: 'kuis', label: 'Kuis' },
              ] as { id: SectionId; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  state.currentSection === item.id
                    ? 'border-blue-700 text-slate-900 font-semibold'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA + mobile drawer button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                navigateTo(state.currentSection === 'beranda' ? resumeSectionId : 'kuis')
              }
              className="hidden sm:inline-flex px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {state.currentSection === 'beranda' ? 'Mulai Belajar' : 'Kuis Evaluasi'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Tutup menu pembelajaran' : 'Buka menu pembelajaran'}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
              <span>Menu ({currentMeta.order}/10)</span>
            </button>
          </div>
        </div>

        {/* Slim 3px learning progress bar integrated at bottom edge of header (no vertical bloat) */}
        <div
          className="h-1 w-full bg-slate-100"
          role="progressbar"
          aria-valuenow={progressPercentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progres belajar ${progressPercentage}%`}
        >
          <div
            className="h-full bg-blue-700 transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] z-40 bg-slate-900/30 backdrop-blur-xs">
          <nav
            aria-label="Daftar Menu Pembelajaran Mobile"
            className="bg-white border-b border-slate-200 max-h-[80vh] overflow-y-auto p-4 space-y-1.5 shadow-lg"
          >
            <div className="px-3 pb-2 mb-2 border-b border-slate-200 flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Progres Belajar</span>
              <span className="font-mono font-bold text-blue-700 tabular-nums">
                {state.visitedSections.length}/10 Bagian ({progressPercentage}%)
              </span>
            </div>
            {MPI_SECTIONS.map((sec) => {
              const active = sec.id === state.currentSection;
              const visited = state.visitedSections.includes(sec.id);
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => navigateTo(sec.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm flex items-center justify-between cursor-pointer ${
                    active
                      ? 'bg-blue-700 text-white font-semibold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>
                    <span className="font-mono text-xs opacity-75 mr-2">
                      {String(sec.order).padStart(2, '0')}.
                    </span>
                    {sec.title}
                  </span>
                  {visited && !active && (
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Main Two-Column Workspace: Left 10-Module Sidebar (Desktop) + Content Area */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 lg:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Desktop Sidebar Navigation */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-20 space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">Progres Modul</span>
                <span
                  className="font-mono font-bold text-blue-700 tabular-nums"
                  data-testid="progress-text"
                >
                  {state.visitedSections.length}/10 ({progressPercentage}%)
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-blue-700 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            <nav
              aria-label="Menu Modul Pembelajaran"
              className="bg-white border border-slate-200 rounded-xl p-2 space-y-1"
            >
              {MPI_SECTIONS.map((sec) => {
                const active = sec.id === state.currentSection;
                const visited = state.visitedSections.includes(sec.id);
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => navigateTo(sec.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      active
                        ? 'bg-blue-700 text-white font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="truncate">
                      <span
                        className={`font-mono text-xs mr-2 ${
                          active ? 'text-blue-100' : 'text-slate-400'
                        }`}
                      >
                        {String(sec.order).padStart(2, '0')}.
                      </span>
                      {sec.title}
                    </span>
                    {visited && !active && (
                      <Check
                        className="w-4 h-4 text-emerald-600 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Active Section Main Content */}
        <main className="lg:col-span-9 min-w-0 flex flex-col justify-between gap-10">
          <div>
            {state.currentSection === 'beranda' && (
              <BerandaSection
                onStartLearning={() => navigateTo(resumeSectionId)}
                onNavigate={navigateTo}
                hasStarted={hasStarted}
                lastSectionTitle={resumeSectionMeta.title}
              />
            )}

            {state.currentSection === 'tujuan' && (
              <TujuanSection
                selectedTargets={state.selectedTargets}
                customTarget={state.customTarget}
                onToggleTarget={handleToggleTarget}
                onChangeCustomTarget={(val) =>
                  setState((prev) => ({ ...prev, customTarget: val }))
                }
              />
            )}

            {state.currentSection === 'apersepsi' && (
              <ApersepsiSection
                apersepsiNotes={state.apersepsiNotes}
                onUpdateNote={handleUpdateApersepsiNote}
                onGoToMateri={() => navigateTo('materi')}
              />
            )}

            {state.currentSection === 'materi' && <MateriSection />}

            {state.currentSection === 'contoh' && <ContohSoalSection />}

            {state.currentSection === 'latihan' && (
              <LatihanSection
                practiceAnswers={state.practiceAnswers}
                onSaveAnswer={handleSavePracticeAnswer}
                onResetAll={handleResetPractice}
              />
            )}

            {state.currentSection === 'kuis' && (
              <KuisSection
                quizHistory={state.quizHistory}
                onRecordQuizResult={handleRecordQuiz}
                onNavigate={navigateTo}
              />
            )}

            {state.currentSection === 'refleksi' && (
              <RefleksiSection
                reflection={state.reflection}
                selectedTargets={state.selectedTargets}
                customTarget={state.customTarget}
                latestQuizPercentage={latestQuizPercentage}
                practiceCorrectCount={practiceCorrectCount}
                onUpdateReflection={handleUpdateReflection}
                onNavigate={navigateTo}
              />
            )}

            {state.currentSection === 'glosarium' && <GlosariumSection />}

            {state.currentSection === 'profil' && (
              <ProfilSection onResetAllProgress={handleResetAllProgress} />
            )}
          </div>

          {/* Bottom Prev / Next Module Navigation */}
          <nav
            aria-label="Navigasi Antar Bagian"
            className="pt-6 border-t border-slate-200 flex items-center justify-between gap-4"
          >
            {prevMeta ? (
              <button
                type="button"
                onClick={() => navigateTo(prevMeta.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate max-w-[160px] sm:max-w-none">
                  Sebelumnya: {prevMeta.shortLabel}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextMeta ? (
              <button
                type="button"
                onClick={() => navigateTo(nextMeta.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <span className="truncate max-w-[160px] sm:max-w-none">
                  Berikutnya: {nextMeta.shortLabel}
                </span>
                <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigateTo('beranda')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors cursor-pointer"
              >
                <span>Kembali ke Beranda</span>
              </button>
            )}
          </nav>
        </main>
      </div>
    </div>
  );
}
