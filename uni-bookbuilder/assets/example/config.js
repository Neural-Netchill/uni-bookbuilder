// config.js: one per course. Everything course-specific that is not content.
module.exports = {
  SEM: 'S1',
  TERM: 'Autumn 2026',
  COURSE: 'Example Course',                    // exact course name; also the start of every file name
  BOOKS: 'both',                               // which books this course has: 'both', 'main' or 'slim' (references/versions.md)
  // MAIN_NAME: 'Exam Book', SLIM_NAME: 'Pocket Book',   // optional: another name for a changed version (cover and file name)
  UPDATED: '25 Nov 2026',                      // date of this build (cover line)
  COVER_NOTE: '',                              // one short sentence: cancellations, extra sections ('' = none)
  FORMULARY_NAME: 'Frameworks and formulas',   // 'Formulary and T-account ledger' for accounting-type courses
  PRACTICE_INTRO: 'The exam is a 2-hour written exam, so each lecture has short questions with an answer outline.',
  LEAVE_OUT: [],                               // optional closing parts to drop: 'lr_cross', 'lr_practice', 'lr_examples', 'lr_mistakes'
  EXTRAS: ['case1.js'],                        // extra sections after the lectures, in this order ([] = none)
};
// Lectures are found by file name: lec1.js, lec2.js ... Themes for the slim book: theme1.js, theme2.js ...
