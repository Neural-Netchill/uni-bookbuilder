// lesson.js: EXAMPLE lesson, everything in it is invented. It shows every kind of page. Copy the structure, never the content.
// Format of every field: references/lessons.md. Check with: python lesson.py check <this folder>
// Another language? Uncomment, and translate every text that `python lesson.py strings <folder>` prints.
// Object.assign(SET, { lang: 'da', numbers: 'da-DK', ui: { 'Back': 'Tilbage' } });

const COSTS = tbl(['Soup truck, one month',''],[
  ['For each bowl, in kr'],
  ['Price<small>what a guest pays</small>','60'],
  ['Variable cost<small>soup, bread, bowl and spoon</small>','35'],
  ['Paid once a month, in kr'],
  ['Fixed costs<small>permit and rent of the truck</small>','4,500']])+
  `<p class="read"><b>How to read it.</b> Every guest pays kr 60, and every bowl costs kr 35 to make. The kr 4,500 must be paid even if nobody comes.</p>`;

const KITE = `<p>Kite Works Ltd. produces and sells one product, the kite K1. The following data are budgeted for March:</p>`+tbl(['Kite Works, March',''],[
  ['Selling price per unit','DKK 240'],['Direct materials per unit','DKK 90'],['Direct labour per unit','DKK 50'],['Variable overhead per unit','DKK 20'],['Fixed costs per month','DKK 36,000'],['Budgeted sales','600 units']]);

const LESSON = {
 id: 'example-course-1',                      // storage key: unique per lesson, never change it after the student has started
 course: 'Example Course', title: 'Costs and breakeven', exam: 'Written exam, 2 hours', part: 'Part 1 of 1',
 lead: 'How many bowls of soup must you sell before you earn anything? In this lesson you find out, and then you solve the same question the way an exam asks it.',
 // learner: 'a first-year student who likes everyday examples', breakMin: 5, accent: '#e4002b',   // optional
 compact: 1, breaks: [1],                      // one main idea per page; one break, after stop 2 (counted from 0)
 stops: [
  {n:'Which costs move?',min:12,core:1,d:'Fixed and variable costs',take:'A variable cost grows with every unit you sell. A fixed cost stays the same in total.'},
  {n:'When do you start to earn?',min:25,core:1,d:'Contribution margin and breakeven, with an exam question',take:'Breakeven units = fixed costs ÷ contribution margin per unit. Always round up to a whole unit.'},
  {n:'From memory',min:20,core:0,d:'Explain it, put the steps in order, and take a short test',take:'You can now recognise a breakeven question and solve it without help.'}],
 screens: [
 // ---------- stop 1
 {id:'s1-guess',stop:0,k:'choice',guess:1,h:'A quiet day in the park',
  html:`<p>You sell soup from a small truck in a park. You pay for the <b>permit</b> and the <b>rent of the truck</b> every month, and you buy <b>bread and soup</b> for the bowls you sell. On Tuesday it rains, and you sell only half as many bowls as usual.</p><p class="rule">Which cost of the month becomes lower because of the rain?</p>`,
  opts:[{t:'The permit',why:'The permit costs the same, rain or sun. You will see why in the film.'},{t:'The bread and the soup',ok:1,why:'Yes. Fewer bowls means less bread and soup. The permit and the rent do not notice the rain.'},{t:'The rent of the truck',why:'The rent is the same amount every month, whether you sell a lot or nothing.'}]},
 {id:'s1-film',stop:0,k:'film',film:'truck',h:'Two kinds of costs',idea:'Some costs grow with every bowl that you sell. Others do not move at all.',after:`<p class="rule">Ask one question about every cost: if I sell one more, does the total grow? Yes: variable. No: fixed.</p>`},
 {id:'s1-sort',stop:0,k:'widget',w:'sorter',h:'Fixed or variable?',idea:'Ask one question about every cost: if I sell one more, does the total grow?',sort:['Variable','Fixed'],
  html:`<p>You own the soup truck. For each cost, ask yourself: <b>if I sell one more bowl, does the total for the month grow?</b></p>`,
  data:[{t:'Bread for the soup',ok:1,w:'One more bowl needs one more piece of bread, so the total grows.'},{t:'Rent of the truck',ok:0,w:'The rent is the same amount every month, however much you sell.'},{t:'Paper bowls',ok:1,w:'Every bowl of soup needs one paper bowl.'},{t:'Insurance for the truck',ok:0,w:'You pay the insurance once a month, even if you sell nothing.'}],
  end:`<p class="rule">In the exam, the word “per unit” usually points to a variable cost, and “per month” or “per year” to a fixed cost. Always read the sentence to be sure.</p>`},
 // ---------- stop 2
 {id:'s2-chart',stop:1,k:'widget',w:'breakeven',h:'Move the price and watch the line',idea:'Every bowl leaves a small amount. Count how many of these amounts pay the fixed costs.',
  html:`<h3>The situation</h3><p>You want to know how many bowls you must sell each month before the truck earns money. Move the sliders, or type a number.</p>`,
  carry:COSTS,
  form:`<p><b>Contribution margin per bowl</b> = price − variable cost per bowl</p><p><b>Breakeven bowls</b> = ${frac('fixed costs','contribution margin per bowl')}</p><p><small>Tiny example: price 10, variable cost 6, fixed costs 40. One unit leaves 4, and 40 ÷ 4 = 10 units.</small></p>`,
  parts:[{g:'Your soup truck, with a price of kr 60',t:'First find out what one bowl leaves after its own costs. Then see how many of these amounts you need to pay the permit and the rent.'},
   {id:'b1',label:'What is the contribution margin of one bowl?',sub:'the part of the price that is left to pay the fixed costs',u:'kr',ans:25,how:'60 − 35 = 25',hint:'Price of one bowl − variable cost of one bowl.',err:'Contribution margin per unit = price − variable cost per unit.',traps:[[95,'You added the two numbers. Subtract the variable cost from the price.']]},
   {id:'b2',label:'How many bowls must you sell to break even?',u:'bowls',ans:180,how:'4,500 ÷ 25 = 180',hint:'Fixed costs ÷ contribution margin of one bowl.',err:'Breakeven units = fixed costs ÷ contribution margin per unit, not ÷ price.',traps:[[75,'You divided by the price of 60. Only the contribution margin of each bowl is left to pay the fixed costs.']]},
   {g:'You also want to earn something',t:'Now you want kr 2,000 of profit each month. The bowls must pay the fixed costs and this profit together.'},
   {id:'b3',label:'How much must all the bowls bring in together, after their own costs?',sub:'fixed costs + target profit',u:'kr',ans:6500,how:'4,500 + 2,000 = 6,500',hint:'Fixed costs + the profit that you want.',err:'Add the target profit to the fixed costs, not to the contribution margin.'},
   {id:'b4',label:'How many bowls is that?',u:'bowls',ans:260,how:'6,500 ÷ 25 = 260',hint:'The amount that you just found ÷ contribution margin of one bowl.',err:'Units for a target profit = (fixed costs + target profit) ÷ contribution margin per unit.',traps:[[180,'That is breakeven, with a profit of zero.']]}],
  after:`<p class="rule">The first 180 bowls pay the bills. Every bowl after that adds kr 25 of profit.</p><p>The formula stops working when the price or the costs per bowl change with the volume, for example when you need a second truck.</p>`},
 {id:'s2-exam',stop:1,k:'exam',own:1,h:'Kite Works: breakeven after a price cut',idea:'A lower price leaves less per kite, so you need more kites to pay the fixed costs.',src:'Kite Works, question 1',pts:15,min:18,
  paper:KITE+Q(1,'Kite Works Ltd. considers lowering the price to DKK 230. The rent will at the same time increase by DKK 4,000 per month. Calculate the number of units that must be sold to break even before and after the changes. Comment on the result.'),
  words:[['Budgeted','planned before the month starts'],['Break even','reach a profit of exactly zero'],['Variable overhead','small costs that grow with every unit, such as electricity for the machine']],
  given:`<h3>The story</h3><p>You are the assistant of the manager of a kite factory. A competitor has become cheaper, so the manager wants to lower the price from kr 240 to kr 230. In the same month the landlord raises the rent by kr 4,000. The manager asks you: <b>how many kites did we need before, how many do we need now, and is that a problem?</b></p><p>The question does not need the budgeted sales of 600 kites for the calculation, but you can use them in your comment.</p>`+plan(['Find the variable cost of one kite.','Find the breakeven units with the old price.','Do it again with the new price and the new rent.','Compare the two with the 600 kites that the factory expects to sell.']),
  form:`<p><b>1. What does one kite leave?</b><br>Contribution margin per unit = selling price − variable cost per unit</p><p><b>2. How many kites pay the fixed costs?</b><br>Breakeven units = ${frac('fixed costs','contribution margin per unit')}</p>`,
  parts:[{g:'1. Before the changes: solved for you',t:'Three costs grow with every kite. Add them first. You need this sum in both halves.',
    x:tbl(['Before, in kr',''],[['Variable cost of one kite: 90 + 50 + 20','160'],['Contribution margin of one kite: 240 − 160','80'],['Breakeven units: 36,000 ÷ 80','450']],[2])},
   {id:'k3',fastOnly:1,label:'Breakeven units before the changes',u:'units',ans:450,final:1,how:'36,000 ÷ 80 = 450',hint:'Fixed costs ÷ contribution margin at the old price.',err:'Breakeven units = fixed costs ÷ contribution margin per unit.',traps:[[150,'You divided by the selling price. Divide by the contribution margin.']]},
   {g:'2. After the changes: your turn',t:'Two numbers change: the price and the fixed costs. The variable cost of one kite stays the same.'},
   {id:'k4',label:'Contribution margin of one kite at the new price',u:'kr',ans:70,how:'230 − 160 = 70',hint:'New selling price − variable cost of one kite.',err:'A lower price lowers the contribution margin by the same amount.'},
   {id:'k5',label:'Fixed costs after the rent increase',u:'kr',ans:40000,how:'36,000 + 4,000 = 40,000',hint:'Old fixed costs + the rent increase.',err:'A rent increase raises the fixed costs, not the variable cost per unit.'},
   {id:'k6',label:'Breakeven units after the changes',sub:'whole kites',u:'units',ans:572,tol:.4,final:1,how:'40,000 ÷ 70 = 571.4, so the factory needs 572 whole kites',hint:'New fixed costs ÷ new contribution margin. You cannot sell a part of a kite, so round up.',err:'Round breakeven units up: with 571 kites there is still a small loss.',traps:[[571,'With 571 kites there is still a small loss. Round up.'],[500,'You used the old contribution margin of 80 with the new fixed costs.']]},
   {g:'3. Your comment',t:'An exam comment says what you see, why it happened and what it means for the firm.'},
   {id:'k7',pick:1,final:1,label:'Which comment earns the most points?',opts:['Breakeven rises from 450 to 572 units.','Breakeven rises from 450 to 572 units, because each kite leaves less and the rent is higher. With 600 expected units, only 28 are left as a safety margin.','The firm should never lower its price.'],ok:1,how:'It gives the result, the reason and what it means for the firm.',hint:'Look for the answer with a result, a reason and a meaning.',err:'A comment = what you see + why + what it means for the firm.'}],
  write:tbl(['DKK','Before','After'],[['Selling price','240','230'],['Variable cost per unit','160','160'],['Contribution margin per unit','80','70'],['Fixed costs','36,000','40,000'],['Breakeven units','450','572']],[4])+`<p>Breakeven rises by 122 units. Each kite contributes 10 less, and the fixed costs are 4,000 higher. The budget is 600 units, so the margin of safety falls from 150 to 28 units. The firm should only lower the price if it expects to sell clearly more than 600 kites.</p>`,
  why:`<p>${ai()} This question and its answer are invented in the style of an exam. There is no teacher’s answer for it.</p>`},
 // ---------- stop 3
 {id:'s3-write',stop:2,k:'write',h:'Explain it in your own words',idea:'Selling more does not help until the fixed costs are paid.',q:'Your friend sells more bowls than last month but still loses money. Explain in three or four sentences how that is possible, and use the words contribution margin and fixed costs.',minWords:25,
  rubric:'Names fixed costs and that they do not change with volume; explains contribution margin as price minus variable cost; says that a loss remains while total contribution margin is below fixed costs (below breakeven); may add that a contribution margin of zero or less never leads to profit.',
  model:`<p>Each bowl leaves a <b>contribution margin</b>: the price minus the variable cost of the bowl. All these amounts together must first pay the <b>fixed costs</b>, such as rent and the permit. If my friend sells more bowls but is still below breakeven, the total contribution margin is smaller than the fixed costs, so there is a loss. It becomes a profit only after the breakeven point.</p>`},
 {id:'s3-order',stop:2,k:'order',h:'Put the steps in order',idea:'First one unit, then everything that must be paid, then divide.',html:`<h3>The situation</h3><p>A bike shop wants a profit of kr 6,000 a month from bike washes. How many bikes must it wash?</p>`+tbl(['What you know',''],[['Price of one wash','kr 100'],['Variable cost of one wash','kr 40'],['Fixed costs per month','kr 9,000']])+`<p>Tap the steps from first to last. Each step uses the result of the step before it.</p>`,
  asks:['What does one wash leave?','How much must all the washes pay for?','How many washes are that?','Is the answer correct?'],steps:['Contribution margin: 100 − 40 = kr 60','Fixed costs + target profit: 9,000 + 6,000 = kr 15,000','Number of washes: 15,000 ÷ 60 = 250','Check: 250 × 60 − 9,000 = kr 6,000 of profit']},
 {id:'s3-drill',stop:2,k:'drill',h:'What does the question ask for?',html:`<p>In the exam nobody tells you which method to use. Read each case and ask yourself what the firm wants to know.</p>`,types:['Contribution margin','Breakeven','Target profit'],
  items:[['A café sells a sandwich for kr 70, and its ingredients cost kr 30. The owner asks how much each sandwich adds to pay the rent. What do you calculate?',0,'Slim Book, theme 1','“How much each one adds” is the price minus the variable cost.'],
   ['A gym has fixed costs of kr 50,000 a month. The owner asks how many members are needed to avoid a loss. What do you calculate?',1,'Slim Book, theme 1','To avoid a loss means a profit of at least zero.'],
   ['A printer wants to earn kr 10,000 next month and asks how many posters that takes. What do you calculate?',2,'Slim Book, theme 1','The posters must pay the fixed costs and the wanted profit.']]},
 {id:'s3-mock',stop:2,k:'mock',h:'Short test, without help',min:10,html:`<p>This is a small version of the mock exam. All the questions are new, and you may use what the real exam allows.</p>`,
  items:[{t:'Types of cost',pts:2,q:'A bakery pays a yearly fee for its website. What kind of cost is this for the number of cakes sold?',opts:['Fixed','Variable','Neither'],ok:0,why:'The fee is the same however many cakes are sold.'},
   {t:'Contribution margin',pts:3,q:'A lamp sells for kr 300. Its variable cost is kr 180. What is the contribution margin of one lamp?',u:'kr',ans:120,how:'300 − 180 = 120',why:'300 − 180 = 120.'},
   {t:'Breakeven',pts:5,q:'The lamp shop has fixed costs of kr 30,000 a month. How many of these lamps must it sell to break even?',u:'lamps',ans:250,how:'30,000 ÷ 120 = 250',why:'30,000 ÷ 120 = 250.'},
   {t:'Breakeven',pts:3,q:'The rent of the lamp shop rises. What happens to the breakeven point, if nothing else changes?',opts:['It falls','It stays the same','It rises'],ok:2,why:'Higher fixed costs need more lamps to pay for them.'}]},
 {id:'s3-sheet',stop:2,k:'sheet',h:'What to take with you',html:`<p>This list was made from your mistakes in this lesson. Copy it into your chat with the AI, so that it knows what to repeat.</p>`,next:`<p>${ai()} Everything in this example lesson is invented.</p>`}
 ],
 videos: {}                                    // {2: [['Title', 'https://...']]}: links for the break after stop 2. Only pages you opened and checked.
};
