var cgnoFind=(()=>{var p=Object.defineProperty;var j=Object.getOwnPropertyDescriptor;var C=Object.getOwnPropertyNames;var $=Object.prototype.hasOwnProperty;var A=(t,e)=>{for(var n in e)p(t,n,{get:e[n],enumerable:!0})},w=(t,e,n,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of C(e))!$.call(t,s)&&s!==n&&p(t,s,{get:()=>e[s],enumerable:!(r=j(e,s))||r.enumerable});return t};var y=t=>w(p({},"__esModule",{value:!0}),t);var U={};A(U,{default:()=>O});var M=new RegExp("[\u2028\u2029]","g");var S=2,v="\u041D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E \u043D\u0435 \u043C\u0435\u043D\u0435\u0435 2 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432 \u0432 \u0437\u0430\u043F\u0440\u043E\u0441\u0435 \u0434\u043B\u044F \u043F\u043E\u0438\u0441\u043A\u0430",R="\u041F\u043E \u0432\u0430\u0448\u0435\u043C\u0443 \u0437\u0430\u043F\u0440\u043E\u0441\u0443 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0432\u0432\u0435\u0441\u0442\u0438 \u043F\u043E\u0445\u043E\u0436\u0438\u0435 \u043F\u043E \u0441\u043C\u044B\u0441\u043B\u0443 \u0441\u043B\u043E\u0432\u0430, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043B\u0443\u0447\u0448\u0438\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442.",d=100,g=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),T=t=>String(t??"").replace(/<[^>]*>/g,""),N=t=>Array.from(new TextEncoder().encode(t),e=>/[A-Za-z0-9_.-]/.test(String.fromCharCode(e))?String.fromCharCode(e):e===32?"+":"%"+e.toString(16).toUpperCase().padStart(2,"0")).join(""),I={i:1,ii:2,iii:3,iv:4},L=t=>I[t]||t,b={b:"b",\u0431:"b",\u0432:"b",c:"c",\u0441:"c",\u0446:"c",d:"d",\u0434:"d",e:"e",\u0435:"e"};function x(t){let e=h(t).toLowerCase().replace(/(^|\s)[аa]\s*-?\s*(iv|iii|ii|i|[1-4])(?=\s|$)/g,(n,r,s)=>r+"\u0430"+L(s)).split(/\s+/).filter(Boolean);return e.some(n=>/^(трактор|катег|прав|самоход|машин)/.test(n))?e.map((n,r)=>{let s=b[n.replace(/^["«']|["»']$/g,"")];return s&&(!/^[все]$/.test(n)||r===e.length-1||/^катег/.test(e[r-1]||""))?"\u043A\u0430\u0442"+s:n}):e}function h(t){return T(t??"").trim()}function q(t,e){let n=x(e);if(!n.length||h(e).length<S)return[];let r=t.filter(o=>n.every(a=>o.hay.includes(a))),s=o=>n.every(a=>o.th.includes(a));return[...r.filter(s),...r.filter(o=>!s(o))]}function m(t,e){let n=g(t);return e.forEach((r,s)=>{let o=new RegExp(g(r).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi");n=n.replace(o,a=>`<span class="ajaxSearch_highlight ajaxSearch_highlight${s+1}">${a}</span>`)}),n}function D(t,e){let n=t.toLowerCase(),r=-1,s=0;for(let l of e){let c=n.indexOf(l);c>=0&&(r<0||c<r)&&(r=c,s=l.length)}if(r<0)return"";let o=Math.max(0,r-d),a=Math.min(t.length,r+s+d);return(o>0?"...":"")+m(t.slice(o,a),e)+(a<t.length?"...":"")}var u=t=>`<div class="AS_ajax_resultsIntroFailure">
    ${t}
  </div>
`,f=`  <span class="ajaxSearch_paging">
    
    
  </span>



`;function _(t,e){if(e==null)return u("");let n=h(e);if(n.length<S)return u(v);let r=x(n),s=q(t,n);if(!s.length)return u(R);let o=s.length,a=r.map((i,E)=>`ajaxSearch_highlight${E+1}`).join("+"),l=`?searched=${N(n)}&amp;advsearch=allwords&amp;highlight=ajaxSearch_highlight+${a}`,c=s.map(i=>`<div class="ajaxSearch_result">
  <a class="ajaxSearch_resultLink" href="${i.url}${l}" title="${g(i.longtitle)}">${i.pagetitle}</a>
`+(i.description?`
  <span class="ajaxSearch_resultDescription">${i.description}</span>
`:"")+`

  <div class="ajaxSearch_resultExtract"><p>${D(i.text,r)}</p></div>


</div>`).join("");return`
<p class="ajaxSearch_resultsInfos">${o} \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u043F\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0443 &laquo;${m(n,r)}&raquo;. <span class="ajaxSearch_resultsDisplayed">\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E: ${o}.</span></p>
  <div id="grpResult_site_wide" class="ajaxSearch_grpResult">

<div class="ajaxSearch_grpResultName">
<span class="ajaxSearch_grpResultsDisplayed">(\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B 1 &ndash; ${o} \u0438\u0437 ${o})</span></div>


`+f+c+`

`+f+`</div>

`}var O=_;return y(U);})();
