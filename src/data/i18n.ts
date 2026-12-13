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

export const lectureLinks = [
  { url: 'https://www.youtube.com/watch?v=8ko_AJEcHvM', en: 'Introduction', ru: 'Введение' },
  { url: 'https://www.youtube.com/watch?v=SP0uezxVOqk', en: 'Nash’s theorem', ru: 'Теорема Нэша' },
  { url: 'https://www.youtube.com/watch?v=tgvovOsE_10', en: 'Auctions', ru: 'Аукционы' },
];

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
    repoLinkLabel: string;
    aboutHeading: string;
    about: string;
    errorsNote: string;
    authorHeading: string;
    authorBioStart: string;
    authorName: string;
    authorBioMid: string;
    brainLabName: string;
    authorBioEnd: string;
    emailLabel: string;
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
    notesLead: string;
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
    repoLinkLabel: 'View repository',
    aboutHeading: 'About',
    about: 'These notes are based on the game theory course at the Moscow Institute of Physics and Technology (MIPT). I’ve tried to supplement the lectures with applications of game theory that I found particularly interesting.',
    errorsNote:
      'These are living study notes, so typos, rough derivations, and mistakes are possible. Please treat proofs and formulas critically.',
    authorHeading: 'Author',
    authorBioStart: 'Written by ',
    authorName: 'Timofey Karyagin',
    authorBioMid: ', researcher at ',
    brainLabName: 'BRAIn Lab',
    authorBioEnd:
      '. Feel free to reach out with any proposals, research ideas, or questions.',
    emailLabel: 'Email',
    contributingHeading: 'Contributing',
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
    emptyHome: 'Chapters are in progress and will appear here as they are written.',
    emptyNotes: 'No chapters published yet. They will appear on this page once added.',
    notesLead: 'All chapters compiled into one continuous reading page.',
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
    repoLinkLabel: 'Репозиторий на GitHub',
    aboutHeading: 'О конспекте',
    about: 'Эти заметки основаны на курсе теории игр в МФТИ. Я постарался дополнить материал лекций примерами применения теории игр, которые показались мне особенно интересными.',
    errorsNote:
      'В записях возможны ошибки, в том числе в формулах и доказательствах.',
    authorHeading: 'Об авторе',
    authorBioStart: 'Автор конспекта — ',
    authorName: 'Тимофей Карягин',
    authorBioMid: ', исследователь в ',
    brainLabName: 'BRAIn Lab',
    authorBioEnd:
      '. Мне можно писать по любым предложениям, вопросам и идеям сотрудничества.',
    emailLabel: 'Почта',
    contributingHeading: 'Дополнения',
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
    emptyHome: 'Здесь появится оглавление, когда будет готова первая глава.',
    emptyNotes: 'Главы пока не опубликованы. Они появятся здесь по мере добавления.',
    notesLead: 'Все главы собраны в одну непрерывную страницу для чтения.',
  },
};
