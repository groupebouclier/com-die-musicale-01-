import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { ClassMusicalItem, CycleType, NiveauType, NIVEAUX_ORDER } from '../data/musicalData';

interface ClassEditorModalProps {
  isOpen: boolean;
  initialItem: ClassMusicalItem | null;
  nextSceneOrder: number;
  onClose: () => void;
  onSave: (item: ClassMusicalItem) => void;
}

const getCycleForNiveau = (niveau: NiveauType): CycleType => {
  if (niveau === 'CP' || niveau === 'CE1' || niveau === 'CE2') return 'Cycle 2';
  return 'Cycle 3';
};

export const ClassEditorModal: React.FC<ClassEditorModalProps> = ({
  isOpen,
  initialItem,
  nextSceneOrder,
  onClose,
  onSave,
}) => {
  const [niveau, setNiveau] = useState<NiveauType>('CP');
  const [classeLabel, setClasseLabel] = useState('');
  const [skitTitle, setSkitTitle] = useState('');
  const [skitDuration, setSkitDuration] = useState('');
  const [skitDecor, setSkitDecor] = useState('');
  const [skitScriptRaw, setSkitScriptRaw] = useState('');
  const [songTitle, setSongTitle] = useState('');
  const [sunoUrl, setSunoUrl] = useState('');
  const [lyricsRaw, setLyricsRaw] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    if (initialItem) {
      setNiveau(initialItem.niveau);
      setClasseLabel(initialItem.classeLabel);
      setSkitTitle(initialItem.skit.title);
      setSkitDuration(initialItem.skit.duration);
      setSkitDecor(initialItem.skit.decor);
      setSkitScriptRaw(
        initialItem.skit.lines
          .map((l) => (l.speaker ? `${l.speaker} : ${l.text ?? ''}` : `(${l.direction ?? l.text ?? ''})`))
          .join('\n')
      );
      setSongTitle(initialItem.song.title);
      setSunoUrl(initialItem.song.sunoUrl ?? '');
      setLyricsRaw(
        initialItem.song.lyrics
          .map((sec) => `${sec.section}\n${sec.lines.join('\n')}`)
          .join('\n\n')
      );
    } else {
      setNiveau('CP');
      setClasseLabel('');
      setSkitTitle('');
      setSkitDuration('');
      setSkitDecor('');
      setSkitScriptRaw('');
      setSongTitle('');
      setSunoUrl('');
      setLyricsRaw('');
    }
  }, [isOpen, initialItem]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!classeLabel.trim()) {
      setErrorMsg('Merci de renseigner le nom de la classe.');
      return;
    }

    setIsSaving(true);
    setErrorMsg('');

    let resolvedEmbed = '';
    const cleanUrl = sunoUrl.trim();
    if (cleanUrl) {
      const uuidMatch = cleanUrl.match(/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i);
      if (uuidMatch && uuidMatch[1]) {
        resolvedEmbed = `https://suno.com/embed/${uuidMatch[1]}`;
      } else if (cleanUrl.includes('suno.com')) {
        try {
          const resp = await fetch(`/api/suno-embed?url=${encodeURIComponent(cleanUrl)}`);
          if (resp.ok) {
            const data = (await resp.json()) as { embedUrl?: string };
            resolvedEmbed = data.embedUrl ?? '';
          }
        } catch {
          // Sera réessayé lors de l'affichage
        }
      }
    }

    const parsedLines = skitScriptRaw
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        if ((line.startsWith('(') && line.endsWith(')')) || (line.startsWith('[') && line.endsWith(']'))) {
          return { direction: line.slice(1, -1).trim() };
        }
        const colonIdx = line.indexOf(':');
        if (colonIdx > 0 && colonIdx < 45) {
          return {
            speaker: line.slice(0, colonIdx).trim(),
            text: line.slice(colonIdx + 1).trim(),
          };
        }
        return { speaker: 'Élève', text: line };
      });

    const blocks = lyricsRaw
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);

    const parsedLyrics = blocks.map((block, idx) => {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      const first = lines[0] || `Partie ${idx + 1}`;
      const isHeader =
        first.toLowerCase().startsWith('couplet') ||
        first.toLowerCase().startsWith('refrain') ||
        first.toLowerCase().startsWith('pont') ||
        first.toLowerCase().startsWith('final');
      return {
        section: isHeader ? first : `Partie ${idx + 1}`,
        lines: isHeader ? lines.slice(1) : lines,
      };
    });

    const hasContent = Boolean(
      skitTitle.trim() ||
        skitDecor.trim() ||
        parsedLines.length > 0 ||
        songTitle.trim() ||
        cleanUrl ||
        parsedLyrics.length > 0
    );

    const newItem: ClassMusicalItem = {
      id: initialItem ? initialItem.id : `classe-${Date.now()}`,
      sceneOrder: initialItem ? initialItem.sceneOrder : nextSceneOrder,
      cycle: getCycleForNiveau(niveau),
      niveau,
      classeLabel: classeLabel.trim(),
      isConfigured: hasContent,
      skit: {
        title: skitTitle.trim(),
        duration: skitDuration.trim(),
        decor: skitDecor.trim(),
        roles: initialItem?.skit.roles ?? [],
        lines: parsedLines,
      },
      song: {
        title: songTitle.trim(),
        sunoUrl: cleanUrl || undefined,
        sunoEmbedUrl: resolvedEmbed || undefined,
        lyrics: parsedLyrics,
      },
    };

    setIsSaving(false);
    onSave(newItem);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs dark:bg-black/70"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-classe-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-[#15171E] md:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-4 dark:border-zinc-800">
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Fiche de classe
            </p>
            <h3
              id="modal-classe-title"
              className="mt-1 font-display text-2xl font-semibold text-[#141418] dark:text-zinc-50"
            >
              {initialItem ? `Éditer ${initialItem.classeLabel}` : 'Ajouter une classe'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="rounded-lg border border-zinc-200 p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-[#BE123C] dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="edit-niveau"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Niveau
              </label>
              <select
                id="edit-niveau"
                value={niveau}
                onChange={(e) => setNiveau(e.target.value as NiveauType)}
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-[#BE123C] focus:outline-none dark:border-zinc-700 dark:bg-[#1C1E27] dark:text-zinc-100 dark:focus:border-[#FB7185]"
              >
                {NIVEAUX_ORDER.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="edit-classe"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Nom de la classe
              </label>
              <input
                id="edit-classe"
                type="text"
                value={classeLabel}
                onChange={(e) => setClasseLabel(e.target.value)}
                placeholder="Ex. CP 2"
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#BE123C] focus:outline-none dark:border-zinc-700 dark:bg-[#1C1E27] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-[#FB7185]"
              />
            </div>
          </div>

          <div className="border-t border-zinc-200 pt-5 dark:border-zinc-800">
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Scénette</h4>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label
                  htmlFor="edit-skit-title"
                  className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Titre de la scénette
                </label>
                <input
                  id="edit-skit-title"
                  type="text"
                  value={skitTitle}
                  onChange={(e) => setSkitTitle(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-[#BE123C] focus:outline-none dark:border-zinc-700 dark:bg-[#1C1E27] dark:text-zinc-100 dark:focus:border-[#FB7185]"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-skit-duration"
                  className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Durée
                </label>
                <input
                  id="edit-skit-duration"
                  type="text"
                  value={skitDuration}
                  onChange={(e) => setSkitDuration(e.target.value)}
                  placeholder="Ex. ~3 min 30"
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#BE123C] focus:outline-none dark:border-zinc-700 dark:bg-[#1C1E27] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-[#FB7185]"
                />
              </div>
            </div>

            <div className="mt-3">
              <label
                htmlFor="edit-skit-decor"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Décor
              </label>
              <input
                id="edit-skit-decor"
                type="text"
                value={skitDecor}
                onChange={(e) => setSkitDecor(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-[#BE123C] focus:outline-none dark:border-zinc-700 dark:bg-[#1C1E27] dark:text-zinc-100 dark:focus:border-[#FB7185]"
              />
            </div>

            <div className="mt-3">
              <label
                htmlFor="edit-skit-lines"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Texte de la scénette (« Personnage : réplique » ou « (didascalie) »)
              </label>
              <textarea
                id="edit-skit-lines"
                rows={6}
                value={skitScriptRaw}
                onChange={(e) => setSkitScriptRaw(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm leading-relaxed text-zinc-900 focus:border-[#BE123C] focus:outline-none dark:border-zinc-700 dark:bg-[#1C1E27] dark:text-zinc-100 dark:focus:border-[#FB7185]"
              />
            </div>
          </div>

          <div className="border-t border-zinc-200 pt-5 dark:border-zinc-800">
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Paroles et lien Suno
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="edit-song-title"
                  className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Titre de la chanson
                </label>
                <input
                  id="edit-song-title"
                  type="text"
                  value={songTitle}
                  onChange={(e) => setSongTitle(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-[#BE123C] focus:outline-none dark:border-zinc-700 dark:bg-[#1C1E27] dark:text-zinc-100 dark:focus:border-[#FB7185]"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-song-url"
                  className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Lien Suno
                </label>
                <input
                  id="edit-song-url"
                  type="url"
                  value={sunoUrl}
                  onChange={(e) => setSunoUrl(e.target.value)}
                  placeholder="https://suno.com/s/..."
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#BE123C] focus:outline-none dark:border-zinc-700 dark:bg-[#1C1E27] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-[#FB7185]"
                />
              </div>
            </div>

            <div className="mt-3">
              <label
                htmlFor="edit-lyrics"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Paroles (séparez couplets et refrains par une ligne vide)
              </label>
              <textarea
                id="edit-lyrics"
                rows={5}
                value={lyricsRaw}
                onChange={(e) => setLyricsRaw(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm leading-relaxed text-zinc-900 focus:border-[#BE123C] focus:outline-none dark:border-zinc-700 dark:bg-[#1C1E27] dark:text-zinc-100 dark:focus:border-[#FB7185]"
              />
            </div>
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
            >
              {errorMsg}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-[#1C1E27] dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-lg bg-[#BE123C] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#9F1239] disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {isSaving ? 'Enregistrement…' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
