function schedule(n,c){
 if(!Number.isInteger(n)||n<4||n%4>1||!Number.isInteger(c)||c<1)throw Error('Invalid settings')
 const m=n%2?n:n-1, rounds=[], opp=Array.from({length:n},()=>Array(n).fill(0))
 for(let i=0;i<m;i++){
  const teams=n%2?[]:[[i,m]]
  for(let j=1;j<=m>>1;j++)teams.push([(i+j)%m,(i-j+m)%m])
  let best,cost=Infinity
  for(let k=0;k<80;k++){
   const pool=teams.slice(), matches=[]
   let score=0
   while(pool.length){
    const a=pool.splice(Math.floor(Math.random()*pool.length),1)[0], b=pool.splice(Math.floor(Math.random()*pool.length),1)[0]
    for(const x of a)for(const y of b)score+=opp[x][y]**2
    matches.push([a,b])
   }
   if(score<cost){best=matches;cost=score}
   if(!cost)break
  }
  for(const [a,b] of best)for(const x of a)for(const y of b){opp[x][y]++;opp[y][x]++}
  while(best.length) rounds.push(best.splice(0,c))
 }
 const pairs=new Set()
 for(const round of rounds){
  const players=round.flat(2)
  if(new Set(players).size!==players.length||round.length>c)throw Error('Conflict')
  for(const [a,b] of round.flat())pairs.add(Math.min(a,b)*n+Math.max(a,b))
 }
 if(pairs.size!==n*(n-1)/2||rounds.flat().length*2!==pairs.size)throw Error('Coverage')
 return rounds
}
function singles(n,c){
 const m=n%2?n:n-1, rounds=[]
 for(let i=0;i<m;i++){
  const matches=n%2?[]:[[[i],[m]]]
  for(let j=1;j<=Math.floor(m/2);j++)matches.push([[(i+j)%m],[(i-j+m)%m]])
  while(matches.length)rounds.push(matches.splice(0,c))
 }
 return rounds
}
