// widgets.js: EXAMPLE of a moving chart. Add one function per widget; slider(), dial(), bar(), fmt() and the ready-made "sorter" come from helpers.js.
WIDGETS.breakeven = el => {
  el.innerHTML = slider('w-p','Price of one bowl',40,100,.1,60,'kr')+slider('w-n','Bowls you sell in a month',0,400,1,120,'bowls')+
  `<svg viewBox="0 0 400 230" role="img" aria-label="Chart: money from sales and total costs for 0 to 400 bowls" style="width:100%"><path class="st" d="M40 8v190h350"/><path id="w-c" class="st"/><path id="w-r" class="sr"/><path id="w-b" class="sd"/><path id="w-x" class="st" style="stroke-width:1"/><circle id="w-o" class="fr" r="6"/><text class="s" x="390" y="218" text-anchor="end">400 bowls</text><text class="s" x="40" y="218">0</text><text id="w-t" class="b" text-anchor="middle" style="paint-order:stroke;stroke:var(--bg);stroke-width:6px"></text></svg>
  <p class="kick">Red line: money from sales. Black line: all costs. They cross at breakeven.</p>
  <div class="stats"><div><b id="w-1"></b>bowls to break even</div><div><b id="w-2"></b><span id="w-3"></span></div></div>`;
  const $ = i => el.querySelector('#'+i), X = n => 40+n*350/400, Y = k => 198-k*190/40000;
  const draw = () => { const p = val('w-p'), n = val('w-n'), be = 4500/(p-35), profit = n*(p-35)-4500;
    $('w-r').setAttribute('d',`M${X(0)} ${Y(0)}L${X(400)} ${Y(400*p)}`); $('w-c').setAttribute('d',`M${X(0)} ${Y(4500)}L${X(400)} ${Y(4500+400*35)}`);
    const on = be<=400; ['w-b','w-o','w-t'].forEach(i=>$(i).style.display=on?'':'none');
    if(on){ $('w-b').setAttribute('d',`M${X(be)} ${Y(0)}V${Y(be*p)}`); $('w-o').setAttribute('cx',X(be)); $('w-o').setAttribute('cy',Y(be*p)); $('w-t').setAttribute('x',Math.min(330,Math.max(110,X(be)))); $('w-t').setAttribute('y',Y(be*p)-14); $('w-t').textContent = 'Breakeven: '+fmt(Math.ceil(be-1e-9)); }
    $('w-x').setAttribute('d',`M${X(n)} 8V198`);
    $('w-1').textContent = fmt(Math.ceil(be-1e-9)); $('w-2').textContent = 'kr '+fmt(Math.abs(profit),0); $('w-3').textContent = `${profit<-.5?'loss':profit>.5?'profit':'profit or loss: exactly breakeven'} with ${fmt(n)} bowls`; }, val = dial(el,()=>draw()); draw();
};
