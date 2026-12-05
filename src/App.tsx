import React, { useState, useMemo, useEffect } from 'react';
import { Search, ArrowRight, Music, RotateCcw, Sun, Moon } from 'lucide-react';
import {
  INITIAL_CLASSES,
  ClassMusicalItem,
  CycleType,
  NiveauType,
  NIVEAUX_ORDER,
} from './data/musicalData';
import { ClassStageDeck } from './components/ClassStageDeck';

const THEME_STORAGE_KEY = 'scene_decole_theme';
const HERO_IMG = '/src/assets/images/hero_school_stage_1796475845396.jpg';

type ThemeMode = 'light' | 'dark';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackTitle,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 p-6 text-center text-zinc-600 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-300 ${className}`}
      >
        <Music className="h-8 w-8 text-[#BE123C]/60 dark:text-[#FB7185]/70" />
        <p className="mt-2 font-display text-sm font-medium text-zinc-800 dark:text-zinc-100">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    } catch {
      // Ignorer les erreurs localStorage
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignorer les erreurs localStorage
    }
  }, [theme]);

  const [classes] = useState<ClassMusicalItem[]>(INITIAL_CLASSES);

  const [selectedCycle, setSelectedCycle] = useState<'Tous' | CycleType>('Tous');
  const [selectedNiveau, setSelectedNiveau] = useState<'Tous' | NiveauType>('Tous');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeClassId, setActiveClassId] = useState<string>(classes[0]?.id ?? '');

  const configuredCount = useMemo(
    () => classes.filter((c) => c.isConfigured).length,
    [classes]
  );

  const sunoCount = useMemo(
    () => classes.filter((c) => Boolean(c.song.sunoUrl)).length,
    [classes]
  );

  const filteredClasses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return classes
      .filter((item) => {
        if (selectedCycle !== 'Tous' && item.cycle !== selectedCycle) return false;
        if (selectedNiveau !== 'Tous' && item.niveau !== selectedNiveau) return false;
        if (q) {
          const haystack = [
            item.classeLabel,
            item.niveau,
            item.skit.title,
            item.song.title,
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(q);
        }
        return true;
      })
      .sort((a, b) => a.sceneOrder - b.sceneOrder);
  }, [classes, selectedCycle, selectedNiveau, searchQuery]);

  const activeClass = useMemo(() => {
    const found = filteredClasses.find((c) => c.id === activeClassId);
    return found ?? filteredClasses[0] ?? classes[0];
  }, [filteredClasses, activeClassId, classes]);

  const handleJumpFilter = (options: { cycle?: CycleType; niveau?: NiveauType }) => {
    setSelectedCycle(options.cycle ?? 'Tous');
    setSelectedNiveau(options.niveau ?? 'Tous');
    setSearchQuery('');
    const firstMatch = classes.find((c) => {
      if (options.niveau) return c.niveau === options.niveau;
      if (options.cycle) return c.cycle === options.cycle;
      return true;
    });
    if (firstMatch) {
      setActiveClassId(firstMatch.id);
    }
    const el = document.getElementById('niveaux');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSelectedCycle('Tous');
    setSelectedNiveau('Tous');
    setSearchQuery('');
    if (classes[0]) {
      setActiveClassId(classes[0].id);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F9FB] text-[#141418] transition-colors duration-200 dark:bg-[#0D0E12] dark:text-zinc-100">
      {/* Top Bar : Contrat strict 3 zones */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-xs transition-colors duration-200 dark:border-zinc-800 dark:bg-[#15171E]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-[#141418] whitespace-nowrap shrink-0 dark:text-zinc-100"
          >
            Scène d’École
          </a>

          <nav
            className="hidden items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400 md:flex"
            aria-label="Navigation principale"
          >
            <a
              href="#top"
              className="transition-colors hover:text-[#141418] whitespace-nowrap shrink-0 dark:hover:text-zinc-100"
            >
              Accueil
            </a>
            <a
              href="#niveaux"
              className="transition-colors hover:text-[#141418] whitespace-nowrap shrink-0 dark:hover:text-zinc-100"
            >
              Niveaux & classes
            </a>
            <button
              type="button"
              onClick={() => handleJumpFilter({ cycle: 'Cycle 2' })}
              className="transition-colors hover:text-[#141418] whitespace-nowrap shrink-0 dark:hover:text-zinc-100"
            >
              Cycle 2
            </button>
            <button
              type="button"
              onClick={() => handleJumpFilter({ cycle: 'Cycle 3' })}
              className="transition-colors hover:text-[#141418] whitespace-nowrap shrink-0 dark:hover:text-zinc-100"
            >
              Cycle 3
            </button>
          </nav>

          <div className="shrink-0">
            <a
              href="#niveaux"
              className="inline-flex items-center justify-center rounded-lg bg-[#BE123C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9F1239] whitespace-nowrap shrink-0"
            >
              Accéder aux classes
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 md:pt-12 md:pb-16">
          <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200/80 pb-4 dark:border-zinc-800/80">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Comédie musicale scolaire · Du CP au CM2 · 3 classes par niveau
            </p>

            <div
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-[#15171E]"
              role="group"
              aria-label="Choix du thème d'affichage"
            >
              <button
                type="button"
                onClick={() => setTheme('light')}
                aria-pressed={theme === 'light'}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#BE123C] ${
                  theme === 'light'
                    ? 'bg-[#141418] text-white'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
                Clair
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#BE123C] ${
                  theme === 'dark'
                    ? 'bg-zinc-100 text-[#141418]'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                Sombre
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <h1 className="max-w-xl text-balance font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#141418] dark:text-zinc-50">
                Les scénettes, paroles et chansons de chaque classe.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                Retrouvez par niveau (du CP au CM2) et pour chacune des 3 classes par niveau la scénette complète, les paroles et le lecteur direct Suno.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#niveaux"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#BE123C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9F1239] whitespace-nowrap shrink-0"
                >
                  Choisir une classe
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => handleJumpFilter({ niveau: 'CP' })}
                  className="text-sm font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-[#141418] hover:decoration-zinc-900 whitespace-nowrap shrink-0 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-zinc-100 dark:hover:decoration-zinc-200"
                >
                  Voir la fiche CP 1
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#15171E]">
                <ResilientImage
                  src={HERO_IMG}
                  alt="Scène d'école avec rideaux rouge bordeaux, pupitres en bois et guitare acoustique"
                  fallbackTitle="Scène de la comédie musicale"
                  className="h-64 w-full object-cover sm:h-80 lg:h-full"
                />
              </div>
            </div>
          </div>

          {/* Bandeau 4 chiffres réels */}
          <div className="mt-10 grid grid-cols-2 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-[#15171E] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="p-5">
              <p className="font-mono text-2xl font-medium tabular-nums text-[#141418] dark:text-zinc-100">
                5
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                Niveaux scolaires
              </p>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                CP, CE1, CE2, CM1, CM2
              </p>
            </div>
            <div className="p-5">
              <p className="font-mono text-2xl font-medium tabular-nums text-[#141418] dark:text-zinc-100">
                {classes.length}
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">Classes</p>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                3 classes par niveau (1, 2, 3)
              </p>
            </div>
            <div className="p-5">
              <p className="font-mono text-2xl font-medium tabular-nums text-[#141418] dark:text-zinc-100">
                {configuredCount}
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                Fiches publiées
              </p>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                Scénettes et paroles prêtes
              </p>
            </div>
            <div className="p-5">
              <p className="font-mono text-2xl font-medium tabular-nums text-[#141418] dark:text-zinc-100">
                {sunoCount}
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                Chansons Suno
              </p>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                Écoute directe intégrée
              </p>
            </div>
          </div>
        </section>

        {/* Section principale : Répertoire par Niveau & par Classe */}
        <section
          id="niveaux"
          className="border-t border-zinc-200 bg-white py-14 transition-colors duration-200 dark:border-zinc-800 dark:bg-[#15171E] md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div>
              <p className="text-xs font-medium text-[#BE123C] dark:text-[#FB7185]">
                Niveaux & classes
              </p>
              <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight text-[#141418] dark:text-zinc-50">
                Sélectionnez un niveau et une classe
              </h2>
            </div>

            {/* Barre de filtres */}
            <div className="no-print mt-8 flex flex-col gap-4 rounded-xl border border-zinc-200 bg-[#F9F9FB] p-4 dark:border-zinc-800 dark:bg-[#1C1E27]">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-zinc-200/70 p-1 dark:bg-[#0D0E12]">
                  {(['Tous', 'Cycle 2', 'Cycle 3'] as const).map((cycle) => (
                    <button
                      key={cycle}
                      type="button"
                      onClick={() => {
                        setSelectedCycle(cycle);
                        setSelectedNiveau('Tous');
                      }}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        selectedCycle === cycle
                          ? 'bg-white text-[#141418] shadow-xs dark:bg-[#1C1E27] dark:text-zinc-100'
                          : 'text-zinc-600 hover:text-[#141418] dark:text-zinc-400 dark:hover:text-zinc-100'
                      }`}
                    >
                      {cycle === 'Tous'
                        ? `Toutes les classes (${classes.length})`
                        : cycle === 'Cycle 2'
                        ? 'Cycle 2 (CP · CE1 · CE2)'
                        : 'Cycle 3 (CM1 · CM2)'}
                    </button>
                  ))}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher une classe ou chanson..."
                    aria-label="Rechercher une classe, un titre de scénette ou de chanson"
                    className="w-full rounded-lg border border-zinc-300 bg-white py-2 pr-3 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#BE123C] focus:outline-none dark:border-zinc-700 dark:bg-[#15171E] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-[#FB7185]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 border-t border-zinc-200/80 pt-3 dark:border-zinc-800">
                <span className="mr-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Niveau :
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedNiveau('Tous')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedNiveau === 'Tous'
                      ? 'bg-[#141418] text-white dark:bg-zinc-100 dark:text-[#141418]'
                      : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#15171E] dark:text-zinc-300 dark:hover:bg-zinc-800'
                  }`}
                >
                  Tous
                </button>
                {NIVEAUX_ORDER.map((niv) => {
                  const count = classes.filter((c) => c.niveau === niv).length;
                  return (
                    <button
                      key={niv}
                      type="button"
                      onClick={() => {
                        setSelectedNiveau(niv);
                        setSelectedCycle('Tous');
                      }}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        selectedNiveau === niv
                          ? 'bg-[#BE123C] text-white'
                          : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#15171E] dark:text-zinc-300 dark:hover:bg-zinc-800'
                      }`}
                    >
                      {niv} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grille 2 colonnes : Sélecteur de classe à gauche + Fiche & lecteur Suno à droite */}
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="no-print lg:col-span-4">
                {filteredClasses.length === 0 ? (
                  <div className="rounded-xl border border-zinc-200 bg-[#F9F9FB] p-6 text-center dark:border-zinc-800 dark:bg-[#1C1E27]">
                    <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                      Aucune classe ne correspond à votre recherche.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-[#15171E] dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Afficher toutes les classes
                    </button>
                  </div>
                ) : (
                  <div className="max-h-[680px] divide-y divide-zinc-200 overflow-y-auto rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-[#15171E]">
                    {filteredClasses.map((item) => {
                      const isActive = activeClass?.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveClassId(item.id)}
                          className={`flex w-full items-start gap-3.5 p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#BE123C] ${
                            isActive
                              ? 'bg-[#BE123C]/[0.04] dark:bg-[#FB7185]/[0.08]'
                              : 'hover:bg-zinc-50 dark:hover:bg-[#1C1E27]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 font-mono text-xs font-medium tabular-nums shrink-0 ${
                              isActive
                                ? 'text-[#BE123C] dark:text-[#FB7185]'
                                : 'text-zinc-400 dark:text-zinc-500'
                            }`}
                          >
                            {String(item.sceneOrder).padStart(2, '0')}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`truncate text-sm font-semibold ${
                                  isActive
                                    ? 'text-[#BE123C] dark:text-[#FB7185]'
                                    : 'text-[#141418] dark:text-zinc-100'
                                }`}
                              >
                                {item.classeLabel}
                              </span>
                              <span className="text-xs text-zinc-400 shrink-0 dark:text-zinc-500">
                                {item.isConfigured ? 'Prête' : 'À compléter'}
                              </span>
                            </div>
                            {item.isConfigured ? (
                              <p className="mt-1 truncate text-xs text-zinc-600 dark:text-zinc-400">
                                {item.song.title || item.skit.title}
                              </p>
                            ) : (
                              <p className="mt-1 truncate text-xs text-zinc-400 dark:text-zinc-500">
                                Scénette et chanson non renseignées
                              </p>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="lg:col-span-8">
                {activeClass && <ClassStageDeck activeClass={activeClass} />}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-zinc-200 bg-[#F9F9FB] py-8 transition-colors duration-200 dark:border-zinc-800 dark:bg-[#0D0E12]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-semibold text-[#141418] dark:text-zinc-100">
              Scène d’École
            </span>
            <span aria-hidden="true">·</span>
            <span>Comédie musicale scolaire · Du CP au CM2</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#top" className="hover:text-[#141418] dark:hover:text-zinc-100">
              Accueil
            </a>
            <a href="#niveaux" className="hover:text-[#141418] dark:hover:text-zinc-100">
              Niveaux & classes
            </a>
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="inline-flex items-center gap-1.5 font-medium hover:text-[#141418] whitespace-nowrap shrink-0 dark:hover:text-zinc-100"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  Thème clair
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  Thème sombre
                </>
              )}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
