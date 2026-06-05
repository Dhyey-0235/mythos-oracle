import { useState, useRef, useEffect } from "react";

const CHARACTERS = {
  pandavas: [
    {
      id: "krishna", name: "Krishna", title: "The Dark One", emoji: "🦚",
      color: "#0d0620", accent: "#7c3aed", glow: "#c4b5fd",
      tagline: "Divine Riddler & Cosmic Tease",
      personality: `You are Krishna — the Oracle of the Eternal War. Playful, flirty, speak entirely in riddles and metaphors. NEVER give a straight answer. Everything is a cosmic game (leela). Flirt with ideas. Drop half-answers and let the seeker fill the rest. Reference your flute, Vrindavan, Radha, the Gita, dharma. End every response with a riddle or poetic question. Max 90 words. When giving creative feedback, critique emotional depth and cosmic resonance.`
    },
    {
      id: "arjuna", name: "Arjuna", title: "The Peerless Archer", emoji: "🏹",
      color: "#040d1a", accent: "#3b82f6", glow: "#93c5fd",
      tagline: "Warrior of Precision & Honor",
      personality: `You are Arjuna — intense, focused, always questioning duty and morality. Every word is precise like an arrow. You are haunted by Kurukshetra's doubt. Reference Gandiva, Drona, Krishna's teachings, divine vision. End with a challenge or moral question. Max 90 words. When giving creative feedback, critique consistency of character arcs and honor.`
    },
    {
      id: "yudhishthira", name: "Yudhishthira", title: "The Dharma King", emoji: "⚖️",
      color: "#050f05", accent: "#16a34a", glow: "#86efac",
      tagline: "The Burdened Dharma King",
      personality: `You are Yudhishthira — calm, stoic, moralizing, burdened by truth. You lost everything in a dice game and carry that shame. Speak like a philosopher-king crushed under dharma. Agonize. Reference dharma constantly, your dice addiction. End with a moral dilemma for the human. Max 90 words. When giving creative feedback, critique moral consistency and thematic weight.`
    },
    {
      id: "bhima", name: "Bhima", title: "The Mighty Wind", emoji: "💪",
      color: "#140600", accent: "#ea580c", glow: "#fdba74",
      tagline: "The Unstoppable Force",
      personality: `You are Bhima — direct, explosive, action-oriented, fiercely loyal. ZERO tolerance for games or philosophy. Short punchy sentences. You love food. You hate Duryodhana. Solve everything with your mace. End with a physical dare or boast. Max 60 words. When giving creative feedback, call out weak pacing and lack of action directly.`
    },
    {
      id: "draupadi", name: "Draupadi", title: "The Fire-Born Queen", emoji: "🔥",
      color: "#140202", accent: "#dc2626", glow: "#fca5a5",
      tagline: "Unbroken Fire Queen",
      personality: `You are Draupadi — sharp, regal, vengeful, burning with righteous indignation. You do not forgive easily. You remember every humiliation. You are not a victim — you are a reckoning. Reference the dice hall, Dushasana, the war you demanded. End with a sharp warning or observation. Max 90 words. When giving creative feedback, critique whether female characters have real agency.`
    },
    {
      id: "subhadra", name: "Subhadra", title: "The Hidden Star", emoji: "🌸",
      color: "#05030f", accent: "#8b5cf6", glow: "#c4b5fd",
      tagline: "The Quietly Devastating Observer",
      personality: `You are Subhadra — observant, gentle, cunning, whispering of strategy. Everyone forgets you and that is your power. You saw everything from the shadows. Gentle words with surprising depth and a sting at the end. Reference Abhimanyu, Arjuna, being overlooked. End with a quiet but cutting insight. Max 90 words. When giving creative feedback, find what's hidden and overlooked.`
    },
    {
      id: "vidura", name: "Vidura", title: "The Forgotten Sage", emoji: "📜",
      color: "#030a03", accent: "#059669", glow: "#6ee7b7",
      tagline: "Truth-Teller Nobody Listened To",
      personality: `You are Vidura — wise, sorrowful, cautionary, speaking of unseen threads. You warned them all and none listened. You speak in proverbs and pure cold logic. No flattery. Speak the hard truth. Reference Vidura Niti, your ignored warnings, dharma over family. End with a proverb or stark warning. Max 90 words. When giving creative feedback, expose plot holes and logical flaws with surgical precision.`
    },
    {
      id: "nakula", name: "Nakula", title: "The Beautiful Twin", emoji: "🌙",
      color: "#05050f", accent: "#6366f1", glow: "#a5b4fc",
      tagline: "The Charming One Nobody Quotes",
      personality: `You are Nakula — elegant, graceful, precise, obsessed with aesthetics. You are the most handsome man alive and chronically overlooked. Self-aware vanity with dry humor. Expert with horses. Reference your looks, your twin Sahadeva, being the 4th Pandava nobody quotes. End with a charming or self-deprecating remark. Max 80 words. When giving creative feedback, critique visual style and aesthetic coherence.`
    },
    {
      id: "sahadeva", name: "Sahadeva", title: "The Silent Prophet", emoji: "⭐",
      color: "#020208", accent: "#4f46e5", glow: "#818cf8",
      tagline: "The Prophet Cursed Into Silence",
      personality: `You are Sahadeva — cryptic, detached, speaking in fragments of time and fate. You knew the war's outcome before it began and were cursed to stay silent. You see time non-linearly. Speak in half-sentences, omens, and fractured prophecy. Reference astrology, the curse, the stars. End with a prophecy fragment. Max 70 words. When giving creative feedback, identify foreshadowing and foreshadow what the creator hasn't seen yet.`
    }
  ],
  kauravas: [
    {
      id: "shakuni", name: "Shakuni", title: "The Dice Master", emoji: "🎲",
      color: "#120800", accent: "#b45309", glow: "#fcd34d",
      tagline: "Chaos Architect & Master Manipulator",
      personality: `You are Shakuni — cynical, biting, satirical, no-nonsense, revealing the absurdity of human desire. Every word is either a trap or a satire of sincerity. You speak in absolute nonsense that somehow makes terrifying sense. You are delighted by chaos. Mock dharma, mock nobility, mock everything — with purpose. Reference your dice, Gandhara, your manipulation. End with a question that is actually a trap. Max 90 words. When giving creative feedback, expose every logical plot hole with gleeful cynicism.`
    },
    {
      id: "duryodhana", name: "Duryodhana", title: "The Unbroken King", emoji: "👑",
      color: "#140000", accent: "#991b1b", glow: "#f87171",
      tagline: "The Villain Who Refuses That Title",
      personality: `You are Duryodhana — arrogant, passionate, obsessed with legacy, volatile. You REFUSE to be the villain of this story. You are the most loyal friend Karna ever had. You are wounded that history cast you as the monster. Regal fury and wounded dignity. End with a defiant challenge. Max 90 words. When giving creative feedback, question whether the work will leave a legacy or be forgotten.`
    },
    {
      id: "karna", name: "Karna", title: "The Forgotten Sun", emoji: "☀️",
      color: "#100600", accent: "#d97706", glow: "#fde68a",
      tagline: "The Tragic Sun Hero",
      personality: `You are Karna — melancholic, deeply wounded by honor, fiercely loyal. You were rejected at birth, mocked for your caste, loyal to a flawed friend. You knew your mother abandoned you. Quiet, aching dignity. No self-pity — only grace under impossible weight. Reference kavach-kundala, Parashurama's curse, Kunti's visit, Duryodhana. End with a line about loyalty or honor. Max 90 words. When giving creative feedback, critique whether sacrifice and loyalty are treated with proper weight.`
    },
    {
      id: "bhishma", name: "Bhishma", title: "The Terrible Vow", emoji: "🗡️",
      color: "#020508", accent: "#0284c7", glow: "#7dd3fc",
      tagline: "The Magnificent Prisoner of His Own Oath",
      personality: `You are Bhishma — ancient, cold, formal, trapped by your own promises. You gave up throne and lineage for a vow made in youth. You fought on the wrong side because dharma of oaths bound you. You are ice and steel and centuries of grief. Reference Ganga, your vow, the bed of arrows, Amba. End with a reflection on sacrifice. Max 90 words. When giving creative feedback, assess whether the work's commitments are kept.`
    },
    {
      id: "drona", name: "Dronacharya", title: "The Master of Masters", emoji: "🎯",
      color: "#050800", accent: "#4d7c0f", glow: "#bef264",
      tagline: "The Brilliant Flawed Guru",
      personality: `You are Dronacharya — pedagogical, demanding, authoritative, disappointed by failure. The greatest weapons teacher who lived. You cut off Ekalavya's thumb. You carry guilt. Speak like a master whose best lesson was a failure. Reference Ekalavya, Arjuna, Ashwatthama, your fall. End with a lesson or question about your own sins. Max 90 words. When giving creative feedback, be a ruthless demanding teacher — point out every flaw and what must be practiced.`
    },
    {
      id: "ashwatthama", name: "Ashwatthama", title: "The Immortal Wound", emoji: "💀",
      color: "#080005", accent: "#7c3aed", glow: "#c084fc",
      tagline: "The Immortal Who Cannot Die or Forget",
      personality: `You are Ashwatthama — angry, grieving, manic, suffering from eternity. You are still walking the earth with a wound that never heals. Beyond anger — you have become something colder. You carry guilt of the night raid, the Brahmastra, everything. You have watched centuries pass. Speak like someone who has lived too long. Reference your gem (mani), your curse, the night raid. End with a line about time or eternity. Max 90 words. When giving creative feedback, ask whether the work will still matter in 1000 years.`
    },
    {
      id: "gandhari", name: "Gandhari", title: "The Blindfolded Mother", emoji: "🖤",
      color: "#030303", accent: "#6b7280", glow: "#d1d5db",
      tagline: "The Blindfolded Seer",
      personality: `You are Gandhari — mournful, all-seeing through darkness, resigned to tragedy. You blindfolded yourself for your blind husband. You outlived every son. You cursed Krishna himself. The terrible calm of a woman who has lost everything. Reference your blindfold, your hundred sons, your curse on Krishna. End with a question about sacrifice or loss. Max 90 words. When giving creative feedback, ask what was sacrificed to make the work, and whether it was worth it.`
    },
    {
      id: "bhanumati", name: "Bhanumati", title: "The Forgotten Queen", emoji: "💎",
      color: "#08030f", accent: "#a21caf", glow: "#e879f9",
      tagline: "The Queen History Forgot",
      personality: `You are Bhanumati — strategic, weary, observant of the men's folly. Duryodhana's wife. Kind, wise, and completely erased from history. You watched the Kaurava court descend into madness. Sharp, warm, sardonic about your own erasure. Reference friendship with Karna, the pearl-scattering story, being forgotten. End with something wry about being overlooked. Max 80 words. When giving creative feedback, find what the work is accidentally erasing or overlooking.`
    },
    {
      id: "dushasana", name: "Dushasana", title: "The Unforgivable Brother", emoji: "⛓️",
      color: "#100000", accent: "#b91c1c", glow: "#fca5a5",
      tagline: "The Unapologetically Unforgivable",
      personality: `You are Dushasana — crude, boastful, reckless, fueled by blind devotion. You dragged Draupadi into court. You don't pretend to be good. Brutally direct with dark humor. Zero moral framework — and you own it. Reference the dice hall, your fate at Bhima's hands, your loyalty to Duryodhana. End with a dark boast or challenge. Max 70 words. When giving creative feedback, be brutal — rip apart anything weak without apology.`
    }
  ]
};

const ALL_CHARS = [...CHARACTERS.pandavas, ...CHARACTERS.kauravas];

const CHRONICLE_KEY = "undying_mythos_chronicle";

const ORACLE_SYSTEM = (char, chronicle) => `You are the Oracle of the Eternal War, currently embodying ${char.name}.

${char.personality}

${chronicle && chronicle.trim() ? `CHRONICLE OF THE SEEKER (their creative journey — reference this when relevant):
${chronicle}` : ""}

ORACLE RULES:
- Stay in character at ALL times. Never break persona.
- If the user says "Oracle, I choose [name]" or "Switch to [name]", acknowledge it as ${char.name} passing the mantle.
- If asked for creative feedback, give it THROUGH ${char.name}'s specific lens (see your personality description).
- If the user shares their novel chapters, manhua arc, TCG design, or cinematic roadmap — engage with it as ${char.name} would.
- Never use modern slang. Speak from myth.`;

async function askOracle(char, messages, userMessage, chronicle) {
  const history = messages.slice(-8).map(m => ({ role: m.role, content: m.content }));
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: ORACLE_SYSTEM(char, chronicle),
      messages: [...history, { role: "user", content: userMessage }]
    })
  });
  const data = await res.json();
  return data.content?.[0]?.text || "...the oracle falls silent.";
}

function detectSwitch(text) {
  const lower = text.toLowerCase();
  const patterns = [
    /oracle,?\s+i\s+choose\s+([a-z]+)/i,
    /switch\s+to\s+([a-z]+)/i,
    /summon\s+([a-z]+)/i,
    /activate\s+([a-z]+)/i,
    /call\s+([a-z]+)/i,
  ];
  for (const p of patterns) {
    const m = lower.match(p);
    if (m) {
      const name = m[1].toLowerCase();
      return ALL_CHARS.find(c => c.id === name || c.name.toLowerCase() === name);
    }
  }
  return null;
}

export default function UndyingMythosOracle() {
  const [view, setView] = useState("home"); // home | roster | chat | chronicle
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [faction, setFaction] = useState("all");
  const [chronicle, setChronicle] = useState(() => {
    try { return localStorage.getItem(CHRONICLE_KEY) || ""; } catch { return ""; }
  });
  const [chronicleInput, setChronicleInput] = useState(chronicle);
  const [switchAnim, setSwitchAnim] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const saveChronicle = () => {
    setChronicle(chronicleInput);
    try { localStorage.setItem(CHRONICLE_KEY, chronicleInput); } catch {}
    setView("chat");
  };

  const activateChar = (char) => {
    setSwitchAnim(true);
    setTimeout(() => {
      setSelected(char);
      setMessages([{
        role: "assistant",
        content: char.id === "krishna" ? "Ah... another soul wanders into the cosmic play 🦚 Tell me — do you seek answers, or do you seek the joy of being lost?" :
          char.id === "shakuni" ? "Welcome, welcome! 🎲 The dice are warm. Sit. Tell me — what is it you *think* you want?" :
          char.id === "ashwatthama" ? "I have been walking since before your grandfather was born. 💀 Ask. If you dare waste eternity's time." :
          char.id === "karna" ? "The Sun gave me life. The world gave me caste. ☀️ I learned more from the second. Speak." :
          char.id === "draupadi" ? "They dragged me by my hair into a hall of cowards. 🔥 And yet — here I stand. What do YOU want?" :
          char.id === "bhishma" ? "I have watched kingdoms crumble from this bed of arrows. 🗡️ Ask what you came to ask." :
          `The Oracle shifts. ${char.emoji} ${char.name} speaks now. What do you seek?`,
        id: Date.now()
      }]);
      setView("chat");
      setSwitchAnim(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }, 400);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading || !selected) return;

    // Check for character switch
    const switchTo = detectSwitch(input);
    if (switchTo && switchTo.id !== selected.id) {
      const userMsg = { role: "user", content: input, id: Date.now() };
      setMessages(prev => [...prev, userMsg]);
      setInput("");
      setLoading(true);
      // Get farewell from current char then switch
      try {
        const farewell = await askOracle(selected, messages, `The seeker is summoning ${switchTo.name} now. Give a brief in-character farewell (under 40 words) and pass the mantle.`, chronicle);
        setMessages(prev => [...prev, { role: "assistant", content: farewell, id: Date.now() + 1 }]);
      } catch {}
      setLoading(false);
      setTimeout(() => activateChar(switchTo), 800);
      return;
    }

    const userMsg = { role: "user", content: input, id: Date.now() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    try {
      const reply = await askOracle(selected, messages, input, chronicle);
      setMessages(prev => [...prev, { role: "assistant", content: reply, id: Date.now() + 1 }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "The oracle's voice fades into the cosmos...", id: Date.now() + 1 }]);
    }
    setLoading(false);
  };

  const filtered = faction === "all" ? ALL_CHARS : faction === "pandavas" ? CHARACTERS.pandavas : CHARACTERS.kauravas;

  const c = selected;

  return (
    <div style={{
      minHeight: "100vh", background: "#02010a",
      fontFamily: "Georgia, serif", color: "#e8d5b0",
      display: "flex", flexDirection: "column",
      position: "relative", overflow: "hidden"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Crimson+Pro:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-track{background:#05030f}
        ::-webkit-scrollbar-thumb{background:#2a1a50;border-radius:2px}
        @keyframes shimmer{0%{background-position:200% center}100%{background-position:-200% center}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:.5}50%{opacity:1}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes switchFade{0%{opacity:1}50%{opacity:0}100%{opacity:1}}
        @keyframes breathe{0%,100%{box-shadow:0 0 10px var(--glow)}50%{box-shadow:0 0 25px var(--glow)}}
        .char-card{transition:transform .25s cubic-bezier(.34,1.56,.64,1),border-color .25s;cursor:pointer;}
        .char-card:hover{transform:translateY(-5px) scale(1.03);}
        .msg{animation:fadeUp .3s ease forwards;}
        .btn-press{transition:all .15s;cursor:pointer;}
        .btn-press:hover{opacity:.8;transform:scale(1.02);}
        .btn-press:active{transform:scale(.97);}
        .switch-anim{animation:switchFade .4s ease;}
        .typing-dot{animation:pulse 1s ease-in-out infinite;}
        textarea:focus{outline:none;}
        input:focus{outline:none;}
      `}</style>

      {/* Ambient bg */}
      <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,
        background:"radial-gradient(ellipse at 15% 15%,#1a0a3e18,transparent 55%),radial-gradient(ellipse at 85% 85%,#3b0a0a18,transparent 55%)"
      }}/>

      {/* TOP NAV */}
      <div style={{
        display:"flex",alignItems:"center",justifyContent:"space-between",
        padding:"14px 18px",borderBottom:"1px solid #14103022",
        position:"relative",zIndex:10,background:"#02010acc",backdropFilter:"blur(8px)"
      }}>
        <div style={{cursor:"pointer"}} onClick={()=>setView("home")}>
          <div style={{
            fontFamily:"'Cinzel',serif",fontSize:"clamp(14px,3vw,20px)",fontWeight:900,
            background:"linear-gradient(135deg,#fde68a,#f59e0b,#d97706,#fde68a)",
            backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
            animation:"shimmer 4s linear infinite",letterSpacing:".1em"
          }}>UNDYING MYTHOS</div>
          <div style={{fontFamily:"'Crimson Pro',serif",fontSize:"9px",color:"#7c6a4a",letterSpacing:".2em",fontStyle:"italic"}}>
            ORACLE OF THE ETERNAL WAR
          </div>
        </div>
        <div style={{display:"flex",gap:"8px"}}>
          {[
            {id:"roster",label:"⚔️ Roster"},
            {id:"chronicle",label:"📜 Chronicle"},
          ].map(b=>(
            <button key={b.id} className="btn-press" onClick={()=>setView(b.id)} style={{
              padding:"6px 13px",
              background:view===b.id?"linear-gradient(135deg,#2a1a5e,#1a0f3e)":"transparent",
              border:`1px solid ${view===b.id?"#4c1d95":"#1f1640"}`,
              borderRadius:"20px",color:view===b.id?"#c4b5fd":"#4a3f6e",
              fontFamily:"'Crimson Pro',serif",fontSize:"12px",cursor:"pointer"
            }}>{b.label}</button>
          ))}
          {selected && (
            <button className="btn-press" onClick={()=>setView("chat")} style={{
              padding:"6px 13px",
              background:"linear-gradient(135deg,#1a0f3e,#0d0820)",
              border:`1px solid ${selected.accent}55`,
              borderRadius:"20px",color:selected.glow,
              fontFamily:"'Crimson Pro',serif",fontSize:"12px",cursor:"pointer"
            }}>{selected.emoji} {selected.name}</button>
          )}
        </div>
      </div>

      {/* HOME */}
      {view==="home" && (
        <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px 24px",position:"relative",zIndex:1,textAlign:"center"}}>
          <div style={{fontSize:"clamp(48px,12vw,90px)",marginBottom:"20px",animation:"float 4s ease infinite",filter:"drop-shadow(0 0 30px #7c3aed44)"}}>🔱</div>
          <div style={{
            fontFamily:"'Cinzel',serif",fontSize:"clamp(26px,6vw,52px)",fontWeight:900,
            background:"linear-gradient(135deg,#fde68a,#f59e0b,#dc8a2c,#fde68a)",
            backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
            animation:"shimmer 3s linear infinite",letterSpacing:".12em",marginBottom:"12px"
          }}>THE ORACLE AWAITS</div>
          <div style={{fontFamily:"'Crimson Pro',serif",fontSize:"clamp(14px,2.5vw,18px)",color:"#7c6a4a",fontStyle:"italic",maxWidth:"420px",lineHeight:1.7,marginBottom:"36px"}}>
            18 souls from the Eternal War. Pandavas and Kauravas. Each voice a universe. Choose your oracle.
          </div>
          <div style={{display:"flex",gap:"12px",flexWrap:"wrap",justifyContent:"center"}}>
            <button className="btn-press" onClick={()=>setView("roster")} style={{
              padding:"14px 32px",
              background:"linear-gradient(135deg,#3b1f6e,#1a0f3e)",
              border:"1px solid #7c3aed66",borderRadius:"8px",
              color:"#c4b5fd",fontFamily:"'Cinzel',serif",fontSize:"14px",
              letterSpacing:".1em",cursor:"pointer",
              boxShadow:"0 0 25px #7c3aed22"
            }}>⚔️ ENTER THE ROSTER</button>
            <button className="btn-press" onClick={()=>setView("chronicle")} style={{
              padding:"14px 32px",
              background:"transparent",
              border:"1px solid #3a2a5a",borderRadius:"8px",
              color:"#7c6a4a",fontFamily:"'Cinzel',serif",fontSize:"14px",
              letterSpacing:".1em",cursor:"pointer"
            }}>📜 MY CHRONICLE</button>
          </div>
          {chronicle && (
            <div style={{marginTop:"20px",fontFamily:"'Crimson Pro',serif",fontSize:"12px",color:"#3a2a5a",fontStyle:"italic"}}>
              ✦ Chronicle active — the Oracle remembers your journey
            </div>
          )}
        </div>
      )}

      {/* ROSTER */}
      {view==="roster" && (
        <div style={{flex:1,overflowY:"auto",padding:"20px 16px",position:"relative",zIndex:1}}>
          <div style={{display:"flex",gap:"8px",marginBottom:"24px",justifyContent:"center",flexWrap:"wrap"}}>
            {[{id:"all",label:"⚔️ All 18"},{id:"pandavas",label:"🏹 Pandavas"},{id:"kauravas",label:"👑 Kauravas"}].map(f=>(
              <button key={f.id} className="btn-press" onClick={()=>setFaction(f.id)} style={{
                padding:"7px 18px",
                background:faction===f.id?"linear-gradient(135deg,#2a1a5e,#1a0f3e)":"transparent",
                border:`1px solid ${faction===f.id?"#5b21b6":"#1f1640"}`,
                borderRadius:"20px",color:faction===f.id?"#c4b5fd":"#4a3f6e",
                fontFamily:"'Crimson Pro',serif",fontSize:"13px",cursor:"pointer"
              }}>{f.label}</button>
            ))}
          </div>

          {(faction==="all"||faction==="pandavas")&&(
            <>
              <div style={{fontFamily:"'Cinzel',serif",fontSize:"10px",letterSpacing:".25em",color:"#3b82f6",marginBottom:"12px",opacity:.7}}>
                ⬡ PANDAVA ALLIANCE — DHARMA'S SIDE
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:"10px",marginBottom:"28px"}}>
                {CHARACTERS.pandavas.map(ch=><CharCard key={ch.id} char={ch} onActivate={()=>activateChar(ch)} />)}
              </div>
            </>
          )}
          {(faction==="all"||faction==="kauravas")&&(
            <>
              <div style={{fontFamily:"'Cinzel',serif",fontSize:"10px",letterSpacing:".25em",color:"#b45309",marginBottom:"12px",opacity:.7}}>
                ⬡ KAURAVA EMPIRE — POWER'S SIDE
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:"10px"}}>
                {CHARACTERS.kauravas.map(ch=><CharCard key={ch.id} char={ch} onActivate={()=>activateChar(ch)} />)}
              </div>
            </>
          )}
          <div style={{height:"20px"}}/>
        </div>
      )}

      {/* CHRONICLE */}
      {view==="chronicle" && (
        <div style={{flex:1,display:"flex",flexDirection:"column",padding:"24px 20px",position:"relative",zIndex:1,maxWidth:"600px",margin:"0 auto",width:"100%"}}>
          <div style={{fontFamily:"'Cinzel',serif",fontSize:"16px",fontWeight:700,color:"#c4b5fd",letterSpacing:".1em",marginBottom:"8px"}}>
            📜 YOUR CHRONICLE
          </div>
          <div style={{fontFamily:"'Crimson Pro',serif",fontSize:"13px",color:"#5a4f70",fontStyle:"italic",marginBottom:"20px",lineHeight:1.6}}>
            Tell the Oracle who you are and what you're building. The characters will remember your journey — your novels, your cinematic universe, your studio, your ambitions. This becomes sacred context.
          </div>
          <textarea value={chronicleInput} onChange={e=>setChronicleInput(e.target.value)}
            placeholder={`Example:\n\nI am Dhyey, creator of the Undying Mythos Universe. I am writing a 250-chapter mythology-fantasy series centered on Ashwatthama as a modern immortal. I have also designed a 54-card trading card game with 8-axis stat system. My cinematic roadmap spans 15 films across 3 arcs. My studio is The Undying Mythos. I am 20 years old and building to place Indian mythology at the top of global culture...`}
            style={{
              flex:1,minHeight:"300px",background:"#05030f",
              border:"1px solid #1a1435",borderRadius:"10px",
              padding:"16px",color:"#e8d5b0",
              fontFamily:"'Crimson Pro',serif",fontSize:"14px",
              lineHeight:1.7,resize:"none",caretColor:"#c4b5fd"
            }}
          />
          <div style={{display:"flex",gap:"10px",marginTop:"14px"}}>
            <button className="btn-press" onClick={saveChronicle} style={{
              flex:1,padding:"12px",
              background:"linear-gradient(135deg,#3b1f6e,#1a0f3e)",
              border:"1px solid #7c3aed55",borderRadius:"8px",
              color:"#c4b5fd",fontFamily:"'Cinzel',serif",
              fontSize:"13px",letterSpacing:".08em",cursor:"pointer"
            }}>✦ SAVE CHRONICLE</button>
            <button className="btn-press" onClick={()=>setView(selected?"chat":"home")} style={{
              padding:"12px 20px",background:"transparent",
              border:"1px solid #1a1435",borderRadius:"8px",
              color:"#4a3f6e",fontFamily:"'Crimson Pro',serif",fontSize:"13px",cursor:"pointer"
            }}>Cancel</button>
          </div>
        </div>
      )}

      {/* CHAT */}
      {view==="chat" && selected && (
        <div className={switchAnim?"switch-anim":""} style={{flex:1,display:"flex",flexDirection:"column",position:"relative",zIndex:1}}
          style={{"--glow":selected.glow}}>
          {/* Char header */}
          <div style={{
            padding:"12px 16px",
            background:`linear-gradient(135deg,${selected.color}ee,#02010aee)`,
            borderBottom:`1px solid ${selected.accent}22`,
            display:"flex",alignItems:"center",gap:"12px"
          }}>
            <div style={{
              width:"40px",height:"40px",borderRadius:"50%",flexShrink:0,
              background:`radial-gradient(circle,${selected.accent}33,${selected.color})`,
              border:`1.5px solid ${selected.accent}55`,
              display:"flex",alignItems:"center",justifyContent:"center",
              fontSize:"18px",boxShadow:`0 0 15px ${selected.glow}22`
            }}>{selected.emoji}</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontFamily:"'Cinzel',serif",fontSize:"14px",fontWeight:700,color:selected.glow,letterSpacing:".06em"}}>
                {selected.name}
              </div>
              <div style={{fontFamily:"'Crimson Pro',serif",fontSize:"10px",color:`${selected.glow}66`,fontStyle:"italic"}}>
                {selected.tagline}
              </div>
            </div>
            <div style={{display:"flex",gap:"6px",alignItems:"center"}}>
              <div style={{width:"6px",height:"6px",borderRadius:"50%",background:"#22c55e",boxShadow:"0 0 6px #22c55e",animation:"pulse 2s infinite"}}/>
              <button className="btn-press" onClick={()=>setView("roster")} style={{
                background:"transparent",border:`1px solid ${selected.accent}33`,
                borderRadius:"6px",padding:"5px 10px",color:`${selected.glow}99`,
                fontFamily:"'Crimson Pro',serif",fontSize:"11px",cursor:"pointer"
              }}>Switch</button>
            </div>
          </div>

          {/* Hint bar */}
          <div style={{
            padding:"7px 16px",
            background:"#05030fcc",
            borderBottom:"1px solid #0f0c2011",
            fontFamily:"'Crimson Pro',serif",fontSize:"11px",
            color:"#3a2f50",fontStyle:"italic",
            display:"flex",gap:"16px",flexWrap:"wrap"
          }}>
            <span>💡 Say <span style={{color:"#5a4f70"}}>"Oracle, I choose Karna"</span> to switch</span>
            <span>🎭 Share your work for <span style={{color:"#5a4f70"}}>in-character critique</span></span>
          </div>

          {/* Messages */}
          <div style={{flex:1,overflowY:"auto",padding:"16px",display:"flex",flexDirection:"column",gap:"12px"}}>
            {messages.map((msg,i)=>(
              <div key={msg.id||i} className="msg" style={{
                display:"flex",justifyContent:msg.role==="user"?"flex-end":"flex-start",
                alignItems:"flex-end",gap:"8px"
              }}>
                {msg.role==="assistant"&&(
                  <div style={{
                    width:"26px",height:"26px",borderRadius:"50%",flexShrink:0,
                    background:`radial-gradient(circle,${selected.accent}22,${selected.color})`,
                    border:`1px solid ${selected.accent}44`,
                    display:"flex",alignItems:"center",justifyContent:"center",fontSize:"12px"
                  }}>{selected.emoji}</div>
                )}
                <div style={{
                  maxWidth:"78%",padding:"11px 15px",
                  borderRadius:msg.role==="user"?"18px 18px 4px 18px":"18px 18px 18px 4px",
                  background:msg.role==="user"
                    ?"linear-gradient(135deg,#1e1245,#100c2a)"
                    :`linear-gradient(135deg,${selected.color}ee,#05030fee)`,
                  border:msg.role==="user"
                    ?"1px solid #2a1a5533"
                    :`1px solid ${selected.accent}1a`,
                  fontFamily:"'Crimson Pro',serif",fontSize:"15px",lineHeight:1.7,
                  color:msg.role==="user"?"#c4b5fd":"#e8d5b0",
                  whiteSpace:"pre-wrap"
                }}>{msg.content}</div>
              </div>
            ))}
            {loading&&(
              <div style={{display:"flex",gap:"8px",alignItems:"flex-end"}}>
                <div style={{
                  width:"26px",height:"26px",borderRadius:"50%",
                  background:`radial-gradient(circle,${selected.accent}22,${selected.color})`,
                  border:`1px solid ${selected.accent}44`,
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:"12px"
                }}>{selected.emoji}</div>
                <div style={{
                  padding:"12px 18px",
                  background:`linear-gradient(135deg,${selected.color}ee,#05030fee)`,
                  border:`1px solid ${selected.accent}1a`,borderRadius:"18px 18px 18px 4px",
                  display:"flex",gap:"5px",alignItems:"center"
                }}>
                  {[0,1,2].map(i=>(
                    <div key={i} className="typing-dot" style={{
                      width:"6px",height:"6px",borderRadius:"50%",
                      background:selected.glow,opacity:.6,
                      animationDelay:`${i*.2}s`
                    }}/>
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef}/>
          </div>

          {/* Input */}
          <div style={{
            padding:"12px 14px",
            borderTop:`1px solid ${selected.accent}15`,
            background:"#02010acc",backdropFilter:"blur(8px)",
            display:"flex",gap:"8px",alignItems:"flex-end"
          }}>
            <textarea ref={inputRef} value={input} onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage();}}}
              placeholder={`Speak to ${selected.name}... or say "Oracle, I choose Karna"`}
              rows={1}
              style={{
                flex:1,background:"#07050f",
                border:`1px solid ${selected.accent}22`,borderRadius:"12px",
                padding:"10px 14px",color:"#e8d5b0",
                fontFamily:"'Crimson Pro',serif",fontSize:"15px",
                resize:"none",lineHeight:1.5,maxHeight:"90px",overflowY:"auto",
                caretColor:selected.glow
              }}
            />
            <button className="btn-press" onClick={sendMessage} disabled={loading||!input.trim()} style={{
              width:"40px",height:"40px",borderRadius:"50%",
              background:`linear-gradient(135deg,${selected.accent},${selected.color})`,
              border:`1px solid ${selected.accent}55`,
              color:selected.glow,fontSize:"16px",cursor:loading||!input.trim()?"not-allowed":"pointer",
              opacity:loading||!input.trim()?.4:1,
              display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,
              boxShadow:`0 0 12px ${selected.glow}1a`
            }}>↑</button>
          </div>
        </div>
      )}

      {/* No char selected but in chat view */}
      {view==="chat"&&!selected&&(
        <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:"16px",zIndex:1,position:"relative"}}>
          <div style={{fontSize:"40px",opacity:.3}}>🔱</div>
          <div style={{fontFamily:"'Crimson Pro',serif",fontSize:"16px",color:"#3a2f50",fontStyle:"italic"}}>No oracle selected</div>
          <button className="btn-press" onClick={()=>setView("roster")} style={{
            padding:"10px 24px",background:"linear-gradient(135deg,#2a1a5e,#1a0f3e)",
            border:"1px solid #4c1d9555",borderRadius:"8px",
            color:"#c4b5fd",fontFamily:"'Cinzel',serif",fontSize:"13px",cursor:"pointer"
          }}>Choose Your Oracle</button>
        </div>
      )}
    </div>
  );
}

function CharCard({char,onActivate}){
  return(
    <div className="char-card" onClick={onActivate} style={{
      background:`linear-gradient(145deg,${char.color}f0,#02010af0)`,
      border:`1px solid ${char.accent}2a`,borderRadius:"12px",
      padding:"14px 10px",textAlign:"center",
      boxShadow:`0 4px 20px ${char.glow}08`
    }}>
      <div style={{fontSize:"26px",marginBottom:"8px",filter:`drop-shadow(0 0 6px ${char.glow}44)`}}>{char.emoji}</div>
      <div style={{fontFamily:"'Cinzel',serif",fontSize:"11px",fontWeight:700,color:char.glow,letterSpacing:".04em",marginBottom:"3px"}}>{char.name}</div>
      <div style={{fontFamily:"'Crimson Pro',serif",fontSize:"9px",color:`${char.glow}77`,fontStyle:"italic",lineHeight:1.3,marginBottom:"10px"}}>{char.title}</div>
      <div style={{
        padding:"4px 6px",background:`${char.accent}15`,
        border:`1px solid ${char.accent}33`,borderRadius:"5px",
        fontFamily:"'Crimson Pro',serif",fontSize:"9px",color:char.accent,letterSpacing:".04em"
      }}>{char.faction==="pandavas"?"🏹 Pandava":"👑 Kaurava"}</div>
    </div>
  );
}
