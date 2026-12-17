import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Header from './components/Header';
import HeroCanvas from './components/HeroCanvas';
import BentoStats from './components/BentoStats';
import ProgramsGrid from './components/ProgramsGrid';
import SkillTree from './components/SkillTree';
import TrackQuiz from './components/TrackQuiz';
import ProjectsShowcase from './components/ProjectsShowcase';
import TeamSection from './components/TeamSection';
import StudentHubFaq from './components/StudentHubFaq';
import CommandPalette from './components/CommandPalette';
import SessionTerminal from './components/SessionTerminal';
import Footer from './components/Footer';
import { useTheme } from './hooks/useTheme';
import { useKonami } from './hooks/useKonami';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeRole, setActiveRole] = useState('applicant');
  const [activeTrackId, setActiveTrackId] = useState('isp');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [sessionOpen, setSessionOpen] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const unlockEasterEgg = useCallback(() => {
    setSessionOpen(true);
    showToast('Секретный «Режим Сессии» разблокирован!');
  }, [showToast]);

  useKonami(unlockEasterEgg);

  const handleSelectTrack = useCallback((trackId, shouldScroll = true) => {
    setActiveTrackId(trackId);
    if (shouldScroll) {
      const target = document.getElementById('skill-tree');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  const handleRoleChange = (roleId) => {
    setActiveRole(roleId);
    const labels = {
      applicant: 'Режим Абитуриента: акценты на треках и поступлении',
      student: 'Режим Студента: быстрый пульт, расписание и менторы',
      partner: 'Режим Партнёра: студенческие кейсы и R&D-сотрудничество',
    };
    showToast(labels[roleId]);
  };

  const handleShareSite = async () => {
    const shareData = {
      title: 'КИСиП × СМК — Кафедра информационных систем и программирования',
      text: 'Зацени сайт кафедры ИСиП СМК: RPG-древо навыков, тест IT-трека с генератором бейджа и пасхалка внутри!',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Ссылка на сайт скопирована! Кидай друзьям в Telegram.');
    } catch {
      showToast('Скопируй ссылку из адресной строки браузера.');
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header
        activeRole={activeRole}
        onRoleChange={handleRoleChange}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
        onUnlockEasterEgg={unlockEasterEgg}
      />

      <main>
        <HeroCanvas
          activeRole={activeRole}
          theme={theme}
          onSelectTrack={handleSelectTrack}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <BentoStats />

        <ProgramsGrid
          activeTrackId={activeTrackId}
          onSelectTrack={handleSelectTrack}
        />

        <SkillTree
          activeTrackId={activeTrackId}
          onSelectTrack={handleSelectTrack}
        />

        <TrackQuiz
          onSelectTrack={handleSelectTrack}
          onNotify={showToast}
        />

        <ProjectsShowcase />

        <TeamSection />

        <StudentHubFaq
          activeRole={activeRole}
          onUnlockEasterEgg={unlockEasterEgg}
        />
      </main>

      <Footer
        onShareSite={handleShareSite}
        onUnlockEasterEgg={unlockEasterEgg}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectTrack={handleSelectTrack}
        onToggleTheme={toggleTheme}
        onOpenSession={unlockEasterEgg}
      />

      <SessionTerminal
        isOpen={sessionOpen}
        onClose={() => setSessionOpen(false)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-up fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-xl border border-strong bg-surface px-4 py-3 text-xs font-medium text-ink shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}