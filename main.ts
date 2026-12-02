import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',G=Math.floor;
const E=c=>({e:c}),X=v=>v?.e!==undefined;
const $=E('#VALUE!'),_=E('#DIV/0!'),H=E('#REF!'),Q=E('#NAME?'),A=E('#N/A'),U=E('#NUM!'),K=E('#CIRC!');
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(X(v))return v;if(typeof v=='boolean')return v?1:0;const m=R.exec(v);return m?m[2]?+m[1]/100:+m[1]:$;};
const T=v=>{if(typeof v=='string')return v;if(v===null)return'';if(X(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+ +v.toPrecision(15);};
const B=v=>{if(typeof v=='boolean')return v;if(X(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??$;};
const Y=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const C=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=Y(a),y=Y(b);if(x!=y)return x<y?-1:1;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0;};
const J=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(s){const z=[];let m;J.lastIndex=0;while(J.lastIndex<s.length&&(m=J.exec(s)))z.push(m);let i=0;const W=[];const o=v=>z[i]&&z[i][5]==v;const b=(a,o)=>()=>{let d=a();while(z[i]&&o.includes(z[i][5]))d=['b',z[i++][5],d,a()];return d;};const q=()=>{const m=z[i++];if(m[1])return['l',+m[1]];if(m[2])return['l',m[2].slice(1,-1).replaceAll('""','"')];if(m[3]){const x=m[3].replaceAll('$','').split(':').map(w=>[w.charCodeAt(0)-64,+w.slice(1)]),a=x[0],r=x[1]||a,g={c1:Math.min(a[0],r[0]),r1:Math.min(a[1],r[1]),c2:Math.max(a[0],r[0]),r2:Math.max(a[1],r[1])};W.push(g);return['g',g,!x[1]];}if(m[4]){const w=m[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')')){a.push(t());while(o(',')){i++;a.push(t());}}i++;return['f',w,a];}return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['n',w];}const x=t();i++;return x;};const u=()=>(o('-')||o('+')?['u',z[i++][5],u()]:q());const p=()=>{let a=u();while(o('%')){i++;a=['p',a];}return a;};let t=p;for(const ops of['^','*/','+-','&','<><=>='])t=b(t,ops);return[t(),W];}
let M,S;
const g=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(S.has(x))return K;if(x.v===undefined)x.v=ev(x.a[0])??0;return x.v;};
const fn=x=>isFinite(x)?x:U;
function bn(op,a,b){
 if(op=='&'){const s=T(a);if(X(s))return s;const t=T(b);return X(t)?t:s+t;}
 if('=<>'.includes(op[0])){if(X(a))return a;if(X(b))return b;const o=C(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
 const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
 if(op=='+')return fn(x+y);if(op=='-')return fn(x-y);if(op=='*')return fn(x*y);
 if(op=='/')return y==0?_:fn(x/y);
 if(x==0&&y==0)return U;if(x==0&&y<0)return _;const p=Math.pow(x,y);return p!=p?U:fn(p);
}
const ar=(a,x,y)=>a.length>=x&&a.length<=y;
const ro=n=>n[0]=='g'?n[1]:null;
const co=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(g(c,r));return o;};
const ns=a=>{const o=[];for(const n of a){const q=ro(n);if(q){for(const v of co(q)){if(X(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(ev(n));if(X(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||Y(x)!=Y(v))continue;const o=C(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const wn=v=>X(v)?v:Math.trunc(v);
function sd(a,l){if(!ar(a,1,2))return $;const t=T(ev(a[0]));if(X(t))return t;const n=wn(N(ev(a[1]||['l',1])));if(X(n))return n;if(n<0)return $;return l?t.slice(0,n):n==0?'':t.slice(-n);}
function pt(a,k){if(!ar(a,1,1))return $;let n=N(ev(a[0]));if(X(n))return n;n=G(n);if(n<61||n>2958465)return U;const w=new Date((n-25569)*864e5);return[w.getUTCFullYear(),w.getUTCMonth()+1,w.getUTCDate()][k];}
const ex=(a,k)=>{const x=ns(a);if(X(x))return x;let m=x.length?x[0]:0;for(const v of x)if(k?v>m:v<m)m=v;return m;};
const F={
 SUM:a=>{const x=ns(a);return X(x)?x:fn(x.reduce((s,v)=>s+v,0));},
 AVERAGE:a=>{const x=ns(a);if(X(x))return x;if(!x.length)return _;return fn(x.reduce((s,v)=>s+v,0)/x.length);},
 MIN:a=>ex(a,0),
 MAX:a=>ex(a,1),
 COUNT:a=>{let n=0;for(const x of a){const q=ro(x);if(q){for(const v of co(q))if(typeof v=='number')n++;}else{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!X(N(v))))n++;}}return n;},
 IF:a=>{if(!ar(a,2,3))return $;const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
 VLOOKUP:a=>{if(!ar(a,3,4))return $;const v=ev(a[0]);if(X(v))return v;if(v===null)return A;const q=ro(a[1]);if(!q)return $;const c=wn(N(ev(a[2])));if(X(c))return c;const p=a.length==4?B(ev(a[3])):true;if(X(p))return p;if(c<1)return $;if(c>q.c2-q.c1+1)return H;const k=lk(v,co({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);return k<0?A:g(q.c1+c-1,q.r1+k);},
 INDEX:a=>{if(!ar(a,2,3))return $;const q=ro(a[0]);if(!q)return $;let r=wn(N(ev(a[1])));if(X(r))return r;let c=1;if(a.length==3){c=wn(N(ev(a[2])));if(X(c))return c;}else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1;}if(r<1||c<1)return $;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return H;return g(q.c1+c-1,q.r1+r-1);},
 MATCH:a=>{if(!ar(a,2,3))return $;const v=ev(a[0]);if(X(v))return v;if(v===null)return A;const q=ro(a[1]);if(!q)return $;let t=1;if(a.length==3){t=wn(N(ev(a[2])));if(X(t))return t;t=Math.sign(t);}if(q.r1!=q.r2&&q.c1!=q.c2)return A;const k=lk(v,co(q),t);return k<0?A:k+1;},
 CONCAT:a=>{let s='';for(const n of a){const q=ro(n);for(const v of q?co(q):[ev(n)]){const t=T(v);if(X(t))return t;s+=t;}}return s;},
 LEFT:a=>sd(a,1),
 RIGHT:a=>sd(a,0),
 LEN:a=>{if(!ar(a,1,1))return $;const t=T(ev(a[0]));return X(t)?t:t.length;},
 DATE:a=>{if(!ar(a,3,3))return $;const p=[];for(const n of a){const x=wn(N(ev(n)));if(X(x))return x;p.push(x);}const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return U;const mo=y*12+m-1,yy=G(mo/12),w=new Date(0);w.setUTCFullYear(yy,mo-yy*12,1);const s=G(w/864e5)+25569+d-1;return s<61||s>2958465||s!=s?U:s;},
 YEAR:a=>pt(a,0),
 MONTH:a=>pt(a,1),
 DAY:a=>pt(a,2),
};
function ev(n){
 const k=n[0];
 if(k=='l')return n[1];
 if(k=='g')return n[2]?g(n[1].c1,n[1].r1):$;
 if(k=='n')return Q;
 if(k=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return X(x)?x:x==0?0:-x;}
 if(k=='p'){const x=N(ev(n[1]));return X(x)?x:x/100;}
 if(k=='f'){const f=F[n[1]];return f?f(n[2]):Q;}
 return bn(n[1],ev(n[2]),ev(n[3]));
}
function wb(s){
 M=new Map();const d=[];
 for(const l of s.split('\n')){
  if(!l)continue;
  const[a,v]=l.split('\t'),c=a.charCodeAt(0)-64,r=+a.slice(1),x={c,r,f:a};
  if(v[0]=='='){x.a=parse(v.slice(1));d.push(x);}
  else x.v=v[0]=="'"?v.slice(1):v=='TRUE'?true:v=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(v)?+v:v;
  M.set(r*32+c,x);
 }
 for(const f of d)f.dp=d.filter(h=>f.a[1].some(q=>h.c>=q.c1&&h.c<=q.c2&&h.r>=q.r1&&h.r<=q.r2));
 S=new Set(d.filter(f=>{const e=new Set(),t=[...f.dp];while(t.length){const a=t.pop();if(a===f)return 1;if(e.has(a))continue;e.add(a);t.push(...a.dp);}return 0;}));
 const fm=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
 return d.map(x=>x.f+'\t'+fm(g(x.c,x.r))+'\n').join('');
}
for(const id of readdirSync(I)){const p=I+'/'+id,o=O+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',wb(readFileSync(p+'/workbook.txt','utf8')));}
