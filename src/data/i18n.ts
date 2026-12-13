import type { Lang } from '../utils/notes';

export const AUTHOR_GITHUB_URL = 'https://github.com/Fu22210';
export const AUTHOR_EMAIL = 'kariagin.tm@phystech.edu';
export const BRAINLAB_RESEARCH_URL = 'https://github.com/brain-lab-research';
const repository = process.env.GITHUB_REPOSITORY;
export const REPO_URL = repository ? `https://github.com/${repository}` : undefined;
export const lecturePlaylist = {
  url: 'https://www.youtube.com/playlist?list=PL4_hYwCyhAvax59QcEgEVfbs3F8sSAmci',
  en: 'YouTube lecture playlist',
  ru: 'Плейлист лекций на YouTube',
  title: { en: 'MIPT game theory lectures in Russian, fall 2025', ru: 'Курс теории игр МФТИ, осень 2025' },
};

export const UI: Record<
  Lang,
  {
    htmlLang: string;
    homeTitle: string;
    notesTitle: string;
    metaDesc: string;
    brandTitle: string;
    subtitle: string;
    navHome: string;
    navNotes: string;
    readNotesCta: string;
    about: string;
    errorsNote: string;
    concertTitle: string;
    concertNote: string;
    bach: string;
    stravinsky: string;
    contactInvite: string;
    skipContent: string;
    authorHeading: string;
    authorName: string;
    authorBioMid: string;
    brainLabName: string;
    contributingHeading: string;
    localContributing: string;
    contributingStart: string;
    issuesLabel: string;
    contributingOr: string;
    pullsLabel: string;
    contributingEnd: string;
    contentsHeading: string;
    chaptersWord: (n: number) => string;
    chaptersDrawer: (n: number) => string;
    chapterLabel: (n: number) => string;
    partLabel: (roman: string) => string;
    updated: (d: string) => string;
    top: string;
    printPdf: string;
    copy: string;
    copied: string;
    copyError: string;
    emptyRail: string;
    emptyHome: string;
    emptyNotes: string;
  }
> = {
  en: {
    htmlLang: 'en',
    homeTitle: 'Yet Another Game Theory Notes',
    notesTitle: 'Notes | Yet Another Game Theory Notes',
    metaDesc: 'Personal game theory notes by Timofey Karyagin, available in English and Russian.',
    brandTitle: 'Yet Another Game Theory Notes',
    subtitle: 'Strategies, payoffs and equilibria',
    navHome: 'Overview',
    navNotes: 'Notes',
    readNotesCta: 'Read the notes',
    about: 'These notes are based on the game theory course at the Moscow Institute of Physics and Technology (MIPT). I’ve tried to supplement the lectures with applications of game theory that I found particularly interesting.',
    errorsNote:
      'There may be mistakes in the notes, including in the formulas and proofs.',
    concertTitle: 'Bach or Stravinsky?',
    concertNote: 'Two friends want to attend the same concert. Each cell gives the payoff to the row player first, then the column player.',
    bach: 'Bach',
    stravinsky: 'Stravinsky',
    contactInvite: 'For questions or suggestions, write to',
    skipContent: 'Skip to content',
    authorHeading: 'Author',
    authorName: 'Timofey Karyagin',
    authorBioMid: ', a researcher at ',
    brainLabName: 'BRAIn Lab',
    contributingHeading: 'Corrections',
    localContributing: 'If you find a mistake or have another way to solve a game, please write to me.',
    contributingStart:
      'If you find a mistake or have another way to solve a game, open an ',
    issuesLabel: 'issue',
    contributingOr: ' or submit a ',
    pullsLabel: 'pull request',
    contributingEnd: '.',
    contentsHeading: 'Contents',
    chaptersWord: (n) => (n === 1 ? '1 chapter' : `${n} chapters`),
    chaptersDrawer: (n) => `Chapters (${n})`,
    chapterLabel: (n) => `Chapter ${n}`,
    partLabel: (roman) => `Part ${roman}`,
    updated: (d) => `Updated ${d}`,
    top: 'Top',
    printPdf: 'Print / PDF',
    copy: 'Copy',
    copied: 'Copied',
    copyError: 'Error',
    emptyRail: 'No chapters yet',
    emptyHome: 'The first chapter is still to come.',
    emptyNotes: 'The first chapter is still to come.',
  },
  ru: {
    htmlLang: 'ru',
    homeTitle: 'Ещё один конспект по теории игр',
    notesTitle: 'Конспект | Ещё один конспект по теории игр',
    metaDesc: 'Личный конспект Тимофея Карягина по теории игр на русском и английском языках.',
    brandTitle: 'Ещё один конспект по теории игр',
    subtitle: 'Стратегии, выигрыши и равновесия',
    navHome: 'Обложка',
    navNotes: 'Конспект',
    readNotesCta: 'Открыть конспект',
    about: 'Эти заметки основаны на курсе теории игр в МФТИ. Я постарался дополнить материал лекций примерами применения теории игр, которые показались мне особенно интересными.',
    errorsNote:
      'В записях возможны ошибки, в том числе в формулах и доказательствах.',
    concertTitle: 'Бах или Стравинский?',
    concertNote: 'Двое хотят пойти на концерт вместе. В каждой клетке сначала указан выигрыш игрока строки, затем игрока столбца.',
    bach: 'Бах',
    stravinsky: 'Стравинский',
    contactInvite: 'Для вопросов и предложений —',
    skipContent: 'К основному тексту',
    authorHeading: 'Автор',
    authorName: 'Тимофей Карягин',
    authorBioMid: ', исследователь в ',
    brainLabName: 'BRAIn Lab',
    contributingHeading: 'Поправки и дополнения',
    localContributing: 'Если заметили ошибку или хотите предложить другой способ решить игру, напишите мне на почту.',
    contributingStart:
      'Если заметили ошибку или хотите предложить другой способ решить игру, откройте ',
    issuesLabel: 'issue',
    contributingOr: ' или пришлите ',
    pullsLabel: 'pull request',
    contributingEnd: '.',
    contentsHeading: 'Содержание',
    chaptersWord: (n) => {
      const m10 = n % 10;
      const m100 = n % 100;
      if (m10 === 1 && m100 !== 11) return `${n} глава`;
      if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} главы`;
      return `${n} глав`;
    },
    chaptersDrawer: (n) => `Главы (${n})`,
    chapterLabel: (n) => `Глава ${n}`,
    partLabel: (roman) => `Часть ${roman}`,
    updated: (d) => `Обновлено ${d}`,
    top: 'Наверх',
    printPdf: 'Печать / PDF',
    copy: 'Копировать',
    copied: 'Скопировано',
    copyError: 'Ошибка',
    emptyRail: 'Глав пока нет',
    emptyHome: 'Первая глава пока не опубликована.',
    emptyNotes: 'Первая глава пока не опубликована.',
  },
};
