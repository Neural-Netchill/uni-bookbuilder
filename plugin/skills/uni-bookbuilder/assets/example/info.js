// info.js: content of "<Course> Exam Info.docx" AND of the "Course info" section of the main book (same data, one source).
// Block types: {kv:[[label, value | [values]]]} | {ul:[...]} | {p:'...'} | {h2:'sub heading'}
module.exports = {
  updated: '25 Nov 2026',
  sections: [
    { h: 'Exam', id: 'info_exam', blocks: [{ kv: [
      ['Form', 'Individual written exam on premises, 2 hours'],
      ['Date', 'January (exact date not announced yet; check the exam plan)'],
      ['AI rules', 'AI-made notes: not mentioned in the rules; ask the teacher'], ['Grading', '7-point scale, internal examiner'],
    ] }] },
    { h: 'Requirements and deadlines', id: 'info_req', blocks: [{ ul: ['No mandatory hand-ins found in the sources.'] }] },
    { h: 'People and logistics', id: 'info_people', blocks: [{ kv: [
      ['Course responsible', 'Name, email (from the course description)'],
      ['Links', ['[Course on itslearning](https://example.itslearning.com/)']],
    ] }] },
    { h: 'Learning goals', id: 'info_goals', blocks: [{ ul: ['Very short goal 1.', 'Very short goal 2.'] }] },
    { h: 'Literature', id: 'info_lit', blocks: [{ p: 'Author, title, edition (from the course description).' }] },
  ],
};
