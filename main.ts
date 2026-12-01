import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e=v=>v&&v.e,B=v=>v===!0||v===!1,U=v=>v===+v;
const[N,L,J,D,H,W,X]=['#VALUE!','#NUM!','#N/A','#DIV/0!','#REF!','#NAME?','#CIRC!'].map(s=>({e:s}));
const R=(c,r)=>String.fromCharCode(65+c)+(r+1);
const P=s=>{const m=s.match(/^\$?([A-Z])\$?([1-9]\d?\d?)$/);return m?[m[1].charCodeAt(0)-65,+m[2]-1]:null};
const G=(a,b,c,d)=>{let o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(R(x,r));return o};
function K(s){return[...s.match(/(\d*\.?\d+)|"((?:""|[^"])*)"|[\w$]+|<=|>=|<>|[<>=+*/^%(),:&-]/g).map(t=>t[0]=='"'?[1,t.slice(1,-1).replace(/""/g,'"')]:t==+t?[0,+t]:/[\w$]/.test(t[0])?[2,t.toUpperCase()]:[3,t]),[4]]}
const BP=o=>o=='^'?5:'*/'.includes(o)?4:'+-'.includes(o)?3:o=='&'?2:'=<><=>='.includes(o)?1:0;
function Y(s){const T=K(s);let p=0;const k=()=>T[p],n=()=>T[p++];
function pr(){const t=n();
if(t[0]<2)return t;
if(t[0]==3&&t[1]=='('){const a=ex(1);n();return a}
if(t[0]==2){const w=t[1];
if(w=='TRUE'||w=='FALSE')return[2,w[0]=='T'];
if(k()[1]=='('){n();const a=[];while(k()[1]!=')'){a.push(ex(1));if(k()[1]==',')n()}n();return[6,w,a]}
const r=P(w);if(r){if(k()[1]==':'){n();const q=P(n()[1]),[a,b]=r,[c,d]=q;return[5,a<c?a:c,b<d?b:d,a>c?a:c,b>d?b:d]}return[4,r[0],r[1]]}
return[3,w]}}
function sg(){const t=k();if(t[0]==3&&'+-'.includes(t[1])){n();return[8,t[1],sg()]}
let a=pr();for(;k()[1]=='%';n())a=[9,a];return a}
function ex(m){let a=m>5?sg():ex(m+1);for(;;){const t=k();if(t[0]!=3)break;const b=BP(t[1]);if(b<m)break;n();a=[7,t[1],a,ex(b+1)]}return a}
return ex(1)}
function TN(v){if(e(v))throw v;if(v==null)return 0;if(U(v))return v;if(B(v))return v?1:0;
const m=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/.exec(v.trim());
if(!m)throw N;return+m[1]*(m[2]?.01:1)}
function TT(v){if(e(v))throw v;if(v==null)return '';if(v===v+'')return v;if(B(v))return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)}
function TB(v){if(e(v))throw v;if(v==null)return !1;if(B(v))return v;if(U(v))return!!v;const s=v.toUpperCase();if(s=='TRUE')return !0;if(s=='FALSE')return !1;throw N}
const BL=(x,y)=>x==null?(U(y)?0:y===y+''?'':!1):x;
function CV(a,b){if(e(a)||e(b))throw e(a)?a:b;a=BL(a,b);b=BL(b,a);
const x=typeof a,y=typeof b,q=t=>t[0]<'n'?2:t[0]=='n'?0:1;if(x!=y)return q(x)-q(y);
if(x=='string'){const p=a.toLowerCase(),s=b.toLowerCase();return(p>s)-(p<s)}return a-b}
function EV(n,V){const k=n[0];
if(k==3||k==5)throw k==3?W:N;if(k<5)return k==4?V(R(n[1],n[2])):n[1];
if(k==9)return TN(EV(n[1],V))/100;
if(k==8){const v=EV(n[2],V);return n[1]=='+'?v:-TN(v)||0}
return k==7?EB(n,V):EC(n,V)}
function EB(n,V){const l=EV(n[2],V),r=EV(n[3],V),o=n[1];
if(o=='&')return TT(l)+TT(r);
if('=<><=>='.includes(o)){const c=CV(l,r);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const a=TN(l),b=TN(r);let v;
if(o=='+')v=a+b;else if(o=='-')v=a-b;else if(o=='*')v=a*b;else if(o=='/'){if(!b)throw D;v=a/b}
else{if(!a&!b)throw L;if(!a&b<0)throw D;v=a**b}
if(v*0!=0)throw L;return v}
function LK(v,L,t){let l=-1;for(let i=0;i<L.length;i++){const x=L[i];if(x==null||e(x)||typeof x!=typeof v)continue;const d=CV(x,v);if(!t){if(!d)return i}else if(d*t>0)break;else l=i}return t?l:-1}
const CL=(n,V)=>n[0]==4?[V(R(n[1],n[2]))]:n[0]==5?G(...n.slice(1)).map(V):null;
function EC(n,V){const m=n[1],A=n[2],Z=A.length;
const ev=a=>EV(a,V),IA=a=>~~TN(ev(a)),LN=(a,b)=>{if(Z<a|Z>b)throw N};
const BD=a=>a[0]==4?[a[1],a[2],a[1],a[2]]:a.slice(1);
const VT=()=>{const v=ev(A[0]);if(e(v))throw v;if(v==null)throw J;const a=A[1];if(a[0]<4|a[0]>5)throw N;return[v,a]};
if(m=='IF'){LN(2,3);return TB(ev(A[0]))?ev(A[1]):Z==3?ev(A[2]):!1}
if(/^(SUM|AVERAGE|MIN|MAX|COUNT)$/.test(m)){LN(1,999);const ns=[];
for(const a of A){const c=CL(a,V);
if(c)for(const v of c){if(e(v)){if(m=='COUNT')continue;throw v}if(U(v))ns.push(m=='COUNT'?1:v)}
else{let v;try{v=ev(a)}catch(x){if(m!='COUNT')throw x}
if(m=='COUNT')try{TN(v);if(v!=null)ns.push(1)}catch{}
else ns.push(TN(v))}}
if(m=='COUNT')return ns.length;let s=0;for(const q of ns)s+=q;
if(m=='SUM'){if(s*0!=0)throw L;return s}
if(m=='AVERAGE'){if(!ns.length)throw D;return s/ns.length}
return ns.length?Math[m=='MIN'?'min':'max'](...ns):0}
if(m=='CONCAT'){LN(1,999);let s='';for(const a of A){const c=CL(a,V);if(c)for(const v of c)s+=TT(v);else s+=TT(ev(a))}return s}
if(/^(LEFT|RIGHT|LEN)$/.test(m)){LN(1,2);const t=TT(ev(A[0]));if(m=='LEN'){LN(1,1);return t.length}let k=1;if(Z==2)k=IA(A[1]);if(k<0)throw N;return m[0]=='L'?t.slice(0,k):t.slice(-k||9e9)}
if(m=='DATE'){LN(3,3);const y=IA(A[0]),q=IA(A[1]),d=IA(A[2]);if(y<1900|y>9999)throw L;let s=Date.UTC(y,q-1,d)/864e5+25568;s+=s>=60;if(s<61|s>2958465)throw L;return s}
if(/^(YEAR|MONTH|DAY)$/.test(m)){LN(1,1);const s=~~TN(ev(A[0]));if(s<61|s>2958465)throw L;const p=new Date((s-25569)*864e5);return m[0]=='Y'?p.getUTCFullYear():m[0]=='M'?p.getUTCMonth()+1:p.getUTCDate()}
if(m=='VLOOKUP'){LN(3,4);const[v,a]=VT(),c=IA(A[2]),ap=Z<4||TB(ev(A[3]));const[c0,r0,c1,r1]=BD(a);
if(c<1||c>c1-c0+1)throw c<1?N:H;const i=LK(v,G(c0,r0,c0,r1).map(V),ap?1:0);if(i<0)throw J;return V(R(c0+c-1,r0+i))}
if(m=='INDEX'){LN(2,3);const a=A[0];if(a[0]<4|a[0]>5)throw N;const[c0,r0,c1,r1]=BD(a),h=r1-r0+1,w=c1-c0+1;const k=IA(A[1]),s=h==1&&w>1;let row=Z==2&&s?1:k,col=Z==2?(s?k:1):IA(A[2]);
if(row<1|col<1)throw N;if(row>h|col>w)throw H;return V(R(c0+col-1,r0+row-1))}
if(m=='MATCH'){LN(2,3);const[v,a]=VT(),t=Z<3?1:Math.sign(IA(A[2]));
const[c0,r0,c1,r1]=BD(a);if(r1>r0&c1>c0)throw J;const i=LK(v,G(c0,r0,c1,r1).map(V),t);return i<0?J:i+1}
throw W}
function RI(n,o){if(!n||!n.forEach)return;if(n[0]==4)o.push(R(n[1],n[2]));else if(n[0]==5)o.push(...G(...n.slice(1)));else n.forEach(x=>RI(x,o))}
for(const id of f.readdirSync(I)){
const ls=(''+f.readFileSync(I+'/'+id+'/workbook.txt')).split('\n').slice(0,-1);
const C={},F=new Map();
for(const l of ls){const[ref,ct]=l.split('\t');
if(ct[0]=='='){C[ref]=Y(ct.slice(1));F.set(ref,C[ref])}
else C[ref]=ct[0]=="'"?ct.slice(1):{'TRUE':!0,'FALSE':!1}[ct]??(/^-?\d+\.?\d*$/.test(ct)?+ct:ct)}
const G2={};
for(const[ref,a]of F){G2[ref]=[];RI(a,G2[ref])}
const CC={};
for(const st of F.keys()){const s=[st],q=[...G2[st]];let h=0;
while(q.length){const y=q.pop();if(y==st){h=1;break}if(!s.includes(y)){s.push(y);q.push(...(G2[y]||[]))}}
if(h)CC[st]=1}
const M={};
const V=r=>{if(r in M)return M[r];let v;const c=C[r];if(c==null)return null;if(!F.has(r))v=c;else if(CC[r])v=X;else try{v=EV(c,V)}catch(x){v=x}return M[r]=v};
const out=[...F].map(([r])=>{const v=V(r);return r+'\t'+(e(v)?v.e:v==null?'0':U(v)?v:B(v)?v?'TRUE':'FALSE':JSON.stringify(v))});
f.mkdirSync(O+'/'+id,{recursive:!0});
f.writeFileSync(O+'/'+id+'/values.txt',out.map(x=>x+'\n').join(''))}
