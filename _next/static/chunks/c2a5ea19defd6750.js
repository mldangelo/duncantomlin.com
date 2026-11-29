(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,82004,e=>{"use strict";var t=e.i(71645);e.s(["default",0,function(e,n){let i=(0,t.useRef)(void 0);(0,t.useEffect)(()=>{i.current=e},[e]),(0,t.useEffect)(()=>{if(null!==n){let e=setInterval(function(){i.current?.()},n);return()=>clearInterval(e)}},[n])}])},76657,e=>{"use strict";let t;var n=e.i(43476),i=e.i(71645),a=e.i(18789),o=e.i(82004);function r(){let e=new Date,t=(e.getUTCHours()-5+24)%24,n=e.getUTCDay();return 0===n||6===n?t>=10&&t<16:t>=9&&t<17}let s=`
# Welcome to Study 6

This page is currently open with a free timed-entry reservation system, reduced operating hours and amenities,
 and limited capacity in order to allow for social distancing.

Free timed-entry passes are now available for weekend visits through ${((t=new Date).setDate(t.getDate()+14),t.toLocaleDateString("en-US",{month:"long",day:"numeric"}))}.
To reserve a pass, please email [reservations@duncantomlin.com](mailto:reservations@duncantomlin.com).
`,l=`
# Welcome to Study 6

You have gained entry. All amenities are temporarily postponed.

Please consider [making a donation](https://venmo.com/duncan-tomlin) or
[leaving a review](https://docs.google.com/document/d/1tV3zmoQa5vuDwiI2EVWbPi03CO-Vp4m8L3joQN3oMzg/edit?usp=sharing). Come back soon.
`;function c(){return 15-new Date().getMinutes()%15}function u(){let[e,t]=(0,i.useState)(!0),[u,d]=(0,i.useState)(c());return(0,o.default)(()=>{d(c())},1e3),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("title",{children:"Timed Entry Study | Duncan Tomlin"}),e?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(a.default,{children:s}),15===u&&r()?(0,n.jsx)("button",{type:"button",className:"button is-link is-small",onClick:()=>t(!1),children:"Enter"}):(0,n.jsx)("p",{children:(0,n.jsx)(a.default,{children:r()?`Please check back in ${u} minute${u>1?"s":""}.`:"**Extremely limited** click-in appointments are also available between 9-5 ET M-F, or 10-4 ET on weekends."})})]}):(0,n.jsx)(a.default,{children:l})]})}e.s(["default",()=>u])}]);