import React, { useState, useEffect } from 'react';
import {
  Copy,
  Check,
  Music2,
  BookOpen,
  Mic2,
  ExternalLink,
} from 'lucide-react';
import { ClassMusicalItem } from '../data/musicalData';

type TabMode = 'skit' | 'lyrics' | 'song';

interface ClassStageDeckProps {
  activeClass: ClassMusicalItem;
}

const UUID_REGEX = /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;

export const ClassStageDeck: React.FC<ClassStageDeckProps> = ({ activeClass }) => {
  const [activeTab, setActiveTab] = useState<TabMode>('skit');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [resolvedEmbedUrl, setResolvedEmbedUrl] = useState<string>('');
  const [resolvingSuno, setResolvingSuno] = useState(false);
  const [resolveError, setResolveError] = useState(false);

  useEffect(() => {
    setResolveError(false);
    const directEmbed = activeClass.song.sunoEmbedUrl?.trim();
    const rawUrl = activeClass.song.sunoUrl?.trim();

    if (directEmbed) {
      setResolvedEmbedUrl(directEmbed);
      return;
    }

    if (!rawUrl) {
      setResolvedEmbedUrl('');
      return;
    }

    const uuidMatch = rawUrl.match(UUID_REGEX);
    if (uuidMatch && uuidMatch[1]) {
      setResolvedEmbedUrl(`https://suno.com/embed/${uuidMatch[1]}`);
      return;
    }

    let cancelled = false;
    setResolvingSuno(true);
    fetch(`/api/suno-embed?url=${encodeURIComponent(rawUrl)}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('resolve failed'))))
      .then((data: { embedUrl?: string }) => {
        if (!cancelled) {
          setResolvedEmbedUrl(data.embedUrl ?? '');
          setResolvingSuno(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setResolvedEmbedUrl('');
          setResolvingSuno(false);
          setResolveError(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeClass.id, activeClass.song.sunoEmbedUrl, activeClass.song.sunoUrl]);

  const handleCopyText = async (mode: 'skit' | 'lyrics') => {
    let text = '';
    if (mode === 'skit') {
      text = `${activeClass.classeLabel}${activeClass.skit.title ? ` — ${activeClass.skit.title}` : ''}\n\n${activeClass.skit.lines
        .map((l) => (l.speaker ? `${l.speaker} : ${l.text ?? ''}` : `(${l.direction ?? l.text ?? ''})`))
        .join('\n')}`;
    } else {
      text = `${activeClass.classeLabel}${activeClass.song.title ? ` — ${activeClass.song.title}` : ''}\n\n${activeClass.song.lyrics
        .map((sec) => `${sec.section}\n${sec.lines.join('\n')}`)
        .join('\n\n')}`;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(mode);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Presse-papier indisponible
    }
  };

  if (!activeClass.isConfigured) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-[#1C1E27] md:p-10">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <span className="font-mono tabular-nums text-[#BE123C] dark:text-[#FB7185]">
            {activeClass.niveau}
          </span>
          <span aria-hidden="true">·</span>
          <span>{activeClass.cycle}</span>
          <span aria-hidden="true">·</span>
          <span>Fiche en attente</span>
        </div>
        <h3 className="mt-2 font-display text-2xl font-semibold text-[#141418] dark:text-zinc-50">
          {activeClass.classeLabel}
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          Aucune scénette, parole ou chanson Suno n’a encore été ajoutée pour la classe {activeClass.classeLabel}.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#1C1E27] md:p-8">
      {/* En-tête de la fiche classe */}
      <div className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <span className="font-mono tabular-nums text-[#BE123C] dark:text-[#FB7185]">
            Scène {String(activeClass.sceneOrder).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span>{activeClass.cycle}</span>
          <span aria-hidden="true">·</span>
          <span>Niveau {activeClass.niveau}</span>
          {activeClass.skit.duration && (
            <>
              <span aria-hidden="true">·</span>
              <span>Durée : {activeClass.skit.duration}</span>
            </>
          )}
        </div>
        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#141418] dark:text-zinc-50 sm:text-3xl">
          {activeClass.classeLabel}
        </h3>
      </div>

      {/* Onglets : La Scénette / Les Paroles / La Chanson (Suno) */}
      <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex rounded-lg bg-[#F1F1F5] p-1 dark:bg-[#15171E]"
          role="tablist"
          aria-label="Contenu de la classe"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'skit'}
            onClick={() => setActiveTab('skit')}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'skit'
                ? 'bg-white text-[#141418] shadow-xs dark:bg-[#252834] dark:text-zinc-50'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            01. La Scénette
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'lyrics'}
            onClick={() => setActiveTab('lyrics')}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'lyrics'
                ? 'bg-white text-[#141418] shadow-xs dark:bg-[#252834] dark:text-zinc-50'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            <Mic2 className="h-3.5 w-3.5" />
            02. Les Paroles
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'song'}
            onClick={() => setActiveTab('song')}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'song'
                ? 'bg-white text-[#141418] shadow-xs dark:bg-[#252834] dark:text-zinc-50'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            <Music2 className="h-3.5 w-3.5" />
            03. La Chanson (Suno)
          </button>
        </div>

        {activeTab !== 'song' && activeClass.song.sunoUrl && (
          <button
            type="button"
            onClick={() => setActiveTab('song')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BE123C] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9F1239] whitespace-nowrap shrink-0"
          >
            <Music2 className="h-3.5 w-3.5" />
            Écouter la chanson
          </button>
        )}
      </div>

      {/* Panneau 1 : La Scénette */}
      {activeTab === 'skit' && (
        <div className="mt-6 space-y-6">
          <div className="flex flex-col justify-between gap-4 rounded-lg bg-[#F8F8FA] p-5 dark:bg-[#15171E] sm:flex-row sm:items-start">
            <div className="max-w-xl">
              {activeClass.skit.duration && (
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Durée : {activeClass.skit.duration}
                </p>
              )}
              {activeClass.skit.title && (
                <h4 className="mt-1 font-display text-xl font-semibold text-[#141418] dark:text-zinc-50">
                  {activeClass.skit.title}
                </h4>
              )}
              {activeClass.skit.decor && (
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {activeClass.skit.decor}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => void handleCopyText('skit')}
              className="no-print inline-flex items-center gap-1.5 self-start rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-[#1C1E27] dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              {copiedKey === 'skit' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                  Texte copié
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copier la scénette
                </>
              )}
            </button>
          </div>

          {activeClass.skit.roles.length > 0 && (
            <div className="border-b border-zinc-200 pb-5 dark:border-zinc-800">
              <h5 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                Personnages & accessoires
              </h5>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {activeClass.skit.roles.map((role) => (
                  <div
                    key={role.name}
                    className="rounded-lg border border-zinc-200/80 p-3 dark:border-zinc-800 dark:bg-[#15171E]"
                  >
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {role.name}
                    </p>
                    {role.costume && (
                      <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {role.costume}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h5 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
              Texte et didascalies
            </h5>
            <div className="mt-4 space-y-4">
              {activeClass.skit.lines.map((line, index) =>
                line.direction && !line.speaker ? (
                  <p
                    key={index}
                    className="rounded-lg bg-[#F4F4F8] px-4 py-2.5 text-sm italic text-zinc-600 dark:bg-[#15171E] dark:text-zinc-300"
                  >
                    ({line.direction})
                  </p>
                ) : (
                  <div key={index} className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4">
                    <div className="sm:col-span-4">
                      <span className="text-sm font-semibold text-[#BE123C] dark:text-[#FB7185]">
                        {line.speaker}
                      </span>
                    </div>
                    <div className="sm:col-span-8">
                      <p className="text-[15px] leading-relaxed text-[#141418] dark:text-zinc-200">
                        {line.text}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      )}

      {/* Panneau 2 : Les Paroles */}
      {activeTab === 'lyrics' && (
        <div className="mt-6 space-y-6">
          <div className="flex flex-col justify-between gap-4 rounded-lg bg-[#F8F8FA] p-5 dark:bg-[#15171E] sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Paroles de la chanson
              </p>
              <h4 className="mt-1 font-display text-xl font-semibold text-[#141418] dark:text-zinc-50">
                {activeClass.song.title || activeClass.classeLabel}
              </h4>
            </div>

            <button
              type="button"
              onClick={() => void handleCopyText('lyrics')}
              className="no-print inline-flex items-center gap-1.5 self-start rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-[#1C1E27] dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              {copiedKey === 'lyrics' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                  Paroles copiées
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copier les paroles
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {activeClass.song.lyrics.map((section, idx) => (
              <div
                key={idx}
                className={`rounded-xl border p-5 ${
                  section.section.toLowerCase().includes('refrain')
                    ? 'border-[#BE123C]/25 bg-[#BE123C]/[0.02] dark:border-[#FB7185]/30 dark:bg-[#FB7185]/[0.06]'
                    : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#15171E]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-3 border-b border-zinc-200/80 pb-3 dark:border-zinc-800">
                  <span className="text-sm font-semibold text-[#141418] dark:text-zinc-100">
                    {section.section}
                  </span>
                  {section.cue && (
                    <span className="text-xs italic text-zinc-500 dark:text-zinc-400">
                      {section.cue}
                    </span>
                  )}
                </div>
                <div className="mt-4 space-y-2">
                  {section.lines.map((lyricLine, lIdx) => (
                    <p
                      key={lIdx}
                      className="text-[15px] leading-relaxed text-zinc-800 dark:text-zinc-200"
                    >
                      {lyricLine}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Panneau 3 : Lecteur direct Suno */}
      {activeTab === 'song' && (
        <div className="mt-6 space-y-6">
          <div className="rounded-xl border border-zinc-200 bg-[#F8F8FA] p-5 dark:border-zinc-800 dark:bg-[#15171E] sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Lecteur direct Suno
                </p>
                <h4 className="mt-1 font-display text-xl font-semibold text-[#141418] dark:text-zinc-50">
                  {activeClass.song.title || activeClass.classeLabel}
                </h4>
              </div>
              {activeClass.song.sunoUrl && (
                <a
                  href={activeClass.song.sunoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-print inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-[#BE123C] hover:text-[#BE123C] whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-[#1C1E27] dark:text-zinc-200 dark:hover:border-[#FB7185] dark:hover:text-[#FB7185]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Ouvrir sur Suno
                </a>
              )}
            </div>

            <div className="mt-5">
              {resolvingSuno ? (
                <div className="flex h-[180px] items-center justify-center rounded-xl border border-zinc-200 bg-white text-sm text-zinc-500 dark:border-zinc-800 dark:bg-[#1C1E27] dark:text-zinc-400">
                  Chargement du lecteur Suno…
                </div>
              ) : resolvedEmbedUrl ? (
                <iframe
                  src={resolvedEmbedUrl}
                  title={`Lecteur Suno — ${activeClass.classeLabel}`}
                  allow="autoplay; encrypted-media"
                  className="h-[180px] w-full rounded-xl border border-zinc-200 bg-[#141418] dark:border-zinc-800"
                />
              ) : (
                <div className="rounded-xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-[#1C1E27] dark:text-zinc-300">
                  {resolveError
                    ? 'Le lecteur intégré n’a pas pu résoudre ce lien automatiquement. Utilisez le bouton « Ouvrir sur Suno » ci-dessus.'
                    : 'Aucun lien Suno n’est encore associé à cette classe.'}
                </div>
              )}
            </div>
          </div>

          {activeClass.song.lyrics.length > 0 && (
            <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#15171E]">
              <h5 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                Paroles pendant l’écoute
              </h5>
              <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {activeClass.song.lyrics.map((section, idx) => (
                  <div key={idx}>
                    <p className="text-xs font-semibold text-[#BE123C] dark:text-[#FB7185]">
                      {section.section}
                    </p>
                    <div className="mt-2 space-y-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {section.lines.map((l, i) => (
                        <p key={i}>{l}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
