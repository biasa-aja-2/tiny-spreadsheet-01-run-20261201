import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const EC=['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#NAME?','#CIRC!'];
const E=i=>({e:EC[i]});
const e=v=>v&&v.e;
const g=v=>typeof v=='number',h=v=>typeof v=='string',j=v=>typeof v=='boolean';
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){let m,t=[],i=0;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);
const op=v=>t[i]&&t[i][5]==v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[a,b]=x[3].replaceAll('$','').match(/[A-Z]\d+/g).map(p=>[p.charCodeAt(0)-64,+p.slice(1)]);if(!b)return['r',a[0],a[1]];return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n',w];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const y=cmp();i++;return y};
const pc=()=>{let a=op('-')||op('+')?['u',t[i++][5],pc()]:prim();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
return cmp()}
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(g(v))return v;if(v===null)return 0;if(e(v))return v;if(j(v))return+v;const m=NT.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:E(0)};
const S=v=>h(v)?v:v===null?'':e(v)?v:j(v)?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15);
const B=v=>{if(j(v))return v;if(e(v))return v;if(v===null)return false;if(g(v))return v!==0;v=v.toUpperCase();return v=='TRUE'?true:v=='FALSE'?false:E(0)};
const f=x=>isFinite(x)?x:E(4);
const W=v=>e(v)?v:Math.trunc(v);
const rk=v=>g(v)?0:h(v)?1:2;
const K=(a,b)=>{if(a===null)a=g(b)?0:h(b)?'':false;if(b===null)b=g(a)?0:h(a)?'':false;const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const L=(v,l,t)=>{let q=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||rk(x)!=rk(v))continue;const o=K(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)q=k;else break}return q};
const c2=(a,l,h)=>a.length<l||a.length>h;
let C,ci;
const V=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return E(6);if(x.v===undefined&&(x.v=X(x.a))===null)x.v=0;return x.v};
const Q=n=>n[0]=='g'?[n[1],n[2],n[3],n[4]]:n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const R=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
const U=a=>{const o=[];for(const n of a){const q=Q(n);if(q){for(const v of R(q)){if(e(v))return v;if(g(v))o.push(v)}}else{const v=N(X(n));if(e(v))return v;o.push(v)}}return o};
const G2=(a,k)=>{const x=U(a);return e(x)?x:k(x)};
const lk=a=>{const v=X(a[0]);if(e(v))return v;if(v===null)return E(3);const q=Q(a[1]);if(!q)return E(0);return[v,q]};
const T=(a,l)=>{if(c2(a,1,2))return E(0);const t=S(X(a[0]));if(e(t))return t;const n=a.length==2?W(N(X(a[1]))):1;if(e(n))return n;if(n<0)return E(0);return l?t.slice(0,n):n==0?'':t.slice(-n)};
const Z=(a,k)=>{if(c2(a,1,1))return E(0);let n=N(X(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(4);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={
SUM:a=>G2(a,x=>f(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>G2(a,x=>x.length?f(x.reduce((s,y)=>s+y,0)/x.length):E(1)),
MIN:a=>G2(a,x=>x.length?x.reduce((m,y)=>y<m?y:m):0),
MAX:a=>G2(a,x=>x.length?x.reduce((m,y)=>y>m?y:m):0),
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of R(q))if(g(v))n++}else{const v=X(x);if(g(v))n++;else if(j(v)||h(v)&&!e(N(v)))n++}}return n},
IF:a=>{if(c2(a,2,3))return E(0);const c=B(X(a[0]));if(e(c))return c;return c?X(a[1]):a.length==3?X(a[2]):false},
VLOOKUP:a=>{if(c2(a,3,4))return E(0);const z=lk(a);if(z.e)return z;const[v,q]=z;const c=W(N(X(a[2])));if(e(c))return c;const x=a.length==4?B(X(a[3])):true;if(e(x))return x;if(c<1)return E(0);if(c>q[2]-q[0]+1)return E(2);const k=L(v,R([q[0],q[1],q[0],q[3]]),x?1:0);return k<0?E(3):V(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(c2(a,2,3))return E(0);const q=Q(a[0]);if(!q)return E(0);let r=W(N(X(a[1])));if(e(r))return r;let c=1;if(a.length==3){c=W(N(X(a[2])));if(e(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E(0);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(2);return V(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(c2(a,2,3))return E(0);const z=lk(a);if(z.e)return z;const[v,q]=z;let t=1;if(a.length==3){t=W(N(X(a[2])));if(e(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E(3);const k=L(v,R(q),t);return k<0?E(3):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=Q(n);for(const v of q?R(q):[X(n)]){const t=S(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>T(a,1),
RIGHT:a=>T(a,0),
LEN:a=>{if(c2(a,1,1))return E(0);const t=S(X(a[0]));return e(t)?t:t.length},
DATE:a=>{if(c2(a,3,3))return E(0);const p=a.map(n=>W(N(X(n))));const w=p.find(e);if(w)return w;if(p[0]<1900||p[0]>9999)return E(4);const mo=p[0]*12+p[1]-1,yy=Math.floor(mo/12),s=(Date.UTC(yy,mo-yy*12,1)+2209161600000)/864e5+p[2]-1;return!isFinite(s)||s<61||s>2958465?E(4):s},
YEAR:a=>Z(a,0),
MONTH:a=>Z(a,1),
DAY:a=>Z(a,2)};
const H=(o,a,b)=>{
if(o=='&'){const s=S(a);if(e(s))return s;const t=S(b);return e(t)?t:s+t}
if('<=>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const r=K(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
if(o=='+')return f(x+y);if(o=='-')return f(x-y);if(o=='*')return f(x*y);
if(o=='/')return y==0?E(1):f(x/y);
if(x==0&&y==0)return E(4);if(x==0&&y<0)return E(1);
const p=Math.pow(x,y);return p!=p?E(4):f(p)};
const X=n=>{const k=n[0];
if(k=='l')return n[1];
if(k=='r')return V(n[1],n[2]);
if(k=='g')return E(0);
if(k=='n')return E(5);
if(k=='u'){const v=X(n[2]);if(n[1]=='+')return v;const x=N(v);return e(x)?x:x==0?0:-x}
if(k=='p'){const x=N(X(n[1]));return e(x)?x:x/100}
if(k=='f')return F[n[1]]?F[n[1]](n[2]):E(5);
return H(n[1],X(n[2]),X(n[3]))};
const D=(n,s)=>{const k=n[0];
if(k=='r'){const x=C.get(n[2]*32+n[1]);if(x&&x.a)s.add(x)}
else if(k=='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const x=C.get(r*32+c);if(x&&x.a)s.add(x)}}
else if(k=='b'){D(n[2],s);D(n[3],s)}
else if(k=='u')D(n[2],s);
else if(k=='p')D(n[1],s);
else if(k=='f')for(const a of n[2])D(a,s)};
const Y=v=>e(v)?v.e:j(v)?v?'TRUE':'FALSE':h(v)?JSON.stringify(v):v===null?'0':String(v||0);
function wb(t){
C=new Map();ci=new Set();
const O2=[];
for(const l of t.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),c=r.charCodeAt(0)-64,n=+r.slice(1),x={};
if(s[0]=='='){x.a=P(s.slice(1));O2.push([r,c,n])}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(n*32+c,x)}
const Fs=[...C.values()].filter(x=>x.a);
const dp=new Map();
for(const q of Fs){const s=new Set();D(q.a,s);dp.set(q,s)}
const cyc=(q,r=q,v=new Set())=>{for(const d of dp.get(q)){if(d===r)return 1;if(!v.has(d)){v.add(d);if(cyc(d,r,v))return 1}}return 0};
for(const q of Fs)if(cyc(q))ci.add(q);
return O2.map(([r,c,n])=>r+'\t'+Y(V(c,n))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){
let t='';try{t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')}catch(z){}
let s;try{s=wb(t)}catch(z){s=[...t.matchAll(/^([A-Z]\d+)\t=/gm)].map(m=>m[1]+'\t0\n').join('')}
const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',s)}
