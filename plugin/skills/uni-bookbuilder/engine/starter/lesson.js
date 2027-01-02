// lesson.js: compact lesson, about 90 minutes. Fill in every {{...}}. Fields: references/lessons.md. A finished one: _system/engine/lesson/example/lesson.js
// One page = one main idea (`idea`). Situation first, then the numbers. Copy an exam page for every old exam question of this part; about 15 pages in all.
// Another language: Object.assign(SET, { lang: 'da', numbers: 'da-DK', ui: {...} });  lesson.py strings <folder> prints the texts to translate.

const LESSON = {
 id: '@@ID@@',      // storage key: never change it after the student has started
 course: '@@COURSE@@', title: '@@TITLE@@', exam: '{{exam form and date}}', part: 'Part @@N@@ of {{number of parts}}',
 lead: '{{two sentences: what you can do after this lesson, and how much of the exam it is}}',
 compact: 1, breaks: [0, 1],                 // short breaks after these stops, counted from 0
 stops: [
  {n:'{{The idea}}',min:20,core:1,d:'{{short description}}',take:'{{the one sentence to remember}}'},
  {n:'{{The exam question}}',min:45,core:1,d:'{{short description}}',take:'{{the one sentence to remember}}'},
  {n:'From memory',min:25,core:0,d:'Explain it and take a short test',take:'{{what you can do now}}'}],
  // more practice for those who want it: {n:'Extra practice',min:20,extra:1,d:'...',take:'...'}; it is not counted in the time
 screens: [
 // ---------- stop 1: feel it, see it, try it with small numbers
 {id:'p@@N@@-guess',stop:0,k:'choice',guess:1,h:'{{An everyday situation}}',
  html:`<p>{{Who are you, what happens, what must you decide? Three or four sentences.}}</p><p class="rule">{{One question that needs no knowledge, only common sense.}}</p>`,
  opts:[{t:'{{answer}}',why:'{{why not}}'},{t:'{{right answer}}',ok:1,why:'{{why, and the link to the course}}'},{t:'{{answer}}',why:'{{why not}}'}]},
 {id:'p@@N@@-film',stop:0,k:'film',film:'idea',h:'{{What the film shows}}',idea:'{{the idea in one plain sentence}}',after:`<p class="rule">{{The yes/no question or rule that helps you recognise it.}}</p>`},
 {id:'p@@N@@-small',stop:0,k:'widget',h:'{{The same idea with small numbers}}',idea:'{{one sentence}}',
  html:`<h3>The situation</h3><p>{{Who you are, what must be decided, and the question. 2 to 4 sentences.}}</p>`+tbl(['{{What you know}}',''],[['{{For each unit, in kr}}'],['{{Price}}<small>{{what it means in plain words}}</small>','{{60}}'],['{{Paid once a month, in kr}}'],['{{Fixed costs}}<small>{{plain words}}</small>','{{4,500}}']])+`<p class="read"><b>How to read it.</b> {{Walk down the column in one or two sentences.}}</p>`,
  form:`<p><b>1. {{A plain question?}}</b><br>{{Course term}} = {{term}} − {{term}}</p><p><b>2. {{A plain question?}}</b><br>{{Course term}} = ${frac('{{top}}','{{bottom}}')}</p><p><small>Tiny example: {{price 10, cost 6: 10 − 6 = 4.}}</small></p>`,
  parts:[{g:'{{Name of this block}}',t:'{{What this block is for.}}'},
   {id:'a1',label:'{{A full question with the course term?}}',sub:'{{the term in plain words}}',u:'kr',ans:0,how:'{{60 − 35 = 25}}',hint:'{{One instruction with the names of the numbers, without the answer.}}',err:'{{The general rule, for the error sheet.}}',traps:[[1,'{{What goes wrong when a student gets this number.}}']]}],
  after:`<p class="rule">{{What the answer means.}} {{When does the rule stop working?}}</p>`},

 // ---------- stop 2: one exam question per page. Solve one half in a table, let the learner do the other half
 {id:'p@@N@@-exam1',stop:1,k:'exam',h:'{{Firm: what is asked}}',idea:'{{one sentence}}',src:'{{Exam, year, question}}',pts:10,min:18,     // your own question: add own:1 and ai() in `why`
  paper:`<p>{{The question exactly as it is printed.}}</p>`+Q(1,'{{the printed question}}'),
  words:[['{{difficult word}}','{{its meaning here}}']],
  given:`<h3>The story</h3><p>{{The same thing in 2 to 4 plain sentences, in time order, ending with the question.}}</p>`+tbl(['{{Data}}',''],[['{{line}}','{{number}}']]),
  form:`<p><b>1. {{A plain question?}}</b><br>{{Term}} = {{term}} − {{term}}</p>`,
  parts:[{g:'1. {{First half}}: solved for you',t:'{{What to notice in this half.}}',x:tbl(['{{First half}}',''],[['{{Term}}: {{sum}}','{{result}}'],['{{Term}}: {{sum}}','{{result}}']],[1])},
   {id:'e1first',label:'{{Final answer of the first half}}',u:'units',ans:0,final:1,fastOnly:1,how:'{{a ÷ b = c}}',hint:'{{instruction}}',err:'{{rule}}'},          // only asked in Exam mode
   {g:'2. {{Second half}}: your turn',t:'{{What is different now, and what stays the same.}}'},
   {id:'e1a',label:'{{First small sum?}}',sub:'{{plain words}}',u:'kr',ans:0,how:'{{a − b = c}}',hint:'{{instruction}}',err:'{{rule}}'},
   {id:'e1b',label:'{{Final answer?}}',u:'units',ans:0,final:1,how:'{{a ÷ b = c}}',hint:'{{instruction}}',err:'{{rule}}',traps:[[1,'{{what went wrong}}']]},
   {g:'3. {{Your comment}}',t:'A comment says what you see, why it happened and what it means for the firm.'},
   {id:'e1c',pick:1,final:1,label:'Which comment earns the most points?',opts:['{{only the numbers}}','{{number, reason and meaning}}','{{an opinion without numbers}}'],ok:1,how:'{{why it is the best}}',err:'A comment = what you see + why + what it means for the firm.'}],
  write:tbl(['{{Line}}','{{First}}','{{Second}}'],[['{{Term}}','{{n}}','{{n}}']])+`<p>{{The full comment, ready to adapt in the exam.}}</p>`,
  why:`<p>{{Source: official solution, file name; or: no official solution, this answer is mine.}} {{write ai() here, in a template, if it is yours}}</p>`},

 // ---------- stop 3: from memory
 {id:'p@@N@@-write',stop:2,k:'write',h:'Explain it in your own words',idea:'{{one sentence}}',q:'{{A full question with the two terms the answer must use.}}',minWords:25,
  rubric:'{{marking point; marking point; marking point}}',model:`<p>{{model answer with the terms in <b>bold</b>}}</p>`},
 {id:'p@@N@@-drill',stop:2,k:'drill',h:'What does the question ask for?',html:`<p>In the exam nobody tells you which method to use. Read each case and decide.</p>`,types:['{{method A}}','{{method B}}'],
  items:[['{{A small complete case in two or three full sentences that ends with a question.}}',0,'{{Slim Book, theme 1}}','{{the words that give it away, and why}}'],['{{case}}',1,'{{where to read}}','{{reason}}']]},
 {id:'p@@N@@-mock',stop:2,k:'mock',h:'Short test, without help',min:10,html:`<p>All questions are new. Use what the real exam allows.</p>`,
  items:[{t:'{{topic}}',pts:5,q:'{{a complete case with all numbers and one question}}',u:'kr',ans:0,how:'{{a − b = c}}',why:'{{explanation}}'},{t:'{{topic}}',pts:3,q:'{{question}}',opts:['{{option}}','{{option}}','{{option}}'],ok:2,why:'{{reason}}'}]},
 {id:'p@@N@@-sheet',stop:2,k:'sheet',h:'What to take with you',html:`<p>This list was made from your mistakes in this lesson. Copy it into your chat with the AI, so that it knows what to repeat.</p>`,next:`<p>{{what comes in the next lesson}}</p>`}
 ],
 videos: {}                                    // {2: [['Title', 'https://...']]}: only pages that you opened and checked
};
