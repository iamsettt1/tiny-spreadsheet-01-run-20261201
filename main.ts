import fs from'node:fs';
const[V,NA,RF,NM,DV,CI,NQ]=['#VALUE!','#N/A','#REF!','#NUM!','#DIV/0!','#CIRC!','#NAME?'].map(e=>({e})),
X=v=>v&&typeof v==='object',G=v=>{if(X(v))throw v;return v},D0=-2209161600000;
let S='',i=0,A=[];
function P(s){S=s.replace(/"[^"]*"|\s/g,m=>m[1]?m:'');i=0;return E(0)}
function E(n){let l=R();for(;;){if(S[i]==='%'){i++;l=['u','%',l];continue}const m=/^(<=|>=|<>|[-+*\/^&=<>])/.exec(S.slice(i));if(!m)break;const o=m[0],p=+'000122334'['=<>&+-*/^'.indexOf(o[0])];if(p<n)break;i+=o.length;l=[o,l,E(p+1)]}return l}
function R(){const c=S[i];if('-+'.includes(c)){i++;return['u',c,R()]}
if(c==='('){i++;const v=E(0);i++;return v}
if(/["0-9]/.test(c)){const m=/"([^"]*)"|[\d.]+/.exec(S.slice(i));i+=m[0].length;return m[1]==null?['n',+m[0]]:['s',m[1]]}
const m=/^[A-Za-z$][A-Za-z0-9$]*/.exec(S.slice(i));if(m){const w=m[0].toUpperCase();i+=w.length;
if(S[i]==='('){i++;const a=[];while(S[i]!==')'){a.push(E(0));if(S[i]===',')i++}i++;return['f',w,a]}
const y={'TRUE':true,'FALSE':false}[w];if(y!=null)return['b',y];
const q=/^\$?([A-Z])\$?(\d+)$/.exec(w);
if(q){const cc=q[1].charCodeAt(0)-65,k=(+q[2]-1)*26+cc;
if(S[i]===':'){i++;const z=/^\$?([A-Za-z])\$?(\d+)/.exec(S.slice(i));if(z){i+=z[0].length;const d=z[1].toUpperCase().charCodeAt(0)-65,dd=+z[2],c1=Math.min(cc,d),c2=Math.max(cc,d),r1=Math.min(+q[2],dd),r2=Math.max(+q[2],dd);for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)A.push((r-1)*26+c);return['R',c1,r1,c2,r2]}}
A.push(k);return['r',k]}
return['N']}
return['N']}
function N(v){if(X(v))return v;if(typeof v!=='string')return typeof v==='number'?v:v?1:0;const m=/^(.?[\d.]+([eE].?\d+)?)(%?)$/.exec(v.trim());return m&&+m[1]==+m[1]?+m[1]/(m[3]?100:1):V}
function T(v){if(X(v))return v;if(typeof v==='number')return''+(+v.toPrecision(15));return typeof v==='string'?v:v===null?'':v?'TRUE':'FALSE'}
function B(v){if(typeof v==='string')return{'true':true,'false':false}[v.toLowerCase()]??V;return typeof v==='number'?v!==0:v===null?false:v}
function C(a,b){const z=(x,y)=>x===null?(typeof y==='number'?[0,0]:typeof y==='string'?[1,'']:[2,0]):typeof x==='number'?[0,x]:typeof x==='string'?[1,x.toLowerCase()]:[2,x?1:0];const A=z(a,b),B=z(b,a);return Math.sign(A[0]-B[0])||(A[1]<B[1]?-1:A[1]>B[1]?1:0)}
function O(op,x,y){let r;if(op==='+')r=x+y;else if(op==='-')r=x-y;else if(op==='*')r=x*y;else if(op==='/'){if(y===0)throw DV;r=x/y}else{if(x===0&&y<=0)throw y?DV:NM;r=x**y}if(!isFinite(r))throw NM;return r||0}
function K(dir){
const b={},c=[],d={};
for(const ln of fs.readFileSync(dir+'/workbook.txt','utf8').trim().split('\n')){
const[ref,ct]=ln.split('\t'),k=(+ref.slice(1)-1)*26+ref.charCodeAt(0)-65;
if(ct[0]==='='){b[k]=P(ct.slice(1));c.push([ref,k]);d[k]=A;A=[]}
else b[k]=ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}
const vs=(a,t,s=new Set())=>(d[a]||[]).some(y=>y===t||!s.has(y)&&s.add(y)&&vs(y,t,s));
for(const[,k]of c)if(vs(k,k))b[k]=CI;
function Y(k){const v=b[k]??null;if(!Array.isArray(v))return v;const r=sv(v);b[k]=r;return r}
const sv=x=>{try{return $(x)}catch(e){return e}};
const U1=a=>G($(a));
const N1=a=>G(N(U1(a)));
const Q=a=>Math.trunc(N1(a));
function G2(n){if(n[0]==='r')return[n[1]%26,(n[1]/26|0)+1,1,1,[Y(n[1])]];if(n[0]==='R'){const a=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)a.push(Y((r-1)*26+c));return[n[1],n[2],n[4]-n[2]+1,n[3]-n[1]+1,a]}return null}
function h(as,f){for(const a of as){const r=G2(a);r?r[4].forEach(v=>f(v,1)):f(sv(a),0)}}
function j(v,ls,ty,st){let b=-1;for(let k=0;k<ls.length;k+=st){const c=ls[k];if(c==null||X(c)||typeof c!==typeof v)continue;const q=C(c,v);if(ty===0){if(q===0)return k/st}else{if(ty>0?q>0:q<0)break;b=k/st}}return b}
function M(nm,as){let s=0,c=0,mn=1/0,mx=-1/0;const k=nm[0]==='S'||nm[0]==='A';
h(as,(v,r)=>{if(X(v))throw v;if(!r)v=G(N(v));if(typeof v!=='number')return;s+=v;if(k&&!isFinite(s))throw NM;c++;if(v<mn)mn=v;if(v>mx)mx=v});
return nm[1]==='U'?s||0:nm[1]==='V'?c?s/c:DV:c?(nm[1]==='I'?mn:mx):0}
function W(as,mode){const v=U1(as[0]);if(v===null)return NA;const t=G2(as[1]);if(!t)return V;const[c1,r1,rs,cs,ls]=t;
if(mode){let ty=1;if(as.length>2)ty=Q(as[2]);if(rs>1&&cs>1)return NA;const q=j(v,ls,ty,1);return q<0?NA:q+1}
const ci=Q(as[2]),ap=as.length>3?G(B($(as[3]))):true;if(ci<1)return V;if(ci>cs)return RF;
const q=j(v,ls,ap?1:0,cs);if(q<0)return NA;return ls[q*cs+ci-1]}
function L(nm,as){switch(nm){
case'SUM':case'AVERAGE':case'MIN':case'MAX':return M(nm,as);
case'COUNT':{let n=0;h(as,(v,r)=>{if(X(v))return;if(typeof v==='number'||!r&&typeof v!=='object'&&N(v)!==V)n++});return n}
case'IF':{const q=G(B($(as[0])));return q?$(as[1]):as.length>2?$(as[2]):false}
case'CONCAT':{let s='';h(as,v=>{if(X(v))throw v;s+=T(v)});return s}
case'LEFT':case'RIGHT':{const s=T(U1(as[0]));const n=as.length>1?Q(as[1]):1;if(n<0)return V;return nm[0]==='L'?s.slice(0,n):s.slice(-n||s.length)}
case'LEN':return T(U1(as[0])).length;
case'DATE':{const z=as.map(Q);if(z[0]<1900||z[0]>9999)return NM;const s=(Date.UTC(z[0],z[1]-1,z[2])-D0)/864e5;return s>=61&&s<=2958465?s:NM}
case'YEAR':case'MONTH':case'DAY':{const s=Math.floor(G(N($(as[0]))));if(s<61||s>2958465)return NM;const q=new Date(D0+s*864e5);return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()]['YMD'.indexOf(nm[0])]}
case'VLOOKUP':case'MATCH':return W(as,nm[0]==='M');
case'INDEX':{const t=G2(as[0]);if(!t)return V;const[c1,r1,rs,cs,ls]=t;let row=Q(as[1]),col=as.length>2?Q(as[2]):1;if(as.length===2&&rs===1&&cs>1){col=row;row=1}if(row<1||col<1)return V;if(row>rs||col>cs)return RF;return ls[(row-1)*cs+col-1]}
}return NQ}
const DP={r:n=>Y(n[1]),R:()=>V,N:()=>NQ,f:n=>L(n[1],n[2]),u:n=>{const v=U1(n[2]);return n[1]==='+'?v:n[1]==='%'?G(N(v))/100:-G(N(v))||0}};
function $(n){const t=n[0];if(t==='n'||t==='s'||t==='b')return n[1];const q=DP[t];if(q)return q(n);
if(t==='&')return T(U1(n[1]))+T(U1(n[2]));
if(t[0]==='='||t[0]==='<'||t[0]==='>'){const c=C(U1(n[1]),U1(n[2]));return!!(({'=':2,'<>':5,'<':1,'>':4,'<=':3,'>=':6}[t]>>(c+1))&1)}
return O(t,N1(n[1]),N1(n[2]))}
return c.map(([rf,k])=>{const v=Y(k);return rf+'\t'+(v===null?'0':typeof v==='number'?''+(v||0):typeof v==='string'?'"'+v+'"':typeof v==='boolean'?v?'TRUE':'FALSE':v.e)}).join('\n')+'\n'}
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
for(const id of fs.readdirSync(IN)){const q=IN+'/'+id,o=OU+'/'+id;try{fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',K(q))}catch{}}
