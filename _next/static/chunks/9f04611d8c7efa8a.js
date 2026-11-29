(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,82004,e=>{"use strict";var t=e.i(71645);e.s(["default",0,function(e,r){let s=(0,t.useRef)(void 0);(0,t.useEffect)(()=>{s.current=e},[e]),(0,t.useEffect)(()=>{if(null!==r){let e=setInterval(function(){s.current?.()},r);return()=>clearInterval(e)}},[r])}])},29155,e=>{"use strict";var t=e.i(43476),r=e.i(18789);let s=function(){let e=new Date,t=(e.getUTCHours()-5+24)%24,r=e.getUTCDay();return 0!==r&&6!==r&&!(t<9)&&!(t>=17)};var n=e.i(71645),a=e.i(82004);function l(){let e=new Date;return Math.max(79200-(3600*e.getUTCHours()+60*e.getUTCMinutes()+e.getUTCSeconds()),0)}function o(){let[e,r]=(0,n.useState)(l());(0,a.default)(()=>{r(l())},1e3);let s=Math.floor(e/60),o=e-60*s;return e>1800||0===e?null:(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("progress",{className:`progress ${e>300?"is-warning":"is-danger"} is-large`,value:Math.min(1800,e),max:1800,children:[((1-e/1800)*100).toFixed(),"%"]}),(0,t.jsxs)("h1",{children:[" ","closing soon: ",s.toString().padStart(2,"0"),":",o.toString().padStart(2,"0")]})]})}let u=`
# Welcome to a webpage with business hours.

Normal website hours are 9 AM - 5 PM ET M-F.
`,i=`
# We are closed. Please come back later.

Normal website hours are 9 AM - 5 PM ET M-F.

Please contact [Duncan](/contact) if you would like to make an appointment outside of regular business hours.
`;function c(){return s()?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(o,{}),(0,t.jsx)(r.default,{children:u})]}):(0,t.jsx)(r.default,{children:i})}e.s(["default",()=>c],29155)}]);