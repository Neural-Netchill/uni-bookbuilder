// info.js: exam and course info, used for the Exam Info file AND the "Course info" part of the book.
// Replace every "Not checked yet": the fact with its source, or "Not announced yet" after you looked.
module.exports = { updated: '', sections: [
  { h: 'Exam', id: 'info_exam', blocks: [{ kv: [
    ['Form', 'Not checked yet'], ['Date and time', 'Not checked yet'], ['Place', 'Not checked yet'], ['Duration', 'Not checked yet'], ['What is examined', 'Not checked yet'],
    ['Aids', 'Not checked yet'], ['AI rules', 'Not checked yet'], ['Grading', 'Not checked yet'], ['Hand-in', 'Not checked yet'], ['Re-exam', 'Not checked yet'], ['Old exams', 'Not checked yet'] ] }] },
  { h: 'Requirements and deadlines', id: 'info_req', blocks: [{ ul: ['Not checked yet'] }] },
  { h: 'People and logistics', id: 'info_people', blocks: [{ kv: [['Teacher', 'Not checked yet'], ['Course page', 'Not checked yet'], ['Size', 'Not checked yet']] }] },
  { h: 'Learning goals', id: 'info_goals', blocks: [{ ul: ['Not checked yet'] }] },
  { h: 'Literature', id: 'info_lit', blocks: [{ p: 'Not checked yet' }] },
] };
