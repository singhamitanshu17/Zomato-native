import { useState, useEffect, useRef } from "react";

// ── Keyframes ────────────────────────────────────────────────────────────────
const injectStyles = () => {
  if (document.getElementById("zhz-v3")) return;
  const el = document.createElement("style");
  el.id = "zhz-v3";
  el.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
    * { box-sizing: border-box; }
    @keyframes neonPulse {
      0%,100% { box-shadow: 0 0 12px 3px rgba(141,198,63,0.6),0 0 28px 5px rgba(141,198,63,0.28); }
      50%      { box-shadow: 0 0 22px 8px rgba(141,198,63,0.9),0 0 50px 14px rgba(141,198,63,0.42); }
    }
    @keyframes addPulse {
      0%,100% { box-shadow:0 0 0 0 rgba(226,55,68,0.55); transform:scale(1); }
      50%      { box-shadow:0 0 0 9px rgba(226,55,68,0); transform:scale(1.07); }
    }
    @keyframes fadeUp {
      from { opacity:0; transform:translateY(22px); }
      to   { opacity:1; transform:translateY(0); }
    }
    @keyframes slideUp {
      from { transform:translateY(100%); }
      to   { transform:translateY(0); }
    }
    @keyframes popIn {
      0%   { transform:scale(0.78); opacity:0; }
      70%  { transform:scale(1.06); }
      100% { transform:scale(1);    opacity:1; }
    }
    @keyframes spin {
      to { transform:rotate(360deg); }
    }
    @keyframes fillRing {
      from { stroke-dashoffset: var(--from); }
      to   { stroke-dashoffset: var(--to); }
    }
    @keyframes mapPulse {
      0%,100% { transform:scale(1); opacity:1; }
      50%      { transform:scale(1.3); opacity:0.6; }
    }
    @keyframes bounce {
      0%,100% { transform:translateY(0); }
      40%      { transform:translateY(-8px); }
      60%      { transform:translateY(-4px); }
    }
    .neon-fab  { animation:neonPulse 2.1s ease-in-out infinite; }
    .fade-up   { animation:fadeUp .32s ease both; }
    .slide-up  { animation:slideUp .38s cubic-bezier(.32,1.1,.42,1) both; }
    .pop-in    { animation:popIn .42s cubic-bezier(.32,1.2,.42,1) both; }
    .spinner   { animation:spin .85s linear infinite; }
    .pulse-add { animation:addPulse 1.1s ease-in-out infinite; }
    .bounce    { animation:bounce 1s ease infinite; }
    .map-dot   { animation:mapPulse 1.4s ease-in-out infinite; }
    ::-webkit-scrollbar { display:none; }
  `;
  document.head.appendChild(el);
};

// ── Colors ───────────────────────────────────────────────────────────────────
const Z = {
  red:"#E23744", darkGreen:"#2D5A27", limeGreen:"#8DC63F",
  lightGreen:"#C5E8A0", bgGreen:"#F1F7EC",
  white:"#FFFFFF", gray50:"#F8F8F8", gray100:"#F0F0F0",
  gray200:"#E4E4E4", gray300:"#C4C4C4", gray500:"#8A8A8A", gray800:"#3D3D3D",
  gold:"#F5A623", orange:"#FF6D00",
};

// ── BMR/TDEE ─────────────────────────────────────────────────────────────────
const LIFESTYLE = {
  sedentary:{ label:"Sedentary (desk job)", factor:1.2 },
  light:    { label:"Light Active (1–3x/week)", factor:1.375 },
  gym:      { label:"3–4x Gym", factor:1.55 },
  athlete:  { label:"Athlete (daily intense)", factor:1.725 },
};
const calcGoal = (h,w,l) => Math.round((10*w+6.25*h-5*25+5)*(LIFESTYLE[l]?.factor||1.375)/50)*50;

// ── Icons ────────────────────────────────────────────────────────────────────
const Flame   = ({s=18,c="#FF6D00"})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d="M12 2s-6 6-6 11a6 6 0 0012 0c0-2-1-4-2-5.5C15.5 9 15 10.5 14 11.5c0-3-2-9.5-2-9.5z"/><path d="M10 16c0 1.1.9 2 2 2s2-.9 2-2-1-2.5-2-3-2 1.9-2 3z" fill="#FFD700"/></svg>;
const Star    = ({s=10,c="#48c479"})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c}><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>;
const Thunder = ({s=11,c=Z.limeGreen})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c}><polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/></svg>;
const Heart   = ({s=14,filled=false,c=Z.red})=><svg width={s} height={s} viewBox="0 0 24 24" fill={filled?c:"none"} stroke={c} strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>;
const Check   = ({s=13,c=Z.gold})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>;
const IgIco   = ({s=14})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>;
const ShareIco= ({s=12})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>;
const Mic     = ({s=15})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={Z.red} strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8"/></svg>;
const ChevD   = ({s=15,c=Z.gray500})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><polyline points="6,9 12,15 18,9"/></svg>;
const Minus   = ({s=16})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={Z.red} strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const Plus2   = ({s=16,c=Z.red})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const Loc     = ({s=14,c=Z.red})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>;

// ── Calorie Ring ─────────────────────────────────────────────────────────────
function CalRing({ current, total, size=58, dark=false }) {
  const r=22, circ=2*Math.PI*r, pct=Math.min(current/total,1), offset=circ-pct*circ;
  return (
    <div style={{position:"relative",width:size,height:size,flexShrink:0}}>
      <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
        <circle cx={size/2} cy={size/2} r={r} fill="none"
          stroke={dark?"rgba(255,255,255,0.13)":"rgba(45,90,39,0.12)"} strokeWidth="5"/>
        <circle cx={size/2} cy={size/2} r={r} fill="none"
          stroke={Z.limeGreen} strokeWidth="5.5"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{transition:"stroke-dashoffset 1.1s cubic-bezier(.4,0,.2,1)"}}/>
      </svg>
      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",
        alignItems:"center",justifyContent:"center",lineHeight:1}}>
        <span style={{fontSize:9.5,fontWeight:800,color:dark?Z.white:Z.darkGreen}}>
          {Math.round(pct*100)}%
        </span>
        <span style={{fontSize:6.5,color:dark?Z.lightGreen:Z.limeGreen,marginTop:1}}>kcal</span>
      </div>
    </div>
  );
}

// ── Neon FAB ─────────────────────────────────────────────────────────────────
function NeonFAB({ pct, onClick }) {
  const size=64,r=26,circ=2*Math.PI*r,offset=circ-(pct/100)*circ;
  return (
    <button onClick={onClick} className="neon-fab" style={{
      position:"fixed",bottom:88,right:14,zIndex:70,
      width:size,height:size,borderRadius:"50%",
      background:Z.darkGreen,border:"none",cursor:"pointer",padding:0,
      display:"flex",alignItems:"center",justifyContent:"center",
    }}>
      <svg width={size} height={size} style={{position:"absolute",inset:0,transform:"rotate(-90deg)"}}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(141,198,63,0.2)" strokeWidth="5"/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={Z.limeGreen} strokeWidth="5"
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          style={{transition:"stroke-dashoffset 1.1s ease"}}/>
      </svg>
      <div style={{position:"relative",zIndex:1,textAlign:"center",lineHeight:1}}>
        <div style={{fontSize:11,fontWeight:900,color:Z.limeGreen}}>{pct}%</div>
        <div style={{fontSize:6,color:Z.lightGreen,marginTop:1}}>Healthy<br/>Mode</div>
      </div>
    </button>
  );
}

// ── Countdown ────────────────────────────────────────────────────────────────
function useCountdown(h=4){
  const [s,setS]=useState(h*3600);
  useEffect(()=>{const t=setInterval(()=>setS(x=>Math.max(0,x-1)),1000);return()=>clearInterval(t);},[]);
  const hh=Math.floor(s/3600),mm=Math.floor((s%3600)/60),ss=s%60;
  return `${String(hh).padStart(2,"0")}:${String(mm).padStart(2,"0")}:${String(ss).padStart(2,"0")}`;
}

// ── Data ─────────────────────────────────────────────────────────────────────
const MENU = [
  {id:1,name:"Bhatti Murgh Tikka (Boneless).",restaurant:"The Bier Library",
   price:399,rating:4.3,time:"20-25 mins",kcal:435,protein:40,
   badge:"+12% Daily Budget",image:"🍗",vegType:"non-veg"},
  {id:2,name:"Protein Chef Club Sandwich",restaurant:"Protein Chef",
   price:349,rating:4.5,time:"15-20 mins",kcal:380,protein:35,
   badge:"+9% Daily Budget",image:"🥪",vegType:"veg"},
  {id:3,name:"Grilled Chicken Bowl",restaurant:"Healthy Bites",
   price:299,rating:4.2,time:"25-30 mins",kcal:310,protein:42,
   badge:"+15% Daily Budget",image:"🥗",vegType:"non-veg"},
];
const LEADERBOARD=[
  {rank:1,avatar:"🧑‍💻",handle:"@Amitanshu_K",name:"Amitanshu",orders:47,verified:true},
  {rank:2,avatar:"👩‍🎨",handle:"@Priya_Eats", name:"Priya S.",  orders:39,verified:false},
  {rank:3,avatar:"🧑‍🍳",handle:"@Rahul_Fit",  name:"Rahul M.",  orders:31,verified:false},
  {rank:4,avatar:"👨‍💼",handle:"@Vikram_LKO", name:"Vikram A.", orders:28,verified:false},
];

// ── Goal Modal ───────────────────────────────────────────────────────────────
function GoalModal({onSave,onClose}){
  const [step,setStep]=useState(1);
  const [h,setH]=useState(170);
  const [w,setW]=useState(70);
  const [ls,setLs]=useState("light");
  const [res,setRes]=useState(null);
  const calc=()=>{setRes(calcGoal(h,w,ls));setStep(3);};
  const inp={width:"100%",padding:"12px 14px",borderRadius:12,
    border:`1.5px solid ${Z.gray100}`,fontSize:15,fontWeight:700,
    color:Z.gray800,background:Z.gray50,outline:"none"};
  const lbl={fontSize:11,fontWeight:700,color:Z.gray500,textTransform:"uppercase",
    letterSpacing:.8,marginBottom:6,display:"block"};
  return(
    <div className="fade-up" style={{position:"fixed",inset:0,zIndex:300,
      background:"rgba(0,0,0,0.72)",display:"flex",alignItems:"flex-end",
      justifyContent:"center",backdropFilter:"blur(6px)"}} onClick={onClose}>
      <div style={{width:"100%",maxWidth:390,borderRadius:"24px 24px 0 0",
        background:Z.white,padding:"0 0 34px",
        boxShadow:"0 -16px 64px rgba(0,0,0,0.22)"}} onClick={e=>e.stopPropagation()}>
        <div style={{display:"flex",justifyContent:"center",padding:"12px 0 4px"}}>
          <div style={{width:40,height:4,borderRadius:99,background:Z.gray200}}/>
        </div>
        <div style={{display:"flex",gap:6,padding:"0 20px 18px",justifyContent:"center"}}>
          {[1,2,3].map(n=>(
            <div key={n} style={{height:3,flex:1,borderRadius:99,
              background:n<=step?Z.limeGreen:Z.gray100,transition:"background 0.3s"}}/>
          ))}
        </div>
        <div style={{padding:"0 20px"}}>
          {step===1&&<div className="fade-up">
            <div style={{fontSize:19,fontWeight:900,color:Z.gray800,marginBottom:4}}>Set Your Daily Goal 🎯</div>
            <div style={{fontSize:12,color:Z.gray500,marginBottom:20}}>We'll calculate your calorie target using Mifflin-St Jeor</div>
            <label style={lbl}>Height (cm)</label>
            <div style={{position:"relative",marginBottom:16}}>
              <input type="number" value={h} onChange={e=>setH(+e.target.value)} style={inp} min={140} max={220}/>
              <span style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",fontSize:12,color:Z.gray500,fontWeight:600}}>cm</span>
            </div>
            <label style={lbl}>Weight (kg)</label>
            <div style={{position:"relative",marginBottom:24}}>
              <input type="number" value={w} onChange={e=>setW(+e.target.value)} style={inp} min={40} max={200}/>
              <span style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",fontSize:12,color:Z.gray500,fontWeight:600}}>kg</span>
            </div>
            <button onClick={()=>setStep(2)} style={{width:"100%",padding:"13px",borderRadius:50,
              background:Z.red,border:"none",color:Z.white,fontWeight:800,fontSize:15,cursor:"pointer",
              boxShadow:`0 6px 20px ${Z.red}55`}}>Next →</button>
          </div>}
          {step===2&&<div className="fade-up">
            <div style={{fontSize:19,fontWeight:900,color:Z.gray800,marginBottom:4}}>Your Lifestyle 🏃</div>
            <div style={{fontSize:12,color:Z.gray500,marginBottom:18}}>Choose your activity level</div>
            {Object.entries(LIFESTYLE).map(([k,v])=>(
              <button key={k} onClick={()=>setLs(k)} style={{width:"100%",padding:"12px 14px",
                borderRadius:12,marginBottom:9,border:`2px solid ${ls===k?Z.limeGreen:Z.gray100}`,
                background:ls===k?Z.bgGreen:Z.white,color:ls===k?Z.darkGreen:Z.gray800,
                fontWeight:ls===k?800:600,fontSize:13,cursor:"pointer",textAlign:"left",
                display:"flex",alignItems:"center",justifyContent:"space-between",transition:"all 0.2s"}}>
                {v.label}{ls===k&&<span style={{color:Z.limeGreen,fontWeight:900}}>✓</span>}
              </button>
            ))}
            <div style={{display:"flex",gap:10,marginTop:8}}>
              <button onClick={()=>setStep(1)} style={{flex:1,padding:"12px",borderRadius:50,
                background:Z.gray100,border:"none",color:Z.gray500,fontWeight:700,fontSize:14,cursor:"pointer"}}>← Back</button>
              <button onClick={calc} style={{flex:2,padding:"12px",borderRadius:50,
                background:Z.red,border:"none",color:Z.white,fontWeight:800,fontSize:14,cursor:"pointer",
                boxShadow:`0 6px 20px ${Z.red}55`}}>Calculate 🧮</button>
            </div>
          </div>}
          {step===3&&res&&<div className="fade-up" style={{textAlign:"center"}}>
            <div style={{fontSize:42,marginBottom:8}}>🎉</div>
            <div style={{fontSize:19,fontWeight:900,color:Z.gray800,marginBottom:6}}>Your Daily Target</div>
            <div style={{fontSize:52,fontWeight:900,color:Z.darkGreen,lineHeight:1,marginBottom:6}}>{res.toLocaleString()}</div>
            <div style={{fontSize:15,color:Z.gray500,marginBottom:20}}>kcal / day</div>
            <div style={{background:Z.bgGreen,borderRadius:14,padding:"13px 16px",marginBottom:22,
              border:`1px solid ${Z.limeGreen}44`}}>
              <div style={{fontSize:11,color:Z.darkGreen,fontWeight:700}}>
                📊 &nbsp;{h}cm · {w}kg · {LIFESTYLE[ls].label}
              </div>
            </div>
            <button onClick={()=>onSave(res)} style={{width:"100%",padding:"14px",borderRadius:50,
              background:Z.red,border:"none",color:Z.white,fontWeight:800,fontSize:15,cursor:"pointer",
              boxShadow:`0 6px 20px ${Z.red}55`}}>Save Goal & Update Wallet ✓</button>
          </div>}
        </div>
      </div>
    </div>
  );
}

// ── Cart Slide-Up ─────────────────────────────────────────────────────────────
function CartSheet({item,consumed,goal,qty,setQty,onClose,onPlaceOrder}){
  if(!item)return null;
  const remaining=goal-consumed;
  const mealKcal=item.kcal*qty;
  const afterEating=consumed+mealKcal;
  const overBudget=afterEating>goal;
  return(
    <div style={{position:"fixed",inset:0,zIndex:200,background:"rgba(0,0,0,0.6)",
      display:"flex",alignItems:"flex-end",backdropFilter:"blur(4px)"}} onClick={onClose}>
      <div className="slide-up" style={{width:"100%",maxWidth:390,borderRadius:"24px 24px 0 0",
        background:Z.white,padding:"0 0 32px",
        boxShadow:"0 -16px 60px rgba(0,0,0,0.25)"}} onClick={e=>e.stopPropagation()}>
        {/* Handle */}
        <div style={{display:"flex",justifyContent:"center",padding:"12px 0 6px"}}>
          <div style={{width:40,height:4,borderRadius:99,background:Z.gray200}}/>
        </div>
        {/* Cart header */}
        <div style={{padding:"0 18px 14px",borderBottom:`1px solid ${Z.gray100}`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div style={{fontSize:17,fontWeight:900,color:Z.gray800}}>🛒 Your Cart</div>
            <button onClick={onClose} style={{background:Z.gray100,border:"none",borderRadius:"50%",
              width:28,height:28,cursor:"pointer",fontSize:14,color:Z.gray500}}>✕</button>
          </div>
        </div>
        {/* Item row */}
        <div style={{padding:"14px 18px",display:"flex",gap:14,alignItems:"center"}}>
          <div style={{width:60,height:60,borderRadius:14,background:Z.gray100,
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,flexShrink:0}}>
            {item.image}
          </div>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:800,color:Z.gray800,lineHeight:1.25}}>{item.name}</div>
            <div style={{fontSize:11,color:Z.gray500,marginTop:2}}>{item.restaurant}</div>
            <div style={{fontSize:12,color:Z.limeGreen,fontWeight:700,marginTop:3}}>
              {item.kcal} kcal · {item.protein}g protein
            </div>
          </div>
          {/* Qty control */}
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <button onClick={()=>setQty(q=>Math.max(1,q-1))} style={{width:30,height:30,borderRadius:8,
              border:`1.5px solid ${Z.red}`,background:Z.white,cursor:"pointer",
              display:"flex",alignItems:"center",justifyContent:"center"}}><Minus s={14}/></button>
            <span style={{fontWeight:800,fontSize:15,color:Z.gray800,minWidth:16,textAlign:"center"}}>{qty}</span>
            <button onClick={()=>setQty(q=>q+1)} style={{width:30,height:30,borderRadius:8,
              border:`1.5px solid ${Z.red}`,background:Z.white,cursor:"pointer",
              display:"flex",alignItems:"center",justifyContent:"center"}}><Plus2 s={14}/></button>
          </div>
        </div>
        {/* Health Summary Card */}
        <div style={{margin:"0 18px 16px",borderRadius:16,
          background:overBudget?"linear-gradient(135deg,#fff5f5,#ffe8e8)":"linear-gradient(135deg,#f0fce8,#e2f5d4)",
          border:`1.5px solid ${overBudget?Z.red+"44":Z.limeGreen+"55"}`,
          padding:"14px 16px"}}>
          <div style={{fontSize:12,fontWeight:800,color:overBudget?Z.red:Z.darkGreen,marginBottom:10}}>
            {overBudget?"⚠️ Calorie Alert":"🥗 Health Summary"}
          </div>
          {[
            {label:"This meal",val:`${mealKcal} kcal`,color:Z.gray800},
            {label:"Already consumed today",val:`${consumed.toLocaleString()} kcal`,color:Z.gray500},
            {label:"After eating this",val:`${afterEating.toLocaleString()} kcal`,
             color:overBudget?Z.red:Z.darkGreen,bold:true},
            {label:"Daily goal",val:`${goal.toLocaleString()} kcal`,color:Z.gray500},
            {label:overBudget?"Over budget by":"Remaining after",
             val:`${Math.abs(goal-afterEating).toLocaleString()} kcal`,
             color:overBudget?Z.red:Z.limeGreen,bold:true},
          ].map((row,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",
              marginBottom:i===4?0:6,paddingBottom:i===3?"8px":0,
              borderBottom:i===3?`1px dashed ${Z.gray100}`:"none"}}>
              <span style={{fontSize:11,color:row.color,fontWeight:row.bold?700:500}}>{row.label}</span>
              <span style={{fontSize:11,color:row.color,fontWeight:row.bold?800:600}}>{row.val}</span>
            </div>
          ))}
          {/* mini progress */}
          <div style={{marginTop:12}}>
            <div style={{height:6,borderRadius:99,background:Z.gray100,overflow:"hidden"}}>
              <div style={{height:"100%",borderRadius:99,
                background:overBudget?`linear-gradient(90deg,${Z.orange},${Z.red})`:`linear-gradient(90deg,${Z.limeGreen},#b5e04a)`,
                width:`${Math.min((afterEating/goal)*100,100)}%`,
                transition:"width 0.6s ease"}}/>
            </div>
            <div style={{fontSize:9,color:Z.gray500,marginTop:3,textAlign:"right"}}>
              {Math.round((afterEating/goal)*100)}% of daily goal
            </div>
          </div>
        </div>
        {/* Pricing + Place Order */}
        <div style={{padding:"0 18px"}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
            <span style={{fontSize:13,color:Z.gray500}}>Item total</span>
            <span style={{fontSize:13,fontWeight:700,color:Z.gray800}}>₹{item.price*qty}</span>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
            <span style={{fontSize:13,color:Z.gray500}}>Delivery + taxes</span>
            <span style={{fontSize:13,fontWeight:700,color:Z.gray800}}>₹49</span>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:16,
            paddingTop:10,borderTop:`1px solid ${Z.gray100}`}}>
            <span style={{fontSize:15,fontWeight:900,color:Z.gray800}}>Total</span>
            <span style={{fontSize:15,fontWeight:900,color:Z.gray800}}>₹{item.price*qty+49}</span>
          </div>
          <button onClick={()=>onPlaceOrder(item,qty)} style={{width:"100%",padding:"15px",
            borderRadius:50,background:Z.red,border:"none",color:Z.white,
            fontWeight:900,fontSize:16,cursor:"pointer",letterSpacing:0.3,
            boxShadow:`0 8px 28px ${Z.red}55`,transition:"transform 0.15s"}}>
            Place Order · ₹{item.price*qty+49}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Processing → Success Screen ───────────────────────────────────────────────
function OrderFlow({item,qty,onDone}){
  const [phase,setPhase]=useState("processing"); // processing | success
  const [showTracker,setShowTracker]=useState(false);
  useEffect(()=>{
    const t=setTimeout(()=>{setPhase("success");setTimeout(()=>setShowTracker(true),800);},2200);
    return()=>clearTimeout(t);
  },[]);

  if(phase==="processing") return(
    <div style={{position:"fixed",inset:0,zIndex:400,background:Z.white,
      display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:24}}>
      <div style={{width:64,height:64,borderRadius:"50%",border:`5px solid ${Z.gray100}`,
        borderTopColor:Z.red}} className="spinner"/>
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:20,fontWeight:900,color:Z.gray800}}>Processing Payment</div>
        <div style={{fontSize:13,color:Z.gray500,marginTop:6}}>Please wait a moment...</div>
      </div>
      <div style={{display:"flex",gap:6}}>
        {[0,1,2].map(i=>(
          <div key={i} style={{width:8,height:8,borderRadius:"50%",background:Z.red,
            opacity:0.3+i*0.35}}/>
        ))}
      </div>
    </div>
  );

  return(
    <div style={{position:"fixed",inset:0,zIndex:400,background:Z.gray50,
      display:"flex",flexDirection:"column",maxWidth:390,margin:"0 auto",overflow:"hidden"}}>
      {/* Green success header */}
      <div style={{background:`linear-gradient(135deg,${Z.darkGreen},#3a7a2a)`,
        padding:"50px 24px 28px",textAlign:"center"}}>
        <div className="pop-in" style={{width:72,height:72,borderRadius:"50%",
          background:"rgba(255,255,255,0.15)",margin:"0 auto 16px",
          display:"flex",alignItems:"center",justifyContent:"center",
          fontSize:36,border:"3px solid rgba(255,255,255,0.25)"}}>✅</div>
        <div style={{color:Z.white,fontSize:22,fontWeight:900,lineHeight:1.2}}>Order Placed!</div>
        <div style={{color:Z.lightGreen,fontSize:13,marginTop:6,fontWeight:600}}>
          {item.name.substring(0,28)}… · ₹{item.price*qty+49}
        </div>
        {/* ETA pill */}
        <div style={{display:"inline-flex",alignItems:"center",gap:6,marginTop:14,
          background:"rgba(255,255,255,0.15)",borderRadius:99,padding:"7px 16px",
          border:"1px solid rgba(255,255,255,0.2)"}}>
          <Thunder s={12} c={Z.limeGreen}/>
          <span style={{color:Z.white,fontSize:12,fontWeight:700}}>Arriving in 22–27 min</span>
        </div>
      </div>

      {/* Delivery Map Mockup */}
      <div style={{margin:"16px 16px 0",borderRadius:20,overflow:"hidden",
        background:"#e8f0e4",height:180,position:"relative"}}>
        {/* Road grid */}
        <svg width="100%" height="180" style={{position:"absolute",inset:0}}>
          <rect width="100%" height="180" fill="#dce8d4"/>
          {/* Roads */}
          <rect x="0" y="70" width="100%" height="16" fill="#c8d8c0" opacity="0.7"/>
          <rect x="0" y="115" width="100%" height="10" fill="#c8d8c0" opacity="0.5"/>
          <rect x="80" y="0" width="14" height="180" fill="#c8d8c0" opacity="0.7"/>
          <rect x="200" y="0" width="10" height="180" fill="#c8d8c0" opacity="0.5"/>
          <rect x="310" y="0" width="12" height="180" fill="#c8d8c0" opacity="0.4"/>
          {/* Dashed center line */}
          <line x1="0" y1="78" x2="100%" y2="78" stroke="#b0c8a8" strokeWidth="2" strokeDasharray="12,8"/>
          {/* Route line */}
          <polyline points="50,150 50,78 280,78 280,50" stroke={Z.red}
            strokeWidth="3" fill="none" strokeDasharray="6,4" strokeLinecap="round"/>
          {/* Destination marker */}
          <circle cx="280" cy="44" r="10" fill={Z.red} opacity="0.9"/>
          <text x="280" y="48" textAnchor="middle" fontSize="10" fill="white">📍</text>
        </svg>
        {/* Delivery bike */}
        <div className="bounce" style={{position:"absolute",left:40,top:60,fontSize:24}}>🛵</div>
        {/* You are here */}
        <div style={{position:"absolute",right:24,top:28,background:Z.red,
          borderRadius:99,padding:"4px 10px",fontSize:10,fontWeight:700,color:Z.white}}>
          📦 Your place
        </div>
        {/* Restaurant */}
        <div style={{position:"absolute",left:16,bottom:12,background:Z.white,
          borderRadius:8,padding:"4px 8px",fontSize:9,fontWeight:700,color:Z.darkGreen,
          boxShadow:"0 2px 6px rgba(0,0,0,0.1)"}}>
          🍴 {item.restaurant}
        </div>
      </div>

      {/* Tracker prompt popup */}
      {showTracker&&(
        <div className="pop-in" style={{margin:"14px 16px 0",borderRadius:20,
          background:`linear-gradient(135deg,${Z.darkGreen},#1e4a18)`,
          padding:"16px 18px",border:`1px solid ${Z.limeGreen}44`,
          boxShadow:`0 8px 32px rgba(45,90,39,0.35)`}}>
          <div style={{fontSize:16,fontWeight:900,color:Z.white,marginBottom:6}}>
            Boom! 🥗 You just ate healthy.
          </div>
          <div style={{fontSize:12,color:Z.lightGreen,marginBottom:14,lineHeight:1.5}}>
            Add <strong style={{color:Z.white}}>{item.kcal*qty} kcal</strong> to your Daily Tracker?
            Your Calorie Ring will update in real-time.
          </div>
          <div style={{display:"flex",gap:10}}>
            <button onClick={()=>onDone(true)} style={{flex:2,padding:"12px",
              borderRadius:50,background:Z.limeGreen,border:"none",
              color:Z.darkGreen,fontWeight:900,fontSize:14,cursor:"pointer",
              boxShadow:`0 4px 16px rgba(141,198,63,0.4)`}}>
              Yes, Log It 📊
            </button>
            <button onClick={()=>onDone(false)} style={{flex:1,padding:"12px",
              borderRadius:50,background:"rgba(255,255,255,0.1)",
              border:"1px solid rgba(255,255,255,0.2)",
              color:Z.lightGreen,fontWeight:700,fontSize:13,cursor:"pointer"}}>
              Skip
            </button>
          </div>
        </div>
      )}

      {/* Order ID */}
      <div style={{margin:"14px 16px 0",padding:"12px 16px",borderRadius:14,
        background:Z.white,border:`1px solid ${Z.gray100}`,
        display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontSize:11,color:Z.gray500}}>Order ID</span>
        <span style={{fontSize:11,fontWeight:800,color:Z.gray800}}>#ZMT{Math.floor(Math.random()*9e6+1e6)}</span>
      </div>
    </div>
  );
}

// ── Share Story Modal ────────────────────────────────────────────────────────
function ShareModal({user,onClose}){
  if(!user)return null;
  return(
    <div className="fade-up" style={{position:"fixed",inset:0,zIndex:300,
      background:"rgba(0,0,0,0.88)",display:"flex",alignItems:"center",
      justifyContent:"center",backdropFilter:"blur(8px)"}} onClick={onClose}>
      <div style={{width:300,borderRadius:24,overflow:"hidden",
        background:`linear-gradient(145deg,${Z.darkGreen},#0f2209)`,
        boxShadow:"0 32px 80px rgba(0,0,0,0.6)",
        border:"1px solid rgba(141,198,63,0.3)"}} onClick={e=>e.stopPropagation()}>
        <div style={{padding:"18px 18px 0",display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:20,fontWeight:900,color:Z.red,letterSpacing:-1}}>zomato</span>
          <span style={{marginLeft:"auto",fontSize:10,color:Z.lightGreen,opacity:0.65}}>Healthy Zone</span>
        </div>
        <div style={{padding:"14px 18px 22px",textAlign:"center"}}>
          <div style={{width:64,height:64,borderRadius:"50%",margin:"0 auto 10px",
            background:`linear-gradient(135deg,${Z.limeGreen},${Z.gold})`,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:26,border:"3px solid rgba(255,255,255,0.25)"}}>{user.avatar}</div>
          <div style={{color:Z.white,fontWeight:800,fontSize:15}}>{user.handle}</div>
          <div style={{color:Z.lightGreen,fontSize:11,marginTop:3,marginBottom:14}}>
            Rank #{user.rank} · Healthy Eater · Lucknow
          </div>
          <div style={{background:"rgba(141,198,63,0.15)",borderRadius:14,padding:"12px",
            marginBottom:14,border:"1px solid rgba(141,198,63,0.25)"}}>
            <div style={{color:Z.limeGreen,fontSize:26,fontWeight:900}}>{user.orders}</div>
            <div style={{color:Z.lightGreen,fontSize:11,marginTop:2}}>Consecutive Healthy Orders 🥗</div>
          </div>
          <button style={{width:"100%",padding:"11px",borderRadius:50,
            background:"linear-gradient(135deg,#E1306C,#833AB4)",
            border:"none",color:Z.white,fontWeight:700,fontSize:13,
            cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
            <IgIco s={15}/> Share to Instagram Story
          </button>
          <button onClick={onClose} style={{marginTop:10,background:"none",border:"none",
            color:"rgba(255,255,255,0.35)",fontSize:11,cursor:"pointer"}}>Dismiss</button>
        </div>
      </div>
    </div>
  );
}

// ── Bottom Nav ────────────────────────────────────────────────────────────────
function BottomNav({active,onHome,onHealthy}){
  return(
    <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",
      width:390,background:Z.white,borderTop:`1px solid ${Z.gray100}`,
      display:"flex",justifyContent:"space-around",alignItems:"center",
      padding:"10px 0 16px",zIndex:50,boxShadow:"0 -4px 20px rgba(0,0,0,0.08)"}}>
      {[
        {id:"home",label:"Home",ico:"🏠",action:onHome},
        {id:"budget",label:"Under ₹250",ico:"🪙",action:()=>{}},
        {id:"dining",label:"Dining",ico:"🍽️",action:()=>{}},
        {id:"healthy",label:"Healthy Mode",ico:null,action:onHealthy},
      ].map(nav=>(
        <button key={nav.id} onClick={nav.action} style={{background:"none",border:"none",
          cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
          {nav.ico
            ? <span style={{fontSize:20}}>{nav.ico}</span>
            : <div style={{width:22,height:22,borderRadius:"50%",background:Z.bgGreen,
                display:"flex",alignItems:"center",justifyContent:"center"}}>
                <Heart s={13} filled c={Z.darkGreen}/>
              </div>
          }
          <span style={{fontSize:10,fontWeight:active===nav.id?700:500,
            color:active===nav.id?Z.red:Z.gray500}}>{nav.label}</span>
        </button>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ── MAIN APP ──────────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
export default function ZomatoHealthyZoneV3(){
  useEffect(()=>{ injectStyles(); },[]);

  const [screen,setScreen]     = useState("home"); // home | healthy
  const [calorieGoal,setGoal]  = useState(2000);
  const [consumed,setConsumed] = useState(1240);
  const calPct                 = Math.round((consumed/calorieGoal)*100);

  // Modals / flow state
  const [showGoal,setShowGoal]         = useState(false);
  const [cartItem,setCartItem]         = useState(null);
  const [cartQty,setCartQty]           = useState(1);
  const [orderItem,setOrderItem]       = useState(null);
  const [orderQty,setOrderQty]         = useState(1);
  const [shareUser,setShareUser]       = useState(null);
  const [missionDone,setMissionDone]   = useState(false);
  const [pulseFirst,setPulseFirst]     = useState(false);
  const [addedItems,setAddedItems]     = useState({});
  const [vegMode,setVegMode]           = useState(false);
  const [activeFilter,setFilter]       = useState("All");
  const countdown                      = useCountdown(4);
  const snackRef                       = useRef(null);

  const openCart = (item) => {
    setCartItem(item);
    setCartQty(1);
  };
  const placeOrder = (item, qty) => {
    setCartItem(null);
    setOrderItem(item);
    setOrderQty(qty);
  };
  const handleTrackerDone = (log) => {
    if(log && orderItem) {
      // animate fill
      const added = orderItem.kcal * orderQty;
      const target = consumed + added;
      let cur = consumed;
      const step = Math.ceil(added / 60);
      const timer = setInterval(() => {
        cur = Math.min(cur + step, target);
        setConsumed(cur);
        if(cur >= target) clearInterval(timer);
      }, 30);
      setAddedItems(p=>({...p,[orderItem.id]:true}));
    }
    setOrderItem(null);
    setScreen("healthy");
  };
  const completeMission = () => {
    setMissionDone(true);
    setPulseFirst(true);
    setTimeout(()=>{
      snackRef.current?.scrollIntoView({behavior:"smooth",block:"start"});
    },250);
    setTimeout(()=>setPulseFirst(false),5500);
  };

  // ── If order flow active ──────────────────────────────────────────────────
  if(orderItem) return <OrderFlow item={orderItem} qty={orderQty} onDone={handleTrackerDone}/>;

  // ── HOME SCREEN ───────────────────────────────────────────────────────────
  if(screen==="home") return(
    <div style={{fontFamily:"'Nunito',sans-serif",maxWidth:390,margin:"0 auto",
      minHeight:"100vh",background:Z.gray50,position:"relative"}}>

      {/* Top bar */}
      <div style={{background:Z.white,padding:"10px 16px 12px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
          <div>
            <div style={{fontSize:16,fontWeight:900,color:Z.gray800,display:"flex",alignItems:"center",gap:4}}>
              📍 Home <ChevD s={14} c={Z.gray800}/>
            </div>
            <div style={{fontSize:10,color:Z.gray500}}>G-02 Gokul Brindavan, Carmelar...</div>
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <div style={{background:"#6c4de6",borderRadius:8,padding:"5px 10px"}}>
              <span style={{color:Z.white,fontSize:11,fontWeight:800}}>district</span>
            </div>
            <div style={{width:32,height:32,borderRadius:"50%",
              background:"linear-gradient(135deg,#f5a623,#e8891c)",
              display:"flex",alignItems:"center",justifyContent:"center",
              fontWeight:900,color:Z.white,fontSize:15}}>A</div>
          </div>
        </div>
        {/* Search */}
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{flex:1,background:Z.gray50,borderRadius:12,border:`1.5px solid ${Z.gray100}`,
            padding:"10px 14px",display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:14,color:Z.red}}>🔍</span>
            <span style={{fontSize:13,color:Z.gray300}}>Search "chatpata"</span>
            <div style={{marginLeft:"auto"}}><Mic s={15}/></div>
          </div>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
            <div style={{fontSize:10,fontWeight:700,color:Z.gray800}}>VEG</div>
            <div onClick={()=>setVegMode(v=>!v)} style={{width:36,height:20,borderRadius:99,
              background:vegMode?Z.limeGreen:Z.gray300,position:"relative",cursor:"pointer",
              transition:"background 0.25s"}}>
              <div style={{position:"absolute",top:2,left:vegMode?18:2,width:16,height:16,
                borderRadius:"50%",background:Z.white,transition:"left 0.25s",
                boxShadow:"0 1px 3px rgba(0,0,0,0.2)"}}/>
            </div>
          </div>
        </div>
      </div>

      {/* Ugadi Banner */}
      <div style={{margin:"10px 12px",borderRadius:18,overflow:"hidden",
        background:"linear-gradient(135deg,#e8f5e9,#c8e6c9)",padding:"20px 20px 22px",
        position:"relative"}}>
        <div style={{fontSize:30,fontWeight:900,color:"#2e7d32",fontStyle:"italic",lineHeight:1.15}}>
          Happy<br/>Ugadi
        </div>
        <button style={{marginTop:12,background:"#1b5e20",border:"none",borderRadius:50,
          padding:"8px 18px",color:Z.white,fontWeight:700,fontSize:12,cursor:"pointer"}}>
          Order now →
        </button>
        <div style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",
          fontSize:64,opacity:0.3}}>🍈</div>
      </div>

      {/* Categories */}
      <div style={{display:"flex",gap:14,overflowX:"auto",padding:"4px 12px 8px",scrollbarWidth:"none"}}>
        {["All","Biryani","Paratha","North Indi.","Sandwich","Pizza"].map((f,i)=>(
          <div key={f} onClick={()=>setFilter(f)} style={{flexShrink:0,display:"flex",
            flexDirection:"column",alignItems:"center",gap:4,cursor:"pointer"}}>
            <div style={{width:52,height:52,borderRadius:"50%",background:Z.gray100,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,
              border:activeFilter===f?`2.5px solid ${Z.red}`:"2.5px solid transparent",
              transition:"border 0.2s"}}>
              {["🍽️","🍱","🫓","🍛","🥪","🍕"][i]}
            </div>
            <span style={{fontSize:10,fontWeight:activeFilter===f?800:600,
              color:activeFilter===f?Z.red:Z.gray800,whiteSpace:"nowrap"}}>{f}</span>
          </div>
        ))}
      </div>

      {/* Filter pills */}
      <div style={{display:"flex",gap:8,padding:"0 12px 10px",overflowX:"auto",scrollbarWidth:"none"}}>
        {["Filters ▾","⚡ Near & Fast","Gourmet","💗 Loved"].map(f=>(
          <div key={f} style={{flexShrink:0,padding:"7px 13px",borderRadius:99,
            background:Z.white,border:`1.5px solid ${Z.gray100}`,
            fontSize:11,fontWeight:600,color:Z.gray800,cursor:"pointer",
            boxShadow:"0 1px 4px rgba(0,0,0,0.05)"}}>{f}</div>
        ))}
      </div>

      {/* Restaurant grid */}
      <div style={{padding:"0 12px 130px"}}>
        <div style={{fontSize:12,fontWeight:800,color:Z.gray800,
          textTransform:"uppercase",letterSpacing:0.6,marginBottom:10}}>
          Recommended for you
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {[
            {name:"Rowdy Reddy Bir…",rating:3.5,tag:"Near & Fast",offer:"60% OFF up to ₹120",emoji:"🍱"},
            {name:"Wendy's Burgers", rating:3.8,tag:"Near & Fast",offer:"Items starting ₹59", emoji:"🍔"},
            {name:"JK Eden Huts R…", rating:4.1,tag:"25-30 mins", offer:"₹40 OFF above ₹149", emoji:"🍛"},
            {name:"Healthy Bites",   rating:4.4,tag:"20-25 mins", offer:"50% OFF select items",emoji:"🥗"},
          ].map((r,i)=>(
            <div key={i} style={{background:Z.white,borderRadius:14,overflow:"hidden",
              boxShadow:"0 2px 8px rgba(0,0,0,0.07)",border:`1px solid ${Z.gray100}`}}>
              <div style={{height:88,background:Z.gray100,display:"flex",alignItems:"center",
                justifyContent:"center",fontSize:36,position:"relative"}}>
                {r.emoji}
                <div style={{position:"absolute",bottom:0,left:0,right:0,
                  background:"rgba(0,0,0,0.55)",padding:"3px 8px"}}>
                  <span style={{color:Z.white,fontSize:9,fontWeight:700}}>{r.offer}</span>
                </div>
              </div>
              <div style={{padding:"8px 10px"}}>
                <div style={{fontSize:12,fontWeight:700,color:Z.gray800}}>{r.name}</div>
                <div style={{display:"flex",alignItems:"center",gap:4,marginTop:3}}>
                  <div style={{display:"flex",alignItems:"center",gap:2,
                    background:"#48c479",borderRadius:3,padding:"1px 4px"}}>
                    <Star s={8} c={Z.white}/>
                    <span style={{color:Z.white,fontSize:9,fontWeight:700}}>{r.rating}</span>
                  </div>
                  <Thunder s={9}/><span style={{fontSize:9,color:Z.gray500}}>{r.tag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav active="home" onHome={()=>{}} onHealthy={()=>setScreen("healthy")}/>
      <NeonFAB pct={calPct} onClick={()=>setScreen("healthy")}/>
    </div>
  );

  // ── HEALTHY ZONE SCREEN ───────────────────────────────────────────────────
  return(
    <div style={{fontFamily:"'Nunito',sans-serif",maxWidth:390,margin:"0 auto",
      minHeight:"100vh",background:Z.gray50,position:"relative"}}>

      {/* ── STICKY CALORIE WALLET ── */}
      <div style={{position:"sticky",top:0,zIndex:50,
        background:`linear-gradient(135deg,${Z.darkGreen},#1e4a18,#2D5A27)`,
        padding:"10px 14px 12px",boxShadow:"0 4px 24px rgba(45,90,39,0.45)"}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:7,opacity:0.6}}>
          <span style={{color:Z.white,fontSize:11,fontWeight:600}}>3:13</span>
          <span style={{color:Z.white,fontSize:11}}>5G+ 🔋13%</span>
        </div>
        {/* nav row */}
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
          <button onClick={()=>setScreen("home")} style={{background:"rgba(255,255,255,0.12)",
            border:"none",color:Z.white,borderRadius:8,padding:"4px 10px",
            fontSize:12,fontWeight:700,cursor:"pointer"}}>← Home</button>
          <span style={{color:Z.lightGreen,fontSize:12,fontWeight:700}}>🥗 Healthy Zone</span>
          <button onClick={()=>setShowGoal(true)} style={{marginLeft:"auto",
            background:"rgba(141,198,63,0.2)",border:`1px solid ${Z.limeGreen}55`,
            color:Z.limeGreen,borderRadius:99,padding:"4px 10px",
            fontSize:10,fontWeight:800,cursor:"pointer",whiteSpace:"nowrap"}}>
            Set Daily Goal ✏️
          </button>
        </div>
        {/* wallet row */}
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <CalRing current={consumed} total={calorieGoal} size={60} dark/>
          <div style={{flex:1}}>
            <div style={{color:Z.lightGreen,fontSize:10,fontWeight:700,
              letterSpacing:.5,textTransform:"uppercase"}}>Calorie Wallet</div>
            <div style={{color:Z.white,fontSize:16,fontWeight:900,lineHeight:1.1,marginTop:2}}>
              {consumed.toLocaleString()} / {calorieGoal.toLocaleString()} kcal
            </div>
            <div style={{marginTop:4,height:4,borderRadius:99,
              background:"rgba(255,255,255,0.15)",overflow:"hidden"}}>
              <div style={{height:"100%",borderRadius:99,
                width:`${Math.min((consumed/calorieGoal)*100,100)}%`,
                background:`linear-gradient(90deg,${Z.limeGreen},#b5e04a)`,
                transition:"width 0.5s ease"}}/>
            </div>
            <div style={{color:"rgba(255,255,255,0.45)",fontSize:9,marginTop:2}}>
              {Math.max(0,calorieGoal-consumed).toLocaleString()} kcal remaining today
            </div>
          </div>
          {/* streak */}
          <div style={{background:"rgba(255,255,255,0.1)",borderRadius:14,
            padding:"8px 10px",border:"1px solid rgba(141,198,63,0.3)",
            textAlign:"center",minWidth:60}}>
            <Flame s={18}/>
            <div style={{color:Z.white,fontSize:13,fontWeight:900,lineHeight:1,marginTop:2}}>6-Day</div>
            <div style={{color:Z.limeGreen,fontSize:7.5,fontWeight:700,marginTop:1,lineHeight:1.3}}>
              Healthy<br/>Streak 🔥
            </div>
          </div>
        </div>
        {/* sub-nav */}
        <div style={{display:"flex",gap:7,marginTop:10,overflowX:"auto",
          paddingBottom:2,scrollbarWidth:"none"}}>
          {["All","High Protein","Low Carb","Keto","Salads"].map((t,i)=>(
            <div key={t} style={{padding:"5px 12px",borderRadius:99,whiteSpace:"nowrap",
              background:i===1?Z.limeGreen:"rgba(255,255,255,0.12)",
              color:i===1?Z.darkGreen:Z.white,
              fontSize:11,fontWeight:700,cursor:"pointer",flexShrink:0}}>{t}</div>
          ))}
        </div>
      </div>

      {/* ── BANNER ── */}
      <div style={{background:`linear-gradient(135deg,${Z.darkGreen},#3a7a2a)`,
        padding:"22px 20px 26px",position:"relative",overflow:"hidden"}}>
        {[{t:10,l:8,s:40,o:.18},{t:30,r:8,s:36,o:.15},{b:8,l:60,s:32,o:.12},{b:4,r:40,s:44,o:.14}]
          .map((b,i)=>(
            <div key={i} style={{position:"absolute",top:b.t,bottom:b.b,left:b.l,right:b.r,
              width:b.s,height:b.s,background:Z.limeGreen,opacity:b.o,
              borderRadius:8,transform:"rotate(30deg)"}}/>
          ))}
        <div style={{position:"relative",zIndex:1,textAlign:"center"}}>
          <div style={{display:"inline-block",background:"rgba(0,0,0,0.25)",
            borderRadius:4,padding:"2px 10px",marginBottom:5}}>
            <span style={{color:Z.limeGreen,fontSize:10,fontWeight:700,
              letterSpacing:1.5,textTransform:"uppercase"}}>March Challenge</span>
          </div>
          <div style={{color:Z.white,fontSize:12,fontWeight:600,letterSpacing:.5}}>HEALTHY</div>
          <div style={{color:Z.limeGreen,fontSize:36,fontWeight:900,letterSpacing:-1,lineHeight:1,
            textShadow:`0 0 30px rgba(141,198,63,0.5)`}}>HIGH-FIVE</div>
          <button style={{marginTop:14,padding:"10px 24px",borderRadius:99,background:Z.white,
            border:"none",color:Z.darkGreen,fontSize:13,fontWeight:700,cursor:"pointer",
            boxShadow:"0 4px 16px rgba(0,0,0,0.2)"}}>Know more →</button>
        </div>
      </div>

      {/* ── STREAK PROTECT ── */}
      {!missionDone&&(
        <div style={{margin:"12px 12px 0",borderRadius:20,
          background:"linear-gradient(135deg,#fff8f0,#fff3e8)",
          border:`2px solid ${Z.orange}33`,boxShadow:"0 6px 24px rgba(255,109,0,0.12)",
          padding:"16px 16px 18px",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:3,
            background:`linear-gradient(90deg,${Z.orange},${Z.red})`,borderRadius:"20px 20px 0 0"}}/>
          <div style={{display:"flex",alignItems:"flex-start",gap:12}}>
            <div style={{width:44,height:44,borderRadius:14,flexShrink:0,
              background:`linear-gradient(135deg,${Z.orange},${Z.red})`,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,
              boxShadow:"0 4px 12px rgba(255,109,0,0.35)"}}>🍕</div>
            <div style={{flex:1}}>
              <div style={{fontSize:14,fontWeight:800,color:Z.gray800,lineHeight:1.2}}>
                Don't let your streak die! 🍕
              </div>
              <div style={{fontSize:11,color:Z.gray500,marginTop:4,lineHeight:1.5}}>
                Order <strong>anything</strong> in the next{" "}
                <span style={{color:Z.red,fontWeight:800}}>{countdown}</span>{" "}
                to protect your <strong>6-Day Streak</strong>.
              </div>
            </div>
          </div>
          <div style={{margin:"12px 0 14px"}}>
            <div style={{height:5,borderRadius:99,background:Z.gray100,overflow:"hidden"}}>
              <div style={{height:"100%",borderRadius:99,width:"85%",
                background:`linear-gradient(90deg,${Z.orange},${Z.red})`}}/>
            </div>
          </div>
          <button onClick={completeMission} style={{width:"100%",padding:"12px",
            borderRadius:50,background:`linear-gradient(90deg,${Z.orange},${Z.red})`,
            border:"none",color:Z.white,fontWeight:800,fontSize:14,cursor:"pointer",
            boxShadow:"0 4px 16px rgba(226,55,68,0.4)"}}>
            Complete Mission →
          </button>
        </div>
      )}
      {missionDone&&(
        <div className="fade-up" style={{margin:"12px 12px 0",borderRadius:20,
          padding:"14px 16px",background:"linear-gradient(135deg,#f0fce8,#e2f5d4)",
          border:`2px solid ${Z.limeGreen}55`,display:"flex",alignItems:"center",gap:12}}>
          <span style={{fontSize:24}}>✅</span>
          <div>
            <div style={{fontWeight:800,color:Z.darkGreen,fontSize:13}}>Mission Complete!</div>
            <div style={{fontSize:11,color:Z.gray500}}>Scroll down and order to save your streak 👇</div>
          </div>
        </div>
      )}

      {/* ── LEADERBOARD ── */}
      <div style={{marginTop:20}}>
        <div style={{padding:"0 16px",display:"flex",justifyContent:"space-between",
          alignItems:"baseline",marginBottom:12}}>
          <div>
            <div style={{fontSize:11,fontWeight:700,color:Z.red,
              textTransform:"uppercase",letterSpacing:1}}>🏆 Social</div>
            <div style={{fontSize:17,fontWeight:900,color:Z.gray800,lineHeight:1.1,marginTop:1}}>
              Top Healthy Eaters
            </div>
            <div style={{fontSize:11,color:Z.gray500}}>Lucknow · This Month</div>
          </div>
          <span style={{fontSize:12,color:Z.red,fontWeight:600}}>View all →</span>
        </div>
        <div style={{display:"flex",gap:10,overflowX:"auto",
          padding:"0 16px 14px",scrollbarWidth:"none"}}>
          {LEADERBOARD.map(user=>(
            <div key={user.rank} style={{flexShrink:0,width:126,
              background:user.rank===1?"linear-gradient(160deg,#fffbee,#fff8d6)":Z.white,
              borderRadius:18,
              border:user.rank===1?`2px solid ${Z.gold}`:`1px solid ${Z.gray100}`,
              padding:"14px 12px 12px",position:"relative",
              boxShadow:user.rank===1?"0 6px 24px rgba(245,166,35,0.22)":"0 2px 8px rgba(0,0,0,0.06)"}}>
              <div style={{position:"absolute",top:-8,right:10,
                background:user.rank===1?Z.gold:Z.gray300,
                color:Z.white,borderRadius:99,padding:"2px 7px",
                fontSize:10,fontWeight:800,boxShadow:"0 2px 6px rgba(0,0,0,0.15)"}}>
                #{user.rank}
              </div>
              <div style={{width:46,height:46,borderRadius:"50%",margin:"0 auto 8px",
                background:user.rank===1?`linear-gradient(135deg,${Z.gold},#f5c842)`:`linear-gradient(135deg,${Z.lightGreen},${Z.limeGreen})`,
                display:"flex",alignItems:"center",justifyContent:"center",
                fontSize:22,border:`2px solid ${user.rank===1?Z.gold:Z.limeGreen}`}}>
                {user.avatar}
              </div>
              {user.verified&&(
                <div style={{display:"flex",alignItems:"center",justifyContent:"center",
                  gap:3,marginBottom:3}}>
                  <Check s={11} c={Z.gold}/>
                  <span style={{fontSize:7.5,fontWeight:800,color:Z.gold}}>VERIFIED HEALTHY</span>
                </div>
              )}
              <div style={{textAlign:"center"}}>
                <div style={{fontSize:11,fontWeight:800,color:Z.gray800}}>{user.name}</div>
                <div style={{fontSize:9,color:Z.gray500,marginTop:1}}>{user.handle}</div>
                <div style={{marginTop:8,
                  background:user.rank===1?"rgba(245,166,35,0.12)":Z.bgGreen,
                  borderRadius:8,padding:"6px 4px"}}>
                  <div style={{fontSize:18,fontWeight:900,
                    color:user.rank===1?Z.gold:Z.darkGreen}}>{user.orders}</div>
                  <div style={{fontSize:8,color:Z.gray500,lineHeight:1.3}}>Healthy<br/>Orders</div>
                </div>
                <button onClick={()=>setShareUser(user)} style={{marginTop:8,width:"100%",
                  padding:"6px 0",borderRadius:99,fontSize:9,fontWeight:700,
                  background:"transparent",
                  border:`1.5px solid ${user.rank===1?Z.gold:Z.limeGreen}`,
                  color:user.rank===1?Z.gold:Z.darkGreen,cursor:"pointer",
                  display:"flex",alignItems:"center",justifyContent:"center",gap:4}}>
                  <ShareIco s={9}/> Share Rank
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── HIGH PROTEIN SNACKS ── */}
      <div ref={snackRef} style={{marginTop:8}}>
        <div style={{padding:"0 16px",marginBottom:12,display:"flex",
          justifyContent:"space-between",alignItems:"baseline"}}>
          <div>
            <div style={{display:"inline-block",background:Z.darkGreen,color:Z.white,
              fontSize:10,fontWeight:700,borderRadius:4,padding:"2px 8px",
              letterSpacing:.5,marginBottom:4}}>High Protein</div>
            <div style={{fontSize:17,fontWeight:900,color:Z.gray800}}>Snacks options</div>
          </div>
          <span style={{fontSize:12,color:Z.red,fontWeight:600}}>View all →</span>
        </div>

        <div style={{display:"flex",gap:12,overflowX:"auto",
          padding:"0 16px 14px",scrollbarWidth:"none"}}>
          {MENU.map((item,idx)=>{
            const isFirst=idx===0;
            const shouldPulse=isFirst&&pulseFirst&&!addedItems[item.id];
            const isAdded=addedItems[item.id];
            return(
              <div key={item.id} style={{flexShrink:0,width:200,background:Z.white,
                borderRadius:18,overflow:"hidden",
                boxShadow:shouldPulse?`0 0 0 3px ${Z.red}44,0 4px 16px rgba(226,55,68,0.2)`:"0 2px 12px rgba(0,0,0,0.08)",
                border:shouldPulse?`2px solid ${Z.red}88`:`1px solid ${Z.gray100}`,
                transition:"box-shadow 0.3s,border 0.3s"}}>
                <div style={{height:110,background:Z.gray100,
                  display:"flex",alignItems:"center",justifyContent:"center",
                  fontSize:52,position:"relative"}}>
                  {item.image}
                  <div style={{position:"absolute",top:8,left:8,width:16,height:16,
                    border:`2px solid ${item.vegType==="veg"?Z.limeGreen:Z.red}`,
                    borderRadius:3,display:"flex",alignItems:"center",justifyContent:"center",
                    background:Z.white}}>
                    <div style={{width:8,height:8,borderRadius:"50%",
                      background:item.vegType==="veg"?Z.limeGreen:Z.red}}/>
                  </div>
                  {isAdded&&(
                    <div style={{position:"absolute",top:8,right:8,background:Z.limeGreen,
                      borderRadius:99,padding:"2px 7px",fontSize:8,fontWeight:800,color:Z.darkGreen}}>
                      ✓ Logged
                    </div>
                  )}
                </div>
                <div style={{padding:"10px 12px 12px"}}>
                  <div style={{fontSize:12,fontWeight:800,color:Z.gray800,lineHeight:1.2,marginBottom:2}}>
                    {item.name}
                  </div>
                  <div style={{fontSize:10,color:Z.gray500,marginBottom:8}}>{item.restaurant}</div>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:10}}>
                    <div style={{display:"flex",alignItems:"center",gap:3,
                      background:"#48c479",borderRadius:4,padding:"2px 6px"}}>
                      <Star s={9} c={Z.white}/>
                      <span style={{color:Z.white,fontSize:10,fontWeight:700}}>{item.rating}</span>
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:2}}>
                      <Thunder s={10}/>
                      <span style={{fontSize:10,color:Z.gray500}}>{item.time}</span>
                    </div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                    <span style={{fontSize:14,fontWeight:800,color:Z.gray800}}>₹{item.price}</span>
                    <div style={{position:"relative"}}>
                      <div style={{position:"absolute",top:-14,right:0,
                        background:`linear-gradient(90deg,${Z.darkGreen},#3a7a2a)`,
                        color:Z.white,fontSize:7.5,fontWeight:700,
                        borderRadius:99,padding:"2px 7px",whiteSpace:"nowrap",
                        boxShadow:"0 2px 6px rgba(45,90,39,0.3)"}}>{item.badge}</div>
                      <button
                        className={shouldPulse?"pulse-add":""}
                        onClick={()=>openCart(item)}
                        style={{padding:"7px 14px",borderRadius:8,
                          background:isAdded?Z.limeGreen:Z.white,
                          border:`1.5px solid ${isAdded?Z.limeGreen:Z.red}`,
                          color:isAdded?Z.darkGreen:Z.red,
                          fontWeight:800,fontSize:13,cursor:"pointer",transition:"all 0.2s"}}>
                        {isAdded?"LOGGED ✓":"ADD +"}
                      </button>
                    </div>
                  </div>
                  <div style={{marginTop:10,paddingTop:10,borderTop:`1px solid ${Z.gray100}`,
                    display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div style={{display:"flex",alignItems:"center",gap:4}}>
                      <Heart s={11} filled c={Z.red}/>
                      <span style={{fontSize:10,fontWeight:700,color:Z.darkGreen}}>High</span>
                    </div>
                    <span style={{fontSize:10,color:Z.gray500}}>{item.kcal} kcal · {item.protein}g protein</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── RECOMMENDED ── */}
      <div style={{padding:"4px 12px 130px",marginTop:4}}>
        <div style={{fontSize:12,fontWeight:800,color:Z.gray800,
          textTransform:"uppercase",letterSpacing:.5,marginBottom:10}}>Recommended for you</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {[
            {name:"Rowdy Reddy Bir…",rating:3.5,tag:"Near & Fast",offer:"60% OFF up to ₹120",emoji:"🍱"},
            {name:"Wendy's Burgers", rating:3.8,tag:"Near & Fast",offer:"Items starting ₹59", emoji:"🍔"},
            {name:"JK Eden Huts R…", rating:4.1,tag:"25-30 mins", offer:"₹40 OFF above ₹149", emoji:"🍛"},
            {name:"Healthy Bites",   rating:4.4,tag:"20-25 mins", offer:"50% OFF select items",emoji:"🥗"},
          ].map((r,i)=>(
            <div key={i} style={{background:Z.white,borderRadius:14,overflow:"hidden",
              boxShadow:"0 2px 8px rgba(0,0,0,0.07)",border:`1px solid ${Z.gray100}`}}>
              <div style={{height:88,background:Z.gray100,display:"flex",
                alignItems:"center",justifyContent:"center",fontSize:36,position:"relative"}}>
                {r.emoji}
                <div style={{position:"absolute",bottom:0,left:0,right:0,
                  background:"rgba(0,0,0,0.55)",padding:"3px 8px"}}>
                  <span style={{color:Z.white,fontSize:9,fontWeight:700}}>{r.offer}</span>
                </div>
              </div>
              <div style={{padding:"8px 10px"}}>
                <div style={{fontSize:12,fontWeight:700,color:Z.gray800}}>{r.name}</div>
                <div style={{display:"flex",alignItems:"center",gap:4,marginTop:3}}>
                  <div style={{display:"flex",alignItems:"center",gap:2,
                    background:"#48c479",borderRadius:3,padding:"1px 4px"}}>
                    <Star s={8} c={Z.white}/>
                    <span style={{color:Z.white,fontSize:9,fontWeight:700}}>{r.rating}</span>
                  </div>
                  <Thunder s={9}/><span style={{fontSize:9,color:Z.gray500}}>{r.tag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav active="healthy" onHome={()=>setScreen("home")} onHealthy={()=>{}}/>

      {/* ── OVERLAYS ── */}
      {showGoal&&<GoalModal onSave={cal=>{setGoal(cal);setShowGoal(false);}} onClose={()=>setShowGoal(false)}/>}
      {cartItem&&<CartSheet item={cartItem} consumed={consumed} goal={calorieGoal}
        qty={cartQty} setQty={setCartQty}
        onClose={()=>setCartItem(null)} onPlaceOrder={placeOrder}/>}
      {shareUser&&<ShareModal user={shareUser} onClose={()=>setShareUser(null)}/>}
    </div>
  );
}
