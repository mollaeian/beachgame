const assert=require('node:assert/strict')
const [one,two]=new Function(require('fs').readFileSync('schedule.js','utf8')+';return [singles,schedule]')()
for(let n=2;n<=65;n++)for(let courts=1;courts<=16;courts++)for(const schedule of [one,two]){
 if(schedule===two&&n%4>1)continue
 const seen=new Set()
 for(const round of schedule(n,courts)){
  assert(round.length<=courts)
  assert.equal(new Set(round.flat(2)).size,round.flat(2).length)
  for(const game of round)for(const pair of schedule===one?[game.flat()]:game){
   const key=pair.slice().sort().join(',')
   assert(!seen.has(key))
   seen.add(key)
  }
 }
 assert.equal(seen.size,n*(n-1)/2)
}
