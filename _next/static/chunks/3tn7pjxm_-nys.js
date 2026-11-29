(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,29155,e=>{"use strict";var t=e.i(43476),r=e.i(18789);let s=function(){let e=new Date,t=(e.getUTCHours()-5+24)%24,r=e.getUTCDay();return 0!==r&&6!==r&&!(t<9)&&!(t>=17)};var n=e.i(71645),a=e.i(82004);function o(){let e=new Date;return Math.max(79200-(3600*e.getUTCHours()+60*e.getUTCMinutes()+e.getUTCSeconds()),0)}function i(){let[e,r]=(0,n.useState)(o());(0,a.f)(()=>{r(o())},1e3);let s=Math.floor(e/60),i=e-60*s;return e>1800||0===e?null:(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("progress",{className:`progress ${e>300?"is-warning":"is-danger"} is-large`,value:Math.min(1800,e),max:1800,children:[((1-e/1800)*100).toFixed(),"%"]}),(0,t.jsxs)("h1",{children:[" ","closing soon: ",s.toString().padStart(2,"0"),":",i.toString().padStart(2,"0")]})]})}let l=`
# Welcome to a webpage with business hours.

Normal website hours are 9 AM - 5 PM ET M-F.
`,u=`
# We are closed. Please come back later.

Normal website hours are 9 AM - 5 PM ET M-F.

Please contact [Duncan](/contact) if you would like to make an appointment outside of regular business hours.
`;e.s(["default",0,function(){return s()?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(i,{}),(0,t.jsx)(r.f,{children:l})]}):(0,t.jsx)(r.f,{children:u})}],29155)},82004,e=>{"use strict";var t=e.i(71645);e.s(["f",0,function(e,r){let s=(0,t.useRef)(void 0);(0,t.useEffect)(()=>{s.current=e},[e]),(0,t.useEffect)(()=>{if(null!==r){let e=setInterval(function(){s.current?.()},r);return()=>clearInterval(e)}},[r])}])}]);