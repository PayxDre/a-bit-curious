// Down the Rabbit Hole: ties the holes together and checks every link. Loads after all holes-*.js.
// A mistake throws, so a blank page means the console has the reason.
'use strict';
// Every parent exists now, so attach the narrower questions
LATER.forEach(function(pair){
  const child = HOLES[pair[0]], parent = HOLES[pair[1]];
  if(!parent) throw new Error(pair[0] + ' has no parent called ' + pair[1]);
  child.pull = Math.max(14, Math.round(parent.pull * 0.62));
  if(child.next.indexOf(parent.id) < 0) child.next.push(parent.id);
  if(parent.next.indexOf(child.id) < 0) parent.next.push(child.id);
});
// extra.from: holes that should also open onto this one
Object.keys(HOLES).forEach(function(id){
  (HOLES[id].from || '').split(' ').filter(Boolean).forEach(function(p){
    if(!HOLES[p]) throw new Error(id + ' says it hangs under ' + p + ', which does not exist');
    if(HOLES[p].next.indexOf(id) < 0) HOLES[p].next.push(id);
  });
});
Object.keys(HOLES).forEach(function(id){
  const h = HOLES[id];
  h.next.forEach(function(n){
    if(!HOLES[n]) throw new Error('Hole ' + id + ' opens onto ' + n + ', which does not exist');
    if(n === id) throw new Error('Hole ' + id + ' opens onto itself');
  });
  if(new Set(h.next).size !== h.next.length) throw new Error('Hole ' + id + ' lists the same opening twice');
  if(h.text.length < 250) throw new Error('Hole ' + id + ' does not explain anything');
});
