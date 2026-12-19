import type { Lang } from '../utils/notes';

export const SHOW_LANGUAGE_SWITCH = false;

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
    metaDesc: 'Timofey Karyagin’s notes on the game theory course at MIPT and its applications.',
    brandTitle: 'Yet Another Game Theory Notes',
    subtitle: 'Strategies, payoffs and equilibria',
    navHome: 'Overview',
    navNotes: 'Notes',
    readNotesCta: 'Read the notes',
    repoLinkLabel: 'View repository',
    aboutHeading: 'About',
    about: 'I based these notes on the game theory course at the Moscow Institute of Physics and Technology (MIPT). Alongside the lectures, I’ve tried to include applications of game theory that I wanted to explore further.',
    errorsNote: 'I may have made a mistake in a formula or skipped a step in a proof. Please check the reasoning if you use a result.',
    authorHeading: 'Author',
    authorBioStart: 'I’m ',
    authorName: 'Timofey Karyagin',
    authorBioMid: ', a researcher at ',
    brainLabName: 'BRAIn Lab',
    authorBioEnd: '. You can email me with a question about the notes, a research idea, or a proposal to work together.',
    emailLabel: 'Email',
    contributingHeading: 'Contributing',
    localContributing: 'If you find a mistake or have another way to solve a game, please write to me.',
    contributingStart: 'If you spot an error in a solution or have a different way to solve the game, open an ',
    issuesLabel: 'issue',
    contributingOr: '. To suggest an edit to the text itself, send a ',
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
    emptyHome: 'The first chapter will appear here alongside links to its sections.',
    emptyNotes: 'There are no published chapters yet. As I add them, you’ll be able to read them here in order.',
    notesLead: 'The chapters follow one another on this page. Use the contents to jump to a particular section.',
  },
  ru: {
    htmlLang: 'ru',
    homeTitle: 'Ещё один конспект по теории игр',
    notesTitle: 'Конспект | Ещё один конспект по теории игр',
    metaDesc: 'Конспект Тимофея Карягина по курсу теории игр в МФТИ с примерами применения теории игр.',
    brandTitle: 'Ещё один конспект по теории игр',
    subtitle: 'Стратегии, выигрыши и равновесия',
    navHome: 'Обложка',
    navNotes: 'Конспект',
    readNotesCta: 'Открыть конспект',
    repoLinkLabel: 'Репозиторий на GitHub',
    aboutHeading: 'О конспекте',
    about: 'За основу я взял курс теории игр в МФТИ. К материалу лекций я постарался добавить примеры применения теории игр, которые мне самому захотелось разобрать подробнее.',
    errorsNote: 'В моих записях могут быть ошибки, в том числе в формулах и доказательствах.',
    authorHeading: 'Об авторе',
    authorBioStart: 'Меня зовут ',
    authorName: 'Тимофей Карягин',
    authorBioMid: '. Я работаю исследователем в ',
    brainLabName: 'BRAIn Lab',
    authorBioEnd: '. Если у вас есть вопрос о конспекте, тема для обсуждения или идея для совместной работы, напишите мне.',
    emailLabel: 'Почта',
    contributingHeading: 'Дополнения',
    localContributing: 'Если заметили ошибку или хотите предложить другой способ решить игру, напишите мне на почту.',
    contributingStart: 'Если найдёте ошибку в решении или захотите предложить своё, напишите об этом в ',
    issuesLabel: 'issue',
    contributingOr: '. Правку в сам текст можно прислать через ',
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
    emptyHome: 'Здесь появится первая глава со ссылками на её разделы.',
    emptyNotes: 'Первую главу я пока не опубликовал. По мере добавления глав их можно будет читать здесь подряд.',
    notesLead: 'Главы идут подряд. Через оглавление можно сразу перейти к нужному разделу.',
  },
};
