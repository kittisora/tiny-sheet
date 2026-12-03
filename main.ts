f=require('fs')
X=e=>{throw[e]}
Q=['#CIRC!']
K=x=>(y=+(x.replace?.('%','e-2')??x))==y
N=x=>K(x)?y:X('#VALUE!')
T=x=>x==null?'':x.pop?X(x):x.big?x:x.toFixed?+x.toPrecision(15)+'':x?'TRUE':'FALSE'
O=(a,b)=>(a=a?.toLowerCase?.()??a??0,b=b.toLowerCase?.()??b,!b.big-!a.big||(a>b)-(a<b))
D=(x,y)=>y?x/y:X('#DIV/0!')
H=(x,o,y)=>o=='&'?T(x)+T(y):o>';'&o<'?'?o.includes('<=>'[O(x,y)+1]):(x=N(x),y=N(y),o=='^'?(x||y)&&isFinite(z=x**y)?z:X('#NUM!'):o<'*'|o>'.'?D(x,y):eval(x+o+' '+y))
W=a=>a.map(x=>x.map?x:N(x)).flat(2).filter(y=>y?.pop?X(y):y?.toFixed)
SUM=a=>eval(W(a).join('+'))
AVERAGE=a=>D(SUM(a),W(a).length)
MIN=a=>Math.min(...W(a))
MAX=a=>Math.max(...W(a))
COUNT=a=>a.flatMap(x=>x.map?x.flat().filter(y=>y?.toFixed):K(x)||[]).length
CONCAT=a=>a.flat(2).map(T).join('')
LEN=([x])=>T(x).length
LEFT=([x,n=1])=>T(x).slice(0,n)
RIGHT=([x,n=1])=>T(x).slice(-n)
DATE=([y,m,d])=>y<1900?X('#NUM!'):Date.UTC(y,m-1,d)/864e5+25569
;[YEAR,MONTH,DAY]=[0,1,2].map(k=>s=>+new Date((s-25569)*864e5).toJSON().split(/\D/)[k])
Y=(v,l,m)=>(k=m?l.findLastIndex(x=>O(x,v)<1):l.findIndex(x=>!O(x,v)))<0?X('#N/A'):k
VLOOKUP=([v,t,c,a=1])=>t[Y(v,t.map(r=>r[0]),a)][c-1]??X('#REF!')
INDEX=([t,r,c=1])=>r<1?X('#VALUE!'):(t[r-1]||X('#REF!'))[c-1]
MATCH=([v,t,m=1])=>Y(v,t.flat(),m)+1
G=r=>r in M?M[r]==Q?F[r]=Q:M[r]:F[r]&&E(r)
R=r=>(x=G(r))?.pop?X(x):x
E=r=>{M[r]=Q;t=F[r].match(/"[^"]*"|[\w.:]+|[<>=]+|./g);i=0
try{v=eval(P(0))}catch(e){v=e.pop?e:['#NAME?']}return M[r]=F[r]==Q?Q:v??0}
P=(l,a=l>4?U():P(l+1))=>['<=>=<>','&','+-','*/','^','%'][l].includes(o=t[i])?P(l,`H(${a},"${o}",${i++,l>4?100:P(l+1)})`):a
U=(c=t[i++],A=[])=>{if(c=='-')return`H(0,"-",${U()})`
if(c=='(')return c=P(0),i++,c
if(c<':')return c
if(t[i]=='('){for(;t[i++]!=')';)A.push(P(0));return c=='IF'?`((x=${A[0]})!='FALSE'&&x?${A[1]}:${A[2]})`:c+`([${A}])`}
if(c[1]>'9')return c>'G';[a,j,,b,e]=c.match(/\d+|\D/g)
if(!b)return`R("${c}")`
for(B='[';+j<=e;j++)B+=`[${[...'ABCDEFGHIJKLMNOP'].filter(k=>k>=a&k<=b).map(k=>`G("${k+j}")`)}],`;return B+']'}
for(d of f.readdirSync('/input')){M={};F={};g='';(f.readFileSync(`/input/${d}/workbook.txt`)+'').replace(/(.+)\t(.+)/g,(_,r,s)=>s[0]=='='?F[r]=s.replace(/^=|\$/g,''):M[r]=s[0]=="'"?s.slice(1):s=='TRUE'||s!='FALSE'&&(+s||s))
for(r in F)g+=`${r}\t${(v=G(r)).big?`"${v}"`:(v+'').toUpperCase()}\n`
f.mkdirSync(p='/output/'+d);f.writeFileSync(p+'/values.txt',g)}
