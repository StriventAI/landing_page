import{j as e,o as a,G as s,a as l,Z as n}from"./index-CaVinxhi.js";import{S as c}from"./SectionHeading-C3OhEym8.js";import{C as d,N as x,W as p,B as m,M as h,H as g}from"./wind-CpARmwzq.js";import{C as r}from"./cpu-BPijBHAw.js";function f(){const t=[{x:50,y:50,size:28,label:"Core AI",main:!0,icon:r,color:"#FF7A00"},{x:50,y:10,size:16,label:"GPS",icon:x,color:"#FF7A00"},{x:80,y:22,size:16,label:"HRV",icon:l,color:"#4CAF50"},{x:95,y:50,size:16,label:"O₂",icon:p,color:"#4CAF50"},{x:80,y:78,size:16,label:"Load",icon:m,color:"#4CAF50"},{x:50,y:90,size:16,label:"EMG",icon:r,color:"#FF7A00"},{x:20,y:78,size:16,label:"Sleep",icon:h,color:"#4CAF50"},{x:5,y:50,size:16,label:"HR",icon:g,color:"#4CAF50"},{x:20,y:22,size:16,label:"Speed",icon:n,color:"#FF7A00"}];return e.jsxs("div",{style:{position:"relative",width:"100%",paddingTop:"100%"},children:[e.jsxs("svg",{viewBox:"0 0 100 100",style:{position:"absolute",inset:0,width:"100%",height:"100%",overflow:"visible"},children:[e.jsxs("defs",{children:[e.jsxs("filter",{id:"glow-orange",x:"-50%",y:"-50%",width:"200%",height:"200%",children:[e.jsx("feGaussianBlur",{stdDeviation:"2.5",result:"blur"}),e.jsx("feComposite",{in:"SourceGraphic",in2:"blur",operator:"over"})]}),e.jsxs("filter",{id:"glow-green",x:"-50%",y:"-50%",width:"200%",height:"200%",children:[e.jsx("feGaussianBlur",{stdDeviation:"2.5",result:"blur"}),e.jsx("feComposite",{in:"SourceGraphic",in2:"blur",operator:"over"})]})]}),e.jsx("circle",{cx:"50",cy:"50",r:"42",fill:"none",stroke:"rgba(255,122,0,0.1)",strokeWidth:"0.5",strokeDasharray:"1 2"}),e.jsx("circle",{cx:"50",cy:"50",r:"30",fill:"none",stroke:"rgba(76,175,80,0.1)",strokeWidth:"0.5",strokeDasharray:"1 2"}),e.jsxs("g",{children:[e.jsx("circle",{cx:"50",cy:"50",r:"10",fill:"#FF7A00",style:{filter:"url(#glow-orange)"}}),e.jsx("foreignObject",{x:"44",y:"44",width:"12",height:"12",children:e.jsx(r,{size:12,color:"white"})})]}),e.jsx("g",{className:"orbit-group",children:t.slice(1).map((i,o)=>e.jsxs("g",{children:[e.jsx("line",{x1:"50",y1:"50",x2:i.x,y2:i.y,stroke:i.color,strokeWidth:"0.4",strokeOpacity:"0.2",strokeDasharray:"2 2"}),e.jsx("g",{transform:`translate(${i.x}, ${i.y})`,className:"satellite-node",children:e.jsxs("g",{className:"counter-rotate",style:{"--node-color":i.color},children:[e.jsx("circle",{r:i.size/2.5,className:"node-circle",style:{filter:i.color==="#FF7A00"?"url(#glow-orange)":"url(#glow-green)",stroke:i.color}}),e.jsx("g",{className:"node-icon-container",children:e.jsx("foreignObject",{x:-i.size/5,y:-i.size/5,width:i.size/2.5,height:i.size/2.5,className:"node-icon",style:{overflow:"visible"},children:e.jsx(i.icon,{size:i.size/2.5,color:i.color,strokeWidth:2.5})})}),e.jsx("text",{x:"0",y:"1.2",textAnchor:"middle",fontSize:"3.8",fontWeight:"700",className:"node-label",fontFamily:"'Sora', sans-serif",children:i.label})]})})]},o))})]}),e.jsx("style",{children:`
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes counter-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .orbit-group {
          animation: orbit 60s linear infinite;
          transform-origin: 50% 50%;
        }
        .counter-rotate {
          animation: counter-rotate 60s linear infinite;
          transform-origin: center;
          transform-box: fill-box;
        }
        
        svg:hover .orbit-group,
        svg:hover .counter-rotate {
          animation-play-state: paused;
        }

        .satellite-node {
          cursor: pointer;
        }
        
        .node-circle {
          fill: rgba(15, 18, 24, 0.9);
          stroke-width: 0.6;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .node-icon-container {
          transition: all 0.3s ease;
          opacity: 1;
        }

        .node-label {
          fill: white;
          opacity: 0;
          transition: all 0.3s ease;
          pointer-events: none;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* Hover State */
        .satellite-node:hover .node-circle {
          fill: var(--node-color);
          r: 8.5;
          stroke-width: 0;
          filter: brightness(1.2) contrast(1.1);
        }

        .satellite-node:hover .node-icon-container {
          opacity: 0;
          transform: scale(0.5);
        }

        .satellite-node:hover .node-label {
          opacity: 1;
          font-size: 3.2px;
        }

        .satellite-node:hover {
          filter: drop-shadow(0 0 8px var(--node-color));
        }
      `})]})}function v(){return e.jsxs("section",{id:"ai",className:"scroll-section",style:{background:"#050608",display:"flex",alignItems:"center",position:"relative",zIndex:9},children:[e.jsx("img",{src:"/images/ai_biometrics.png",alt:"Neural network biometrics visualization",loading:"lazy",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",opacity:.15,filter:"blur(4px) saturate(1.2)",zIndex:0}}),e.jsxs("div",{className:"container",style:{position:"relative",zIndex:1,padding:"80px 24px"},children:[e.jsx(c,{label:"AI Intelligence",title:e.jsxs(e.Fragment,{children:["Neural Intelligence ",e.jsx("span",{style:{background:"linear-gradient(90deg, #FF7A00, #FFB800)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"},children:"That Never Sleeps"})]}),subtitle:"Our deep learning models are trained on millions of athlete data points — continuously refined to deliver unmatched predictive accuracy."}),e.jsxs("div",{className:"ai-main-grid",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"56px",alignItems:"center"},children:[e.jsx("div",{className:"ai-network-wrap",style:{maxWidth:540,margin:"0 auto",width:"100%"},children:e.jsx(f,{})}),e.jsx("div",{className:"ai-caps-list",children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"20px"},children:a.map((t,i)=>e.jsxs(s,{padding:"20px 24px",style:{display:"flex",gap:"16px",alignItems:"flex-start"},children:[e.jsx("div",{style:{color:"#FF7A00",flexShrink:0,marginTop:"2px"},children:e.jsx(d,{size:20})}),e.jsxs("div",{children:[e.jsx("h4",{style:{fontFamily:"'Sora', sans-serif",fontWeight:600,fontSize:"1rem",color:"#E6EDF3",marginBottom:"6px"},children:t.title}),e.jsx("p",{style:{color:"#A3AAB4",fontSize:"0.875rem",lineHeight:1.65},children:t.desc})]})]},i))})})]})]}),e.jsx("style",{children:`
        @media (max-width: 900px) {
          .ai-main-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .ai-network-wrap {
            max-width: 420px !important;
          }
        }
        @media (max-width: 600px) {
          .ai-main-grid {
            gap: 28px !important;
          }
          .ai-network-wrap {
            max-width: min(340px, 85vw) !important;
          }
          .ai-caps-list .glass-card,
          .ai-caps-list > div > div {
            padding: 16px !important;
            gap: 12px !important;
          }
        }
        @media (max-width: 400px) {
          .ai-network-wrap {
            max-width: 90vw !important;
          }
          #ai .container {
            padding: 60px 16px !important;
          }
        }
      `})]})}export{v as default};
