export const AUTHOR_GITHUB_URL = 'https://github.com/Fu22210';
export const AUTHOR_EMAIL = 'kariagin.tm@phystech.edu';
export const BRAINLAB_RESEARCH_URL = 'https://github.com/brain-lab-research';
const repository = import.meta.env.GITHUB_REPOSITORY || 'Fu22210/yet-another-game-theory-notes';
export const REPO_URL = `https://github.com/${repository}`;
export const lecturePlaylist = {
  url: 'https://www.youtube.com/playlist?list=PL4_hYwCyhAvax59QcEgEVfbs3F8sSAmci',
  label: 'YouTube lecture playlist',
  title: 'MIPT game theory lectures in Russian, fall 2025',
};

export const textbook = {
  url: 'https://library.fa.ru/files/tirole-game.pdf',
  title: 'Game Theory',
  authors: 'Drew Fudenberg and Jean Tirole',
};

export const UI = {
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
  about: 'I based these notes on the game theory course at the Moscow Institute of Physics and Technology (MIPT). I also read',
  applications: 'I’ll try to include interesting applications of game theory in data science and everyday life. How much does each feature contribute to a model’s prediction? What’s a fair way to split a taxi fare when everyone gets out at a different stop?',
  errorsNote: 'I may have made a mistake in a formula or skipped a step in a proof. Please check the reasoning if you use a result.',
  authorHeading: 'Author',
  authorBioStart: 'I’m ',
  authorName: 'Timofey Karyagin',
  authorBioMid: ', a researcher at ',
  brainLabName: 'BRAIn Lab',
  authorBioEnd: '. You can email me with a question about the notes, a research idea, or a proposal to work together.',
  emailLabel: 'Email',
  contributingHeading: 'Contributing',
  contributingStart: 'If you spot an error in a solution or have a different way to solve the game, open an ',
  issuesLabel: 'issue',
  contributingOr: '. To suggest an edit to the text itself, send a ',
  pullsLabel: 'pull request',
  contributingEnd: '.',
  contentsHeading: 'Contents',
  chaptersWord: (n: number) => (n === 1 ? '1 chapter' : `${n} chapters`),
  chaptersDrawer: (n: number) => `Chapters (${n})`,
  chapterLabel: (n: number) => `Chapter ${n}`,
  partLabel: (roman: string) => `Part ${roman}`,
  updated: (d: string) => `Updated ${d}`,
  top: 'Top',
  printPdf: 'Print / PDF',
  copy: 'Copy',
  copied: 'Copied',
  copyError: 'Error',
  notesLead: 'The chapters follow one another on this page. Use the contents to jump to a particular section.',
};
