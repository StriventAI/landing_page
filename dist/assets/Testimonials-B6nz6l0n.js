import{r as m,j as e}from"./index-CaVinxhi.js";import{S as p}from"./SectionHeading-C3OhEym8.js";const s=[{id:1,name:"Michael Carter",role:"Performance Coach",quoteHeading:"AI Insights That Changed How I Structure Athlete Training",quoteSub:"StriventAI provides powerful analytics that help me understand athlete performance patterns more clearly. The AI recommendations make it easier to adjust training intensity, balance workloads, and ensure athletes improve performance without unnecessary fatigue.",img:"/images/Testimonials/Michael Carter.svg",top:140},{id:2,name:"Tendai Moyo",role:"Strength & Conditioning Coach",quoteHeading:"Intelligent Analytics for Smarter Training and Peak Performance",quoteSub:"The platform converts complex training metrics into clear insights that help athletes focus on the right improvements. It allows me to monitor performance trends and optimize training programs based on real performance data.",img:"/images/Testimonials/Tendai Moyo.svg",top:40},{id:3,name:"Kasun Perera",role:"Fitness Coach",quoteHeading:"AI That Simplifies Athlete Performance Insights",quoteSub:"StriventAI transforms complicated performance data into easy-to-follow insights. This helps both athletes and coaches make smarter decisions about training intensity, recovery timing, and long-term performance improvement strategies.",img:"/images/Testimonials/Kasun Perera.svg",top:180},{id:4,name:"tun min aung",role:"Professional Athlete",quoteHeading:"AI-Driven Guidance That Helps Me Maintain Training Progress",quoteSub:"Using StriventAI has helped me improve the way I approach my training schedule. The system highlights important performance patterns and suggests adjustments that keep my training balanced and effective.",img:"/images/Testimonials/tun min aung.svg",top:60},{id:5,name:"Liam van Dijk",role:"Sports Performance Analyst",quoteHeading:"Turning Raw Athlete Data Into Actionable Insights",quoteSub:"The platform delivers powerful analytics tools that reveal performance patterns I couldn’t easily see before. It helps identify improvement opportunities and supports better training strategies for athletes.",img:"/images/Testimonials/Liam van Dijk.svg",top:200},{id:6,name:"Lukas Gruber",role:"Athletic Trainer",quoteHeading:"Performance Intelligence for Modern Athlete Training",quoteSub:"StriventAI provides valuable insights into athlete workload, movement patterns, and recovery cycles. These analytics help coaches create training strategies that improve performance while reducing unnecessary stress on athletes.",img:"/images/Testimonials/Lukas Gruber.svg",top:30},{id:7,name:"James Walker",role:"Personal Trainer",quoteHeading:"AI Training Intelligence with a Digital Performance Assistant",quoteSub:"The platform constantly analyzes athlete performance and provides recommendations that improve training efficiency. It makes performance monitoring easier and allows me to make quick adjustments when necessary.",img:"/images/Testimonials/James Walker.svg",top:150},{id:8,name:"Thabo Nkosi",role:"Sports Rehabilitation Specialist",quoteHeading:"Recovery and Performance Insights for Injury Prevention",quoteSub:"StriventAI highlights important recovery signals that athletes often overlook. These insights help maintain the right balance between training intensity and rest, leading to more sustainable long-term performance improvement.",img:"/images/Testimonials/Thabo Nkosi.svg",top:80}];function g(){const[n,l]=m.useState(0);m.useEffect(()=>{const i=setInterval(()=>{l(t=>(t+1)%s.length)},6e3);return()=>clearInterval(i)},[]);const o=s[n];return e.jsxs("section",{id:"testimonials",className:"scroll-section",style:{background:"#040608",position:"relative",zIndex:10,overflow:"hidden",padding:"80px 0 160px",minHeight:"900px"},children:[e.jsxs("div",{className:"container",style:{position:"relative",maxWidth:1400,margin:"0 auto",height:"100%"},children:[e.jsx(p,{label:"Testimonials",title:e.jsxs(e.Fragment,{children:["Stories of ",e.jsx("span",{style:{color:"#FF7A00"},children:"Smarter-Performance Gains"})]})}),e.jsx("div",{style:{position:"absolute",inset:0,display:"flex",pointerEvents:"none",zIndex:0},children:Array.from({length:8}).map((i,t)=>e.jsx("div",{style:{flex:1,borderRight:t<7?"1px dashed rgba(255,255,255,0.06)":"none",borderLeft:t===0?"1px dashed rgba(255,255,255,0.06)":"none"}},t))}),e.jsx("div",{style:{position:"absolute",top:"600px",left:"50%",transform:"translate(-50%, -50%)",width:"800px",height:"400px",background:"radial-gradient(ellipse at center, rgba(255,122,0,0.08) 0%, transparent 60%)",filter:"blur(40px)",pointerEvents:"none",zIndex:1}}),e.jsx("div",{className:"testimonial-photos",style:{position:"relative",height:"420px",display:"flex",zIndex:10},children:s.map((i,t)=>{const a=n===t;return e.jsx("div",{style:{flex:1,display:"flex",justifyContent:"center",position:"relative"},children:e.jsx("img",{src:i.img,onClick:()=>l(t),alt:`Portrait of ${i.name}`,loading:"lazy",style:{position:"absolute",top:i.top,width:"75%",maxWidth:130,aspectRatio:"1 / 1.15",objectFit:"cover",borderRadius:"20px",cursor:"pointer",transition:"all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",opacity:a?1:.4,filter:a?"none":"grayscale(100%) brightness(0.7)",transform:a?"scale(1.05) translateY(-5px)":"scale(0.95)",boxShadow:a?"0 20px 40px rgba(255,122,0,0.3)":"0 10px 20px rgba(0,0,0,0.5)",border:a?"2px solid #FF7A00":"1px solid rgba(255,255,255,0.1)"},onMouseEnter:r=>{a||(r.currentTarget.style.opacity="0.8",r.currentTarget.style.filter="grayscale(30%) brightness(0.9)")},onMouseLeave:r=>{a||(r.currentTarget.style.opacity="0.4",r.currentTarget.style.filter="grayscale(100%) brightness(0.7)")}})},t)})}),e.jsxs("div",{style:{textAlign:"center",position:"relative",zIndex:10,padding:"0 24px"},children:[e.jsxs("div",{style:{minHeight:"220px"},className:"testimonial-text",children:[e.jsxs("h2",{className:"fade-in-up",style:{fontFamily:"'Sora', sans-serif",fontSize:"clamp(1.6rem, 4vw, 3.2rem)",fontWeight:700,color:"#fff",maxWidth:"900px",margin:"0 auto",lineHeight:1.15,letterSpacing:"-0.02em",textShadow:"0 0 40px rgba(255,255,255,0.1)"},children:['"',o.quoteHeading,'"']},`h-${n}`),e.jsx("p",{className:"fade-in-up",style:{color:"#94A3B8",fontSize:"clamp(0.95rem, 2vw, 1.25rem)",maxWidth:"700px",margin:"24px auto 40px",lineHeight:1.6,animationDelay:"0.1s"},children:o.quoteSub},`p-${n}`)]}),e.jsxs("button",{className:"fade-in-up",style:{background:"transparent",color:"#fff",padding:"12px 32px",borderRadius:"40px",border:"1px solid rgba(255,122,0,0.5)",boxShadow:"0 0 20px rgba(255,122,0,0.1), inset 0 0 10px rgba(255,122,0,0.05)",fontSize:"1rem",fontWeight:700,display:"inline-flex",alignItems:"center",gap:"12px",cursor:"default",animationDelay:"0.2s"},children:[o.name,e.jsxs("span",{style:{color:"#FF7A00",fontWeight:500,fontSize:"0.85rem"},children:["/ ",o.role]})]},`b-${n}`)]})]}),e.jsx("style",{children:`
        .fade-in-up {
          animation: fadeInUp 0.5s ease forwards;
          opacity: 0;
          transform: translateY(15px);
        }
        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 900px) {
          .testimonial-photos {
            height: 180px !important;
            overflow-x: auto !important;
            overflow-y: hidden !important;
            flex-wrap: nowrap !important;
            justify-content: flex-start !important;
            padding: 20px 0 !important;
            scrollbar-width: none;
          }
          .testimonial-photos::-webkit-scrollbar { display: none; }
          
          .testimonial-photos > div {
            min-width: 100px !important;
            flex: 0 0 auto !important;
          }
          .testimonial-photos img {
            width: 80px !important;
            height: 96px !important;
            top: 0px !important;
            position: relative !important;
          }
          .testimonial-text {
             min-height: auto !important;
             margin-bottom: 20px;
          }
        }
      `})]})}export{g as default};
