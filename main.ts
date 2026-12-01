import f from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR||'/input',O=P.MAKEFUN_OUTPUT_DIR||'/output';
const E=x=>({e:x}),e=v=>v&&v.e;
const[v0,v1,v2,v3,v4,v5,v6]=['#VALUE!','#NUM!','#N/A','#DIV/0!','#REF!','#CIRC!','#NAME?'].map(E);
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
function parse(s){const t=[...s.matchAll(TOK)];let i=0;const op=v=>t[i]?.[5]===v;const bin=(n,o)=>()=>{let a=n(),x;while((x=t[i])&&o.includes(x[5]))a=['b',t[i++][5],a,n()];return a;};const prim=()=>{const x=t[i++];if(x[1]||x[2])return['l',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const p=x[3].replaceAll('$','').split(':'),u=at(p[0]),w=at(p[1]||p[0]);return['r',Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1]),p.length<2];}if(x[4]){const w=x[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a];}return w==='TRUE'?['l',!0]:w==='FALSE'?['l',!1]:['l',v6];}const z=cmp();i++;return z;};const un=()=>{let a=op('-')||op('+')?['n',t[i++][5],un()]:prim();for(;op('%');i++)a=['p',0,a];return a;};let cmp=un;for(const o of['^','*/','+-','&'])cmp=bin(cmp,o);cmp=bin(cmp,['=','<>','<','>','<=','>=']);return cmp();}
function wb(text){
const M=[],L=[];
for(const ln of text.split('\n')){if(!ln)continue;const[ref,s]=ln.split('\t'),[c,r]=at(ref),x={c,r,f:ref};if(s[0]==='='){x.a=parse(s.slice(1));L.push(x);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M[x.r*32+x.c]=x;}
const Q=M.filter(x=>x.a);
for(const f of Q){const S=new Set();const wk=n=>{if(n[0]==='r'){for(const w of Q)if(w.c>=n[1]&&w.c<=n[3]&&w.r>=n[2]&&w.r<=n[4])S.add(w);}else for(const c of n.slice(2)){if(c)c[0]&&c[0].map?c.forEach(wk):wk(c);}};wk(f.a);f.e=S;}
const Z=new Set();
for(const f of Q){const s=[f],t=[...f.e];while(t.length){const w=t.pop();if(w===f){Z.add(f);break;}if(s.includes(w))continue;s.push(w);t.push(...w.e);}}
const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(Z.has(x))return v5;if(x.v!==undefined)return x.v;return x.v=ev(x.a)??0;};
let m,u;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>v===+v||v!==v?v:v===null?0:e(v)?v:typeof v==='boolean'?+v:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:v0;
const T=v=>v===null?'':v.slice?v:e(v)?v:v!==+v&&v===v?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>v===!0||v===!1?v:e(v)?v:v===null?!1:v===+v||v!==v?v!==0:(u=v.toUpperCase())==='TRUE'?!0:u==='FALSE'?!1:v0;
const F=x=>isFinite(x)?x:v1;
const rk=v=>v===+v||v!==v?0:v.slice?1:2;
const od=(a,b)=>{if(a===null)a=b===+b||b!==b?0:b===b+''?'':!1;if(b===null)b=a===+a||a!==a?0:a===a+''?'':!1;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const rc=n=>n[0]==='r'?n:null;
const nn=v=>v===+v||v!==v;
const cs=(q,y=q[3])=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=y;c++)o.push(g(c,r));return o;};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cs(q)){if(e(v))return v;if(nn(v))o.push(v);}}else{const v=N(ev(n));if(e(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const wn=(a,i)=>{const v=N(ev(a[i]));return e(v)?v:Math.trunc(v);};
const sd=(a,l)=>{const t=T(ev(a[0]));if(e(t))return t;const n=a[1]?wn(a,1):1;if(e(n))return n;if(n<0)return v0;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{let n=wn(a,0);if(e(n))return n;if(n<61||n>2958465)return v1;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const ag=(a,f)=>{const x=nm(a);return e(x)?x:f(x);};
const Fn={
SUM:a=>ag(a,x=>F(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>ag(a,x=>x.length?F(x.reduce((s,y)=>s+y,0)/x.length):v3),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(nn(v))n++;}else{const v=ev(x);if(nn(v)||v===!0||v===!1)n++;else if(v&&v.slice&&!e(N(v)))n++;}}return n;},
IF:a=>{const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):!1;},
VLOOKUP:a=>{const v=ev(a[0]);if(e(v))return v;if(v===null)return v2;const q=rc(a[1]);if(!q)return v0;const c=wn(a,2);if(e(c))return c;const p=a[3]?B(ev(a[3])):!0;if(e(p))return p;if(c<1)return v0;if(c>q[3]-q[1]+1)return v4;const k=lk(v,cs(q,q[1]),p?1:0);return k<0?v2:g(q[1]+c-1,q[2]+k);},
INDEX:a=>{const q=rc(a[0]);if(!q)return v0;let r=wn(a,1);if(e(r))return r;let c=1;if(a[2]){c=wn(a,2);if(e(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return v0;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return v4;return g(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{const v=ev(a[0]);if(e(v))return v;if(v===null)return v2;const q=rc(a[1]);if(!q)return v0;let t=1;if(a[2]){t=wn(a,2);if(e(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return v2;const k=lk(v,cs(q),t);return k<0?v2:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=T(v);if(e(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{const t=T(ev(a[0]));return e(t)?t:t.length;},
DATE:a=>{const p=[];for(let i=0;i<3;i++){const v=wn(a,i);if(e(v))return v;p[i]=v;}if(p[0]<1900||p[0]>9999)return v1;const mo=p[0]*12+p[1]-1,s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s!==s?isFinite(mo)?v1:s:s<61||s>2958465?v1:s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
const C={IF:13,VLOOKUP:19,INDEX:13,MATCH:13,LEFT:7,RIGHT:7,LEN:6,DATE:18,YEAR:6,MONTH:6,DAY:6};
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='r')return n[5]?g(n[1],n[2]):v0;if(k==='n'||k==='p'){const v=ev(n[2]);if(k==='n'&&n[1]==='+')return v;const x=N(v);return e(x)?x:k==='n'?-x||0:x/100;}if(k==='f'){const f=Fn[n[1]];if(typeof f!=='function')return v6;const c=C[n[1]];if(c&&(n[2].length<(c/5|0)||n[2].length>c%5))return v0;return f(n[2]);}const a=ev(n[2]),b=ev(n[3]);if(n[1]==='&'){const s=T(a);if(e(s))return s;const t=T(b);return e(t)?t:s+t;}if(e(a))return a;if(e(b))return b;const o=n[1];if('<=>'.includes(o[0])){const c=od(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}const x=N(a),y=N(b);if(e(x))return x;if(e(y))return y;if(o==='/')return y===0?v3:F(x/y);if(o==='^'){if(!x&&!y)return v1;if(!x&&y<0)return v3;const p=x**y;return p!==p?v1:F(p);}return F(o==='+'?x+y:o==='-'?x-y:x*y);}
const fm=v=>e(v)?v.e:v!==v?'NaN':v.slice?JSON.stringify(v):v!==+v&&v===v?(v?'TRUE':'FALSE'):''+v;
return L.map(x=>x.f+'\t'+fm(g(x.c,x.r))+'\n').join('');
}
for(const id of f.readdirSync(I)){f.mkdirSync(O+'/'+id,{recursive:!0});f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
