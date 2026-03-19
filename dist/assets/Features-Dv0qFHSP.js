import{j as t,Z as x,r as g}from"./index-CaVinxhi.js";import{I as c,H as h,a as m}from"./lucide-react-CDlV0MAK.js";import{S as f}from"./SectionHeading-C3OhEym8.js";import"./wind-CpARmwzq.js";import"./users-0hw24ViW.js";import"./clock-BT6h734d.js";import"./cpu-BPijBHAw.js";import"./shield-C-gayC6e.js";import"./trending-up-CKHrKR64.js";import"./dumbbell-CrGcYgrz.js";import"./twitter-DWfc4jj7.js";import"./plus-DeT1SIes.js";const d=[{title:"AI Recovery",icon:"Zap",color:"#FF7A00",image:"/images/feat_recovery.png",description:"Smart recovery protocols tailored to your intensity."},{title:"Injury Shield",icon:"ShieldCheck",color:"#FF9A2A",image:"/images/feat_shield.png",description:"Predictive analytics to prevent injuries before they happen."},{title:"Live Biometrics",icon:"Activity",color:"#FF7A00",image:"/images/feat_biometrics.png",description:"Real-time physiological tracking for peak output."},{title:"Pro Dashboard",icon:"Layout",color:"#FF9A2A",image:"/images/feat_dashboard.png",description:"Centralized hub for all your performance metrics."},{title:"Team Sync",icon:"Users",color:"#FF7A00",image:"/images/feat_teamsync.png",description:"Unified coordination for professional athletic squads."},{title:"Expert Support",icon:"Headset",color:"#FF9A2A",image:"/images/feat_support.png",description:"24/7 access to AI-driven tactical and medical expertise."}];function p({feature:r,side:s}){const[e,o]=g.useState(!1),n=c[r.icon];return console.log(s),t.jsxs("div",{onMouseEnter:()=>o(!0),onMouseLeave:()=>o(!1),style:{position:"relative",width:190,height:190,cursor:"pointer",transition:"transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",transform:e?"scale(1.08)":"scale(1)",filter:"drop-shadow(0px 8px 16px rgba(0,0,0,0.5))",borderRadius:"16px",overflow:"hidden"},children:[t.jsx("img",{src:r.image,alt:`Visual representation of ${r.title}`,loading:"lazy",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",transition:"all 0.5s ease",transform:e?"scale(1.1) rotate(2deg)":"scale(1)",opacity:e?.3:1,zIndex:0}}),t.jsx("div",{style:{position:"absolute",inset:0,background:e?"linear-gradient(135deg, rgba(5,6,8,0.95) 0%, rgba(255,122,0,0.1) 100%)":"linear-gradient(180deg, rgba(5,6,8,0) 0%, rgba(5,6,8,0.6) 100%)",transition:"all 0.4s ease"}}),t.jsxs("svg",{width:"100%",height:"100%",style:{position:"absolute",inset:0,pointerEvents:"none",zIndex:2},children:[t.jsx("defs",{children:t.jsxs("filter",{id:"glow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[t.jsx("feGaussianBlur",{stdDeviation:"3",result:"blur"}),t.jsx("feComposite",{in:"SourceGraphic",in2:"blur",operator:"over"})]})}),t.jsx("rect",{x:"2",y:"2",width:"186",height:"186",rx:"12",fill:"none",stroke:"#FF7A00",strokeWidth:e?"2":"1",filter:"url(#glow)",opacity:e?"1":"0.5",style:{transition:"all 0.3s ease"}}),t.jsx("rect",{x:"14",y:"14",width:"162",height:"162",rx:"6",fill:"none",stroke:"rgba(255,122,0,0.3)",strokeWidth:"1"}),t.jsx("path",{d:"M 14 30 L 14 14 L 30 14",fill:"none",stroke:"#FF9A2A",strokeWidth:"2",opacity:e?1:.6}),t.jsx("path",{d:"M 176 30 L 176 14 L 160 14",fill:"none",stroke:"#FF9A2A",strokeWidth:"2",opacity:e?1:.6}),t.jsx("path",{d:"M 14 160 L 14 176 L 30 176",fill:"none",stroke:"#FF9A2A",strokeWidth:"2",opacity:e?1:.6}),t.jsx("path",{d:"M 176 160 L 176 176 L 160 176",fill:"none",stroke:"#FF9A2A",strokeWidth:"2",opacity:e?1:.6})]}),t.jsxs("div",{style:{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:e?"center":"flex-end",padding:"24px",zIndex:3,transition:"all 0.4s ease"},children:[t.jsx("div",{style:{marginBottom:e?"12px":"4px",filter:e?"drop-shadow(0 0 10px #FF7A00)":"none",transition:"all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",transform:e?"translateY(0) scale(1.1)":"translateY(10px) scale(0.8)",opacity:e?1:0},children:n&&t.jsx(n,{size:32,color:"#FF9A2A",strokeWidth:1.5})}),t.jsx("h4",{style:{fontFamily:"'Inter', sans-serif",fontWeight:700,fontSize:e?"0.9rem":"0.75rem",color:"#fff",textAlign:"center",textTransform:"uppercase",letterSpacing:"1px",textShadow:"0 2px 4px rgba(0,0,0,0.8)",transition:"all 0.4s ease",lineHeight:1.2,marginBottom:e?"8px":"0",background:e?"transparent":"rgba(5,6,8,0.6)",padding:e?"0":"4px 8px",borderRadius:"4px"},children:r.title}),t.jsx("p",{style:{fontFamily:"'Inter', sans-serif",fontSize:"0.7rem",color:"rgba(255,255,255,0.8)",textAlign:"center",margin:0,opacity:e?1:0,transform:e?"translateY(0)":"translateY(10px)",transition:"all 0.4s ease 0.1s",maxWidth:"140px",lineHeight:1.4},children:r.description})]})]})}function C(){const r=d.slice(0,3),s=d.slice(3,6),e=[20,-120,20],o=[-20,120,-20],n=[{icon:"Lock",label:"GDPR Secure",topOffset:30},{icon:"BarChart3",label:"Pro Analytics",topOffset:0},{icon:"Smartphone",label:"Mobile Sync",topOffset:30}];return t.jsxs("section",{id:"features",className:"scroll-section",style:{background:"#050608",display:"flex",alignItems:"center",position:"relative",zIndex:5,overflow:"hidden",padding:"40px 0"},children:[t.jsxs("div",{className:"container",style:{position:"relative",zIndex:1,padding:"0 24px",width:"100%"},children:[t.jsx(f,{label:"Features",title:t.jsxs(t.Fragment,{children:["Built for ",t.jsx("span",{style:{background:"linear-gradient(90deg, #FF7A00, #FFB800)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"},children:"Peak Performance"})]}),marginBottom:"48px"}),t.jsxs("div",{className:"feat-grid",style:{display:"grid",gridTemplateColumns:"minmax(200px, auto) auto minmax(200px, auto)",alignItems:"center",justifyContent:"center",gap:"20px",maxWidth:1100,margin:"0 auto",overflow:"hidden"},children:[t.jsx("div",{className:"hex-col",style:{display:"flex",flexDirection:"column",gap:"15px",alignItems:"flex-end"},children:r.map((a,i)=>t.jsx("div",{className:"hex-wrapper",style:{transform:`translateX(${e[i]}px)`},children:t.jsx(p,{feature:a,side:"left"})},i))}),t.jsxs("div",{className:"orbital-center",style:{position:"relative",width:420,height:400,display:"flex",flexDirection:"column",alignItems:"center"},children:[t.jsx("div",{style:{position:"absolute",top:0,left:0,right:0,display:"flex",justifyContent:"space-between",padding:"0 20px",zIndex:10},children:n.map((a,i)=>{const l=c[a.icon];return t.jsxs("div",{style:{position:"relative",transform:`translateY(${a.topOffset}px)`,display:"flex",flexDirection:"column",alignItems:"center"},children:[t.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"6px",padding:"8px 14px",background:"rgba(28,32,39,0.9)",border:"1px solid rgba(255,122,0,0.3)",borderRadius:"10px",boxShadow:"0 4px 15px rgba(0,0,0,0.5), inset 0 0 10px rgba(255,122,0,0.1)",zIndex:2},children:[t.jsx("div",{style:{width:20,height:20,borderRadius:"6px",background:"radial-gradient(circle, #FF9A2A, #FF7A00)",display:"flex",alignItems:"center",justifyContent:"center"},children:l&&t.jsx(l,{size:12,color:"#fff"})}),t.jsx("span",{style:{fontSize:"0.8rem",fontWeight:600,color:"#f8fafc",fontFamily:"'Inter',sans-serif"},className:"pill-label",children:a.label})]}),t.jsx("div",{style:{position:"absolute",top:"100%",width:2,height:i===1?150:90,background:i===1?"linear-gradient(to bottom, rgba(255,122,0,0.8), rgba(255,122,0,0.2))":"linear-gradient(to bottom, rgba(255,122,0,0.5), rgba(255,122,0,0))",zIndex:1},children:t.jsx("div",{style:{position:"absolute",bottom:-4,left:-3,width:8,height:8,background:"#FF7A00",transform:"rotate(45deg)",boxShadow:"0 0 8px rgba(255,122,0,0.8)"}})})]},i)})}),t.jsx("div",{style:{position:"absolute",top:140,left:25,width:1,height:50,background:"repeating-linear-gradient(to bottom, rgba(255,122,0,0.2) 0px, rgba(255,122,0,0.2) 6px, transparent 6px, transparent 12px)",zIndex:0}}),t.jsx("div",{style:{position:"absolute",top:140,right:25,width:1,height:50,background:"repeating-linear-gradient(to bottom, rgba(255,122,0,0.2) 0px, rgba(255,122,0,0.2) 6px, transparent 6px, transparent 12px)",zIndex:0}}),t.jsx("div",{style:{position:"absolute",top:190,left:15,right:15,height:1,background:"repeating-linear-gradient(to right, rgba(255,122,0,0.2) 0px, rgba(255,122,0,0.2) 6px, transparent 6px, transparent 12px)",zIndex:0}}),t.jsxs("div",{style:{position:"absolute",top:110,left:"50%",transform:"translateX(-50%)",width:160,height:160,display:"flex",alignItems:"center",justifyContent:"center"},children:[t.jsx("div",{style:{position:"absolute",inset:-5,borderRadius:"50%",border:"2px solid rgba(255,122,0,0.3)",boxShadow:"0 0 15px rgba(255,122,0,0.2)",animation:"rotateOrbit 12s linear infinite"},children:t.jsx("div",{style:{position:"absolute",top:-4,left:"50%",transform:"translateX(-50%)",width:8,height:8,borderRadius:"50%",background:"#FF7A00",boxShadow:"0 0 10px #FF7A00"}})}),t.jsx("div",{style:{position:"absolute",inset:20,borderRadius:"50%",border:"1px solid rgba(255,122,0,0.25)",boxShadow:"0 0 10px rgba(255,122,0,0.1)",animation:"rotateOrbit 8s linear infinite reverse"},children:t.jsx("div",{style:{position:"absolute",bottom:-3,left:"50%",transform:"translateX(-50%)",width:6,height:6,borderRadius:"50%",background:"#FF9A2A",boxShadow:"0 0 8px #FF9A2A"}})}),t.jsx("div",{style:{position:"absolute",inset:50,borderRadius:"50%",border:"2px solid rgba(255,122,0,0.4)",boxShadow:"0 0 20px rgba(255,122,0,0.3)",animation:"rotateOrbit 5s linear infinite"},children:t.jsx("div",{style:{position:"absolute",right:-3,top:"50%",transform:"translateY(-50%)",width:5,height:5,borderRadius:"50%",background:"#FFC107",boxShadow:"0 0 6px #FFC107"}})})]}),t.jsx("div",{style:{position:"absolute",bottom:70,left:35,width:38,height:38,borderRadius:"50%",background:"radial-gradient(circle at 30% 30%, #FF9A2A, #d94e00)",border:"2px solid #FF7A00",boxShadow:"0 0 12px rgba(255,122,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center"},children:t.jsx(h,{size:18,color:"#fff"})}),t.jsx("div",{style:{position:"absolute",bottom:20,left:"50%",transform:"translateX(-50%)",width:44,height:44,borderRadius:"50%",background:"radial-gradient(circle at 30% 30%, #FF9A2A, #E66000)",border:"2px solid #FF7A00",boxShadow:"0 0 12px rgba(255,122,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:10},children:t.jsx(x,{size:20,color:"#fff"})}),t.jsx("div",{style:{position:"absolute",bottom:70,right:35,width:38,height:38,borderRadius:"50%",background:"radial-gradient(circle at 30% 30%, #FF9A2A, #d94e00)",border:"2px solid #FF7A00",boxShadow:"0 0 12px rgba(255,122,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center"},children:t.jsx(m,{size:18,color:"#fff"})})]}),t.jsx("div",{className:"hex-col",style:{display:"flex",flexDirection:"column",gap:"15px",alignItems:"flex-start"},children:s.map((a,i)=>t.jsx("div",{className:"hex-wrapper",style:{transform:`translateX(${o[i]}px)`},children:t.jsx(p,{feature:a,side:"right"})},i))})]})]}),t.jsx("style",{children:`
        @keyframes rotateOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 1100px) {
          .feat-grid {
             transform: scale(0.9);
          }
        }
        @media (max-width: 1024px) {
          .feat-grid {
            grid-template-columns: 1fr 1fr !important;
            transform: none !important;
            gap: 40px !important;
          }
          .feat-grid > div:nth-child(2) {
            grid-column: 1 / -1;
            order: -1;
            margin-bottom: 30px;
          }
          .hex-wrapper {
            transform: none !important;
          }
          .hex-col {
            align-items: center !important;
          }
        }
        @media (max-width: 768px) {
          .feat-grid {
            display: grid !important;
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 12px !important;
            padding: 0 12px !important;
            overflow: hidden !important;
          }
          .orbital-center {
            display: none !important;
          }
          .hex-wrapper {
            transform: none !important;
            width: 100% !important;
            display: flex !important;
            justify-content: center !important;
          }
          .hex-col {
            display: contents !important;
          }
          /* Cards fill the column width — approx half the screen */
          .hex-wrapper > div {
            width: 100% !important;
            max-width: 100% !important;
            height: calc(50vw - 30px) !important;
            min-height: 160px !important;
            max-height: 220px !important;
          }
        }
        @media (max-width: 480px) {
          .feat-grid {
            gap: 10px !important;
            padding: 0 10px !important;
          }
          .hex-col {
            gap: 10px !important;
          }
          .hex-wrapper > div {
            height: calc(50vw - 25px) !important;
            min-height: 140px !important;
            max-height: 200px !important;
          }
          .pill-label { display: none; }
        }
      `})]})}export{C as default};
