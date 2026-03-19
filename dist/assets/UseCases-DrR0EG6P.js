import{j as e,p as s}from"./index-CaVinxhi.js";import{S as p}from"./SectionHeading-C3OhEym8.js";const d=["/images/Usecases/Professional Athletes.svg","/images/Usecases/Sports Teams.svg","/images/Usecases/Coaches & Trainers.svg","/images/Usecases/FitnessEnthusuasts.svg","/images/Usecases/Rehabilitation Centers.svg","/images/Usecases/Youth Academies.svg"];function x(){return e.jsxs("section",{id:"use-cases",className:"scroll-section",style:{background:"#050608",padding:"100px 0",position:"relative",overflow:"hidden"},children:[e.jsx("div",{style:{position:"absolute",top:"10%",right:"-10%",width:600,height:600,borderRadius:"50%",background:"radial-gradient(circle, rgba(255,122,0,0.03) 0%, transparent 70%)",pointerEvents:"none"}}),e.jsxs("div",{className:"container",style:{position:"relative",zIndex:1},children:[e.jsx(p,{label:"Who it's for",title:e.jsxs(e.Fragment,{children:["Curious How We ",e.jsx("br",{})," ",e.jsx("span",{style:{background:"linear-gradient(90deg, #FF7A00, #FFB800)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"},children:"Transform Athletes?"})]}),subtitle:"Explore how professional squads and individual elite performers leverage our AI to redefine their physical limits."}),e.jsx("div",{className:"gallery-perspective-wrapper",style:{perspective:"1200px",display:"flex",justifyContent:"center",alignItems:"flex-end",minHeight:"400px"},children:e.jsx("div",{className:"gallery-container",style:{display:"flex",gap:"12px",alignItems:"center",transformStyle:"preserve-3d"},children:s.map((r,t)=>{const i=(s.length-1)/2,a=t-i,n=a*-10,o=Math.abs(a)*20,l=a*-1.5;return e.jsxs("div",{className:"gallery-item-wrapper",style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"16px",transform:`rotateY(${n}deg) translateY(${o}px) skewY(${l}deg)`,transition:"all 0.5s cubic-bezier(0.4, 0, 0.2, 1)"},children:[e.jsxs("div",{className:"gallery-card",style:{width:t===0||t===5?"220px":t===1||t===4?"160px":"130px",height:t===0||t===5?"340px":t===1||t===4?"260px":"220px",borderRadius:"20px",overflow:"hidden",boxShadow:"0 15px 40px rgba(0,0,0,0.6)",position:"relative",background:"#13151A",border:"1px solid rgba(255,255,255,0.05)"},children:[e.jsx("img",{src:d[t],alt:`Illustration for ${r.title} use case`,loading:"lazy",style:{width:"100%",height:"100%",objectFit:"cover",opacity:.85,transition:"all 0.6s ease"}}),e.jsx("div",{className:"card-overlay",style:{position:"absolute",inset:0,background:"linear-gradient(to bottom, transparent 40%, rgba(255,122,0,0.2))",opacity:.4,transition:"opacity 0.3s"}})]}),e.jsxs("div",{style:{textAlign:"center"},children:[e.jsxs("div",{style:{color:"#FF7A00",fontWeight:800,fontSize:"0.75rem",marginBottom:"2px",textTransform:"uppercase"},children:["#",String(t+1).padStart(2,"0")]}),e.jsx("div",{style:{color:"#E6EDF3",fontWeight:700,fontSize:"0.85rem",fontFamily:"'Sora', sans-serif"},children:r.title})]})]},t)})})})]}),e.jsx("style",{children:`
        .see-more-btn:hover {
          border-color: rgba(255,122,0,0.4);
          background: rgba(255,255,255,0.05) !important;
          box-shadow: 0 4px 15px rgba(255,122,0,0.1);
        }
        
        .gallery-item-wrapper:hover {
          transform: rotateY(0) translateY(0) skewY(0) scale(1.08) !important;
          z-index: 100 !important;
        }
        
        .gallery-item-wrapper:hover .gallery-card {
          box-shadow: 0 25px 50px rgba(255,122,0,0.15);
          border-color: rgba(255,122,0,0.3);
        }

        .gallery-item-wrapper:hover img {
          opacity: 1;
        }

        @media (max-width: 1024px) {
          .gallery-container {
            flex-wrap: wrap;
            justify-content: center;
            perspective: none;
            gap: 24px;
          }
          .gallery-item-wrapper {
            transform: none !important;
          }
          .gallery-card {
            width: 180px !important;
            height: 240px !important;
          }
        }
        
        @media (max-width: 640px) {
          .gallery-card {
            width: 140px !important;
            height: 180px !important;
          }
          .gallery-container {
            gap: 16px;
          }
          .gallery-item-wrapper {
            gap: 8px !important;
          }
        }

        @media (max-width: 480px) {
          .gallery-card {
            width: min(130px, 42vw) !important;
            height: min(170px, 55vw) !important;
          }
          .gallery-container {
            gap: 12px;
          }
        }
      `})]})}export{x as default};
