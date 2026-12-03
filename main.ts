import fs from'node:fs'
const ie=Array.isArray,tn=v=>typeof v==='number',ts=v=>typeof v==='string',tb=v=>typeof v==='boolean',M=Math,VAL=['#VALUE!'],NA=['#N/A'],NUM=['#NUM!'],REF=['#REF!'],DIV=['#DIV/0!'],CIRC=['#CIRC!'],NAME=['#NAME?'],
NR=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?\s*%?$/,
num=v=>{if(ie(v))throw v;if(v===null)return 0;if(tn(v))return v;if(tb(v))return v?1:0;const t=v.trim();if(!NR.test(t))throw VAL;return t.endsWith('%')?t.slice(0,-1)/100:+t},
txt=v=>{if(ie(v))throw v;return v===null?'':ts(v)?v:tb(v)?v?'TRUE':'FALSE':''+Number(v.toPrecision(15))},
bol=v=>{if(ie(v))throw v;if(v===null)return false;if(tb(v))return v;if(tn(v))return v!==0;const u=v.toUpperCase();if(u!=='TRUE'&&u!=='FALSE')throw VAL;return u==='TRUE'},
int=v=>M.trunc(num(v)),fin=x=>isFinite(x)?x===0?0:x:NUM,
TK=/\s*(?:(\d+\.?\d*|\.\d+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<=|>=|<>|[-+*/^&=<>%(),:]))/g,
PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},
lex=s=>{const o=[];for(const m of s.matchAll(TK)){let k=1;while(m[k]===undefined)k++;o.push(['nsrwo'[k-1],k===1?+m[1]:k===2?m[2].slice(1,-1).replaceAll('""','"'):m[k]])}return o},
pa=src=>{const T=lex(src);let i=0;const io=o=>{const t=T[i];return t&&t[0]==='o'&&t[1]===o},ro=s=>{const m=/^\$?([A-Z])\$?(\d+)$/.exec(s);return[m[1].charCodeAt(0)-64,+m[2]]},
pm=()=>{const t=T[i++];if('ns'.includes(t[0]))return['v',t[1]];if(t[0]==='r'){const[c,r]=ro(t[1]);if(io(':')){i++;const[c2,r2]=ro(T[i++][1]);return['g',M.min(c,c2),M.min(r,r2),M.max(c,c2),M.max(r,r2)]}return['c',c,r]}if(t[0]==='w'){const u=t[1].toUpperCase();if(io('(')){i++;const A=[];if(!io(')'))do{A.push(ex(1))}while(io(',')&&i++);i++;return['f',u,A]}return u==='TRUE'||u==='FALSE'?['v',u==='TRUE']:['x']}const e=ex(1);i++;return e},
po=()=>{let a=pm();while(io('%')){i++;a=['p',a]}return a},
sg=()=>{const o=io('-')?'n':io('+')?'u':0;return o?(i++,[o,sg()]):po()},
ex=min=>{let a=sg();for(;;){const t=T[i],p=t?.[0]==='o'?PR[t[1]]:0;if(!(p>=min))return a;i++;a=['b',t[1],a,ex(p+1)]}}
return ex(1)},
run=text=>{const C=[],F=[]
for(const line of text.split('\n')){if(!line)continue;const j=line.indexOf('\t'),ref=line.slice(0,j),ct=line.slice(j+1),c=ref.charCodeAt(0)-64,r=+ref.slice(1)
if(ct[0]==='='){const cl={ref,c,r,ast:pa(ct.slice(1))};C[r*32+c]=cl;F.push(cl)}
else C[r*32+c]={v:ct[0]==="'"?ct.slice(1):ct==='TRUE'||ct==='FALSE'?ct==='TRUE':/^-?\d+(\.\d+)?$/.test(ct)?+ct||0:ct}}
const cd=(n,out)=>{const k=n[0];if(k==='c'){const t=C[n[2]*32+n[1]];t&&t.ast&&out.push(t)}else if(k==='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const t=C[r*32+c];t&&t.ast&&out.push(t)}}else if(k==='b')cd(n[2],out),cd(n[3],out);else if(k==='f')n[2].forEach(a=>cd(a,out));else if('pnu'.includes(k))cd(n[1],out)},
cv=(c,r)=>{const cl=C[r*32+c];return!cl?null:!cl.ast?cl.v:cl.cy?CIRC:cl.val===undefined?cl.val=te(cl.ast):cl.val},
co=n=>{if(n[0]==='c')return[cv(n[1],n[2])];const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(cv(c,r));return o},
cp=(l,r)=>{if(l===null)l=tn(r)?0:ts(r)?'':false;if(r===null)r=tn(l)?0:ts(l)?'':false;const rl=tn(l)?0:ts(l)?1:2,rr=tn(r)?0:ts(r)?1:2;if(rl!==rr)return rl<rr?-1:1;if(tn(l))return l<r?-1:l>r?1:0;if(ts(l)){const a=l.toLowerCase(),b=r.toLowerCase();return a<b?-1:a>b?1:0}return l===r?0:l?1:-1},
lk=(v,L,t)=>{let f=-1;for(let i=0;i<L.length;i++){const x=L[i];if(x===null||ie(x)||typeof x!==typeof v)continue;const c=cp(x,v);if(t===0){if(c===0)return i;continue}if(t===1?c>0:c<0)break;f=i}return f},
ir=n=>n[0]==='c'||n[0]==='g',wh=n=>n[0]==='g'?[n[3]-n[1]+1,n[4]-n[2]+1]:[1,1],ei=(a,i)=>int(ev(a[i])),ar=(a,lo,hi)=>a.length>=lo&&a.length<=hi,
te=n=>{try{return ev(n)}catch(e){return e}},no=v=>{try{num(v);return 1}catch{return 0}},
agg=(A,m)=>{const ns=[];let tx='',cnt=0;for(const a of A){const ref=ir(a),vs=ref?co(a):[m==='c'?te(a):ev(a)];for(const v of vs){if(m==='c'){if(ref?tn(v):tn(v)||tb(v)||ts(v)&&no(v))cnt++;continue}if(ie(v))throw v;if(m==='t'){tx+=txt(v);continue}if(ref){if(tn(v))ns.push(v)}else ns.push(num(v))}}if(m==='c')return cnt;if(m==='t')return tx;if(m==='n'||m==='x')return ns.length?(m==='n'?M.min:M.max)(...ns):0;let s=0;for(const x of ns)s+=x;return!isFinite(s)?NUM:m==='a'?ns.length?s/ns.length:DIV:s},
vl=a=>{if(!ar(a,3,4))return VAL;const v=ev(a[0]);if(ie(v))throw v;if(v===null)return NA;const n=a[1];if(!ir(n))return VAL;const c=ei(a,2),ap=a.length===4?bol(ev(a[3])):true,[w]=wh(n);if(c<1||c>w)return c<1?VAL:REF;const fl=co(n),fc=fl.filter((_,i)=>i%w===0),i=lk(v,fc,ap?1:0);return i<0?NA:fl[i*w+c-1]},
ix=a=>{if(!ar(a,2,3))return VAL;const n=a[0];if(!ir(n))return VAL;const[w,h]=wh(n),a1=ei(a,1),row=a.length===3||!(h===1&&w>1)?a1:1,col=a.length===3?ei(a,2):h===1&&w>1?a1:1;return row<1||col<1?VAL:row>h||col>w?REF:cv(n[1]+col-1,n[2]+row-1)},
mf=a=>{if(!ar(a,2,3))return VAL;const v=ev(a[0]);if(ie(v))throw v;if(v===null)return NA;const n=a[1];if(!ir(n))return VAL;const t=a.length===3?M.sign(ei(a,2)):1,[w,h]=wh(n);if(w>1&&h>1)return NA;const i=lk(v,co(n),t);return i<0?NA:i+1},
lr=(a,lf)=>{if(!ar(a,1,2))return VAL;const t=txt(ev(a[0])),n=a.length===2?ei(a,1):1;return n<0?VAL:lf?t.slice(0,n):n===0?'':t.slice(-n)},
df=a=>{if(a.length!==3)return VAL;const y=ei(a,0),m=ei(a,1),d=ei(a,2),s=Date.UTC(y,m-1,d)/864e5+25569;return y<1900||y>9999||!isFinite(s)||s<61||s>2958465?NUM:s},
yd=(a,p)=>{if(a.length!==1)return VAL;const s=M.floor(num(ev(a[0])));return s<61||s>2958465?NUM:new Date((s-25569)*864e5)['getUTC'+['FullYear','Month','Date'][p]]()+(p===1?1:0)},
AM={SUM:'s',AVERAGE:'a',MIN:'n',MAX:'x',COUNT:'c',CONCAT:'t'},
FN={IF:a=>!ar(a,2,3)?VAL:bol(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false,VLOOKUP:vl,INDEX:ix,MATCH:mf,LEFT:a=>lr(a,1),RIGHT:a=>lr(a,0),LEN:a=>a.length!==1?VAL:txt(ev(a[0])).length,DATE:df,YEAR:a=>yd(a,0),MONTH:a=>yd(a,1),DAY:a=>yd(a,2)},
fn=n=>AM[n[1]]?agg(n[2],AM[n[1]]):FN[n[1]]?FN[n[1]](n[2]):NAME,
bn=n=>{const op=n[1];if(op==='&'||PR[op]===1){const L=ev(n[2]);if(ie(L))throw L;const R=ev(n[3]);if(ie(R))throw R;if(op==='&')return txt(L)+txt(R);const c=cp(L,R);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[op]}const l=num(ev(n[2])),r=num(ev(n[3]));if(op==='/')return r===0?DIV:fin(l/r);if(op==='^')return l===0?r===0?NUM:r<0?DIV:0:fin(l**r);return fin({'+':l+r,'-':l-r,'*':l*r}[op])},
EV={v:n=>n[1],x:()=>NAME,c:n=>cv(n[1],n[2]),g:()=>VAL,u:n=>ev(n[1]),b:bn,f:fn},
ev=n=>{const f=EV[n[0]];if(f)return f(n);const x=num(ev(n[1]));return n[0]==='p'?x/100:x===0?0:-x}
F.forEach(f=>{f.d=[];cd(f.ast,f.d)})
F.forEach((f,sp)=>{const st=[...f.d];while(st.length){const x=st.pop();if(x===f){f.cy=1;break}if(x.s!==sp){x.s=sp;st.push(...x.d)}}})
return F.map(f=>f.ref+'\t'+fm(cv(f.c,f.r))+'\n').join('')
},
fm=v=>v===null?'0':ie(v)?v[0]:tn(v)?''+v:tb(v)?v?'TRUE':'FALSE':JSON.stringify(v)
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',run(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
