import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, ArrowDownUp, ArrowDownRight, ArrowUpRight, Bell, Bitcoin,
  ChevronDown, ChevronRight, CircleHelp, CreditCard, Eye, EyeOff, GripVertical,
  LayoutDashboard, LockKeyhole, Menu, MoreHorizontal, Plus, Search, Settings,
  ShieldCheck, SlidersHorizontal, Sparkles, Wallet, X, Check, Copy, ExternalLink,
  Home, Newspaper, PieChart, TrendingUp, UserRound, Upload, ArrowLeftRight
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis
} from "recharts";
import "./style.css";

const coins = [
  { symbol:"BTC", name:"Bitcoin", price:67284.12, change:2.41, cap:"$1.32T", volume:"$28.4B", color:"#f7931a", icon:"₿" },
  { symbol:"ETH", name:"Ethereum", price:3521.76, change:1.82, cap:"$423.1B", volume:"$14.2B", color:"#8b9cff", icon:"◆" },
  { symbol:"SOL", name:"Solana", price:148.93, change:5.36, cap:"$66.8B", volume:"$3.1B", color:"#a78bfa", icon:"◎" },
  { symbol:"BNB", name:"BNB", price:592.48, change:-0.74, cap:"$87.2B", volume:"$1.4B", color:"#f3ba2f", icon:"◆" },
  { symbol:"XRP", name:"XRP", price:0.624, change:-1.23, cap:"$34.6B", volume:"$1.8B", color:"#d6dbe7", icon:"✕" },
  { symbol:"ADA", name:"Cardano", price:0.482, change:3.18, cap:"$17.1B", volume:"$421M", color:"#3975e8", icon:"₳" }
];
const chartData = Array.from({length:28}, (_,i) => ({
  day: ["Jun 1","Jun 2","Jun 3","Jun 4","Jun 5","Jun 6","Jun 7","Jun 8","Jun 9","Jun 10","Jun 11","Jun 12","Jun 13","Jun 14","Jun 15","Jun 16","Jun 17","Jun 18","Jun 19","Jun 20","Jun 21","Jun 22","Jun 23","Jun 24","Jun 25","Jun 26","Jun 27","Jun 28"][i],
  value: 55 + Math.sin(i/2.5)*7 + i*0.72 + Math.cos(i*1.7)*3
}));
const money = n => "$" + n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});

function App(){
  const [page,setPage] = useState("Overview");
  const [editor,setEditor] = useState(false);
  const [search,setSearch] = useState("");
  const [modal,setModal] = useState("");
  const [activeCoin,setActiveCoin] = useState(coins[0]);
  const [range,setRange] = useState("1M");
  const [showBalance,setShowBalance] = useState(true);
  const [accent,setAccent] = useState("#8b7cff");
  const [sections,setSections] = useState(["market","chart","quick","news"]);
  const [hidden,setHidden] = useState([]);
  const [sectionTitle,setSectionTitle] = useState("Market overview");
  const [dragging,setDragging] = useState(null);
  const [toast,setToast] = useState("");
  const [kycStep,setKycStep] = useState(0);
  const [kycName,setKycName] = useState("");
  const [kycEmail,setKycEmail] = useState("");
  const [kycCountry,setKycCountry] = useState("Netherlands");
  const [kycDoc,setKycDoc] = useState("Passport");
  const [swapFrom,setSwapFrom] = useState("BTC");
  const [swapTo,setSwapTo] = useState("ETH");
  const [swapAmount,setSwapAmount] = useState("0.05");
  const [mobileNav,setMobileNav] = useState(false);

  const notify = msg => { setToast(msg); window.setTimeout(()=>setToast(""),2600); };
  const filtered = useMemo(()=>coins.filter(c=>(c.name+" "+c.symbol).toLowerCase().includes(search.toLowerCase())),[search]);
  const moveSection = (from,to) => setSections(old=>{const a=[...old];const [x]=a.splice(from,1);a.splice(to,0,x);return a;});
  const sectionNames = {market:"Market table",chart:"Performance chart",quick:"Quick actions",news:"Latest news"};
  const openCoin = c => {setActiveCoin(c);setModal("coin");};

  const nav = [
    {label:"Overview",icon:LayoutDashboard},{label:"Markets",icon:Activity},
    {label:"Portfolio",icon:PieChart},{label:"Wallet",icon:Wallet},
    {label:"Swap",icon:ArrowDownUp},{label:"KYC verification",icon:ShieldCheck}
  ];

  const card = (id,children) => hidden.includes(id) ? null : (
    <section className="panel" key={id} draggable={editor}
      onDragStart={()=>setDragging(id)} onDragOver={e=>e.preventDefault()}
      onDrop={()=>{if(dragging && dragging!==id){const from=sections.indexOf(dragging),to=sections.indexOf(id);moveSection(from,to);}setDragging(null);}}>
      {editor && <div className="drag-label"><GripVertical size={14}/> Drag to rearrange <span>{sectionNames[id]}</span><button onClick={()=>setHidden(h=>[...h,id])} title="Hide section"><X size={14}/></button></div>}
      {children}
    </section>
  );

  const renderSection = id => {
    if(id==="market") return card(id,<>
      <div className="panel-head"><div><div className="eyebrow">MARKET</div><h2>{sectionTitle}</h2></div><button className="ghost small" onClick={()=>setPage("Markets")}>View all <ChevronRight size={15}/></button></div>
      <div className="table-wrap"><table><thead><tr><th>Asset</th><th>Last price</th><th>24h change</th><th>Market cap</th><th>Volume (24h)</th><th></th></tr></thead><tbody>
      {coins.slice(0,5).map(c=><tr key={c.symbol} onClick={()=>openCoin(c)} className="click-row"><td><div className="asset"><span className="coin-icon" style={{background:c.color+"22",color:c.color}}>{c.icon}</span><span><b>{c.name}</b><small>{c.symbol}</small></span></div></td><td className="numeric">{money(c.price)}</td><td><span className={c.change>=0?"positive":"negative"}>{c.change>0?"+":""}{c.change}%</span></td><td>{c.cap}</td><td>{c.volume}</td><td><ChevronRight size={15} className="muted"/></td></tr>)}
      </tbody></table></div>
    </>);
    if(id==="chart") return card(id,<>
      <div className="panel-head"><div><div className="eyebrow">YOUR PERFORMANCE</div><h2>Portfolio value</h2></div><div className="range">{["1W","1M","3M","1Y","ALL"].map(r=><button key={r} className={range===r?"selected":""} onClick={()=>setRange(r)}>{r}</button>)}</div></div>
      <div className="chart-total"><strong>{showBalance?"$24,680.52":"••••••••"}</strong><span className="positive"><ArrowUpRight size={15}/> 8.24%</span><small>Past {range.toLowerCase()}</small></div>
      <div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={accent} stopOpacity={.3}/><stop offset="100%" stopColor={accent} stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#202a3a" vertical={false}/><XAxis dataKey="day" tick={{fill:"#77849a",fontSize:11}} axisLine={false} tickLine={false} interval={5}/><YAxis hide domain={["dataMin - 5","dataMax + 5"]}/><Tooltip contentStyle={{background:"#111827",border:"1px solid #293449",borderRadius:10}}/><Area type="monotone" dataKey="value" stroke={accent} strokeWidth={2.5} fill="url(#fill)"/></AreaChart></ResponsiveContainer></div>
    </>);
    if(id==="quick") return card(id,<><div className="panel-head"><div><div className="eyebrow">GET STARTED</div><h2>Quick actions</h2></div></div><div className="quick-grid">
      <button onClick={()=>setModal("buy")}><span className="quick-icon purple"><Plus/></span><b>Buy crypto</b><small>Purchase digital assets</small></button>
      <button onClick={()=>setModal("sell")}><span className="quick-icon blue"><ArrowUpRight/></span><b>Sell crypto</b><small>Sell your holdings</small></button>
      <button onClick={()=>setPage("Swap")}><span className="quick-icon green"><ArrowDownUp/></span><b>Swap assets</b><small>Exchange one asset</small></button>
      <button onClick={()=>setPage("Wallet")}><span className="quick-icon orange"><Wallet/></span><b>My wallet</b><small>Manage your wallet</small></button>
    </div></>);
    if(id==="news") return card(id,<><div className="panel-head"><div><div className="eyebrow">STAY INFORMED</div><h2>Latest news</h2></div><button className="ghost small" onClick={()=>notify("News feed is a demo placeholder.")}>More news <ChevronRight size={15}/></button></div><div className="news-list"><article><span className="news-tag">MARKETS</span><b>Digital asset markets show renewed momentum this week</b><small>Market desk · 2 hours ago</small></article><article><span className="news-tag blue-tag">INDUSTRY</span><b>New developments in blockchain infrastructure</b><small>Coins.com editorial · 5 hours ago</small></article><article><span className="news-tag green-tag">ANALYSIS</span><b>What to watch across the crypto market this month</b><small>Research · Yesterday</small></article></div></>);
  };

  const title = page==="Overview"?"Good morning":page;
  return <div className="app" style={{"--accent":accent}}>
    <aside className={`sidebar ${mobileNav?"show":""}`}>
      <div className="brand"><div className="brand-mark">C</div><span>coins<span className="brand-dot">.</span>com</span><button className="mobile-close" onClick={()=>setMobileNav(false)}><X/></button></div>
      <div className="side-label">MENU</div>
      <nav>{nav.map(n=><button key={n.label} className={page===n.label?"active":""} onClick={()=>{setPage(n.label);setMobileNav(false);}}><n.icon size={18}/>{n.label}{n.label==="KYC verification"&&<span className="nav-new">NEW</span>}</button>)}</nav>
      <div className="side-bottom"><div className="help-card"><CircleHelp size={18}/><b>Need help?</b><small>Visit our help center</small><button onClick={()=>notify("Help center link is not configured.")}>Get support <ArrowUpRight size={13}/></button></div><button className="profile" onClick={()=>setModal("profile")}><div className="avatar">JD</div><span><b>Jordan Davis</b><small>Personal account</small></span><MoreHorizontal size={18}/></button></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMobileNav(true)}><Menu/></button><div className="crumb">Workspace <ChevronRight size={14}/> <b>{page}</b></div><div className="top-actions">
        <button className="icon-btn" onClick={()=>notify("You're all caught up.")}><Bell size={18}/><i/></button>
        <button className="icon-btn" onClick={()=>setModal("settings")}><Settings size={18}/></button>
        <button className={`editor-btn ${editor?"on":""}`} onClick={()=>setEditor(!editor)}><SlidersHorizontal size={16}/>{editor?"Exit editor":"Edit layout"}</button>
      </div></header>
      <div className="content">
        <div className="welcome-row"><div><div className="eyebrow">THURSDAY, JUNE 27, 2024</div><h1>{title}{page==="Overview"&&<span className="wave"> ✨</span>}</h1><p>{page==="Overview"?"Here’s what’s happening with your portfolio today.":"Manage your digital assets from one place."}</p></div><button className="primary" onClick={()=>setModal("buy")}><Plus size={17}/> Buy crypto</button></div>
        {editor&&<div className="editor-banner"><Sparkles size={17}/><div><b>Visual layout editor</b><span>Drag sections by their top handle. Hide sections or adjust the accent color below.</span></div><label>Accent <input type="color" value={accent} onChange={e=>setAccent(e.target.value)}/></label><button className="ghost small" onClick={()=>{setSections(["market","chart","quick","news"]);setHidden([]);setSectionTitle("Market overview");setAccent("#8b7cff");}}>Reset layout</button></div>}
        {page==="Overview"&&<>
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-top"><span>Total balance</span><button onClick={()=>setShowBalance(!showBalance)}>{showBalance?<Eye size={16}/>:<EyeOff size={16}/>}</button></div><strong>{showBalance?"$24,680.52":"••••••••"}</strong><div className="stat-foot"><span className="positive"><ArrowUpRight size={14}/> 8.24%</span><small>vs. last month</small></div></div>
            <div className="stat-card"><div className="stat-top"><span>Assets held</span><PieChart size={16}/></div><strong>8 <small>assets</small></strong><div className="stat-foot"><span className="muted">Across 4 networks</span></div></div>
            <div className="stat-card"><div className="stat-top"><span>24h change</span><Activity size={16}/></div><strong className="positive">+$1,284.30</strong><div className="stat-foot"><span className="positive"><ArrowUpRight size={14}/> 5.48%</span><small>today</small></div></div>
          </div>
          <div className="section-stack">{sections.map(renderSection)}</div>
          {editor&&<div className="editor-settings panel"><div><b>Section settings</b><small>Rename the market section title or restore hidden sections.</small></div><input value={sectionTitle} onChange={e=>setSectionTitle(e.target.value)} aria-label="Market section title"/><button className="ghost small" onClick={()=>setHidden([])}>Restore hidden sections</button></div>}
        </>}
        {page==="Markets"&&<section className="panel"><div className="panel-head"><div><div className="eyebrow">EXPLORE ASSETS</div><h2>Cryptocurrency markets</h2></div><div className="searchbox"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search assets"/></div></div><div className="table-wrap"><table><thead><tr><th>Asset</th><th>Last price</th><th>24h change</th><th>Market cap</th><th>Volume (24h)</th></tr></thead><tbody>{filtered.map(c=><tr className="click-row" onClick={()=>openCoin(c)} key={c.symbol}><td><div className="asset"><span className="coin-icon" style={{background:c.color+"22",color:c.color}}>{c.icon}</span><span><b>{c.name}</b><small>{c.symbol}</small></span></div></td><td>{money(c.price)}</td><td><span className={c.change>=0?"positive":"negative"}>{c.change>0?"+":""}{c.change}%</span></td><td>{c.cap}</td><td>{c.volume}</td></tr>)}</tbody></table></div></section>}
        {page==="Portfolio"&&<><div className="stats-grid"><div className="stat-card"><span>Total portfolio</span><strong>$24,680.52</strong><span className="positive">+8.24% this month</span></div><div className="stat-card"><span>Today's profit/loss</span><strong className="positive">+$1,284.30</strong><span className="muted">Illustrative demo value</span></div><div className="stat-card"><span>Top asset</span><strong>Bitcoin</strong><span className="muted">42.6% allocation</span></div></div><section className="panel"><div className="panel-head"><div><div className="eyebrow">ALLOCATION</div><h2>Your assets</h2></div></div>{coins.slice(0,4).map((c,i)=><div className="holding" key={c.symbol}><div className="asset"><span className="coin-icon" style={{background:c.color+"22",color:c.color}}>{c.icon}</span><span><b>{c.name}</b><small>{c.symbol}</small></span></div><div className="holding-bar"><i style={{width:[42,28,17,13][i]+"%",background:c.color}}/></div><b>{[42.6,28.2,17.1,12.1][i]}%</b></div>)}</section></>}
        {page==="Wallet"&&<section className="panel wallet-panel"><div className="wallet-art"><Wallet size={34}/><span>COINS.COM WALLET</span><h2>Your crypto, in one place.</h2><p>Connect a supported wallet integration when one is configured.</p><button className="primary" onClick={()=>notify("Wallet connection is simulated in this demo.")}>Connect wallet <ArrowUpRight size={16}/></button></div><div className="notice"><LockKeyhole size={17}/> Demo only: no wallet is connected and no private keys are requested or stored.</div></section>}
        {page==="Swap"&&<section className="panel swap-panel"><div className="eyebrow">TRADE DEMO</div><h2>Swap assets</h2><p className="muted">Preview an illustrative exchange. No real transaction will occur.</p><label className="field-label">You pay</label><div className="swap-input"><input value={swapAmount} onChange={e=>setSwapAmount(e.target.value)} inputMode="decimal"/><select value={swapFrom} onChange={e=>setSwapFrom(e.target.value)}>{coins.map(c=><option key={c.symbol}>{c.symbol}</option>)}</select></div><button className="swap-switch" onClick={()=>{setSwapFrom(swapTo);setSwapTo(swapFrom);}}><ArrowDownUp size={17}/></button><label className="field-label">You receive (estimated)</label><div className="swap-input"><input readOnly value={((Number(swapAmount)||0)*(coins.find(c=>c.symbol===swapFrom)?.price||1)/(coins.find(c=>c.symbol===swapTo)?.price||1)).toFixed(6)}/><select value={swapTo} onChange={e=>setSwapTo(e.target.value)}>{coins.map(c=><option key={c.symbol}>{c.symbol}</option>)}</select></div><button className="primary full" onClick={()=>notify("Demo swap preview only — no transaction was sent.")}>Preview swap <ArrowLeftRight size={16}/></button></section>}
        {page==="KYC verification"&&<section className="panel kyc-panel"><div className="kyc-heading"><div className="kyc-shield"><ShieldCheck size={26}/></div><div><div className="eyebrow">ACCOUNT VERIFICATION</div><h2>Verify your identity</h2><p>Complete these steps to preview the verification experience.</p></div></div><div className="notice warning"><CircleHelp size={17}/> Demo only. Do not upload real identity documents. No documents are transmitted or verified.</div><div className="steps">{["Personal details","Identity document","Review"].map((s,i)=><div className={kycStep===i?"current":kycStep>i?"done":""} key={s}><span>{kycStep>i?<Check size={14}/>:i+1}</span>{s}</div>)}</div>{kycStep===0?<div className="kyc-fields"><label>Full legal name<input value={kycName} onChange={e=>setKycName(e.target.value)} placeholder="As shown on your ID"/></label><label>Email address<input type="email" value={kycEmail} onChange={e=>setKycEmail(e.target.value)} placeholder="you@example.com"/></label><label>Country of residence<select value={kycCountry} onChange={e=>setKycCountry(e.target.value)}><option>Netherlands</option><option>United States</option><option>United Kingdom</option><option>Germany</option><option>Other</option></select></label><button className="primary" disabled={!kycName.trim()||!kycEmail.includes("@")} onClick={()=>setKycStep(1)}>Continue <ChevronRight size={16}/></button></div>:kycStep===1?<div className="kyc-fields"><label>Document type<select value={kycDoc} onChange={e=>setKycDoc(e.target.value)}><option>Passport</option><option>National identity card</option><option>Driving licence</option></select></label><div className="upload-demo"><Upload/><b>Document upload placeholder</b><small>File upload is disabled in this demo.</small></div><button className="primary" onClick={()=>setKycStep(2)}>Continue to review <ChevronRight size={16}/></button><button className="ghost" onClick={()=>setKycStep(0)}>Back</button></div>:<div className="kyc-review"><p><b>Name</b><span>{kycName}</span></p><p><b>Email</b><span>{kycEmail}</span></p><p><b>Country</b><span>{kycCountry}</span></p><p><b>Document type</b><span>{kycDoc}</span></p><button className="primary" onClick={()=>notify("Demo only: no KYC application was submitted.")}>Confirm demo details</button><button className="ghost" onClick={()=>setKycStep(1)}>Back</button></div>}</section>}
        <footer><span>© 2024 Coins.com · Demo interface</span><span><a>Privacy</a><a>Terms</a><a>Help center</a></span></footer>
      </div>
    </main>
    {modal&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal("");}}><div className="modal"><button className="modal-close" onClick={()=>setModal("")}><X/></button>
      {modal==="coin"?<><div className="modal-coin"><span className="coin-icon large" style={{background:activeCoin.color+"22",color:activeCoin.color}}>{activeCoin.icon}</span><div><h2>{activeCoin.name}</h2><small>{activeCoin.symbol}</small></div></div><strong className="modal-price">{money(activeCoin.price)}</strong><span className={activeCoin.change>=0?"positive":"negative"}>{activeCoin.change>0?"+":""}{activeCoin.change}% today</span><div className="mini-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><Area dataKey="value" stroke={accent} fill={accent} fillOpacity={.14}/><Tooltip/></AreaChart></ResponsiveContainer></div><button className="primary full" onClick={()=>setModal("buy")}>Buy {activeCoin.symbol}</button></>:modal==="buy"||modal==="sell"?<><div className="eyebrow">DEMO TRANSACTION</div><h2>{modal==="buy"?"Buy crypto":"Sell crypto"}</h2><p className="muted">This is a non-functional transaction preview.</p><label className="field-label">Asset</label><select className="wide-select">{coins.map(c=><option key={c.symbol}>{c.name} ({c.symbol})</option>)}</select><label className="field-label">Amount (USD)</label><input className="modal-input" placeholder="0.00" type="number"/><button className="primary full" onClick={()=>{setModal("");notify("Demo only — no funds were moved.");}}>Continue</button></>:modal==="settings"?<><h2>Display settings</h2><p className="muted">Personalize your dashboard appearance.</p><label className="field-label">Accent color</label><input type="color" value={accent} onChange={e=>setAccent(e.target.value)}/><button className="primary full" onClick={()=>setModal("")}>Done</button></>:<><h2>Account profile</h2><p className="muted">Jordan Davis · Personal demo account</p><button className="ghost full" onClick={()=>{setModal("");setPage("KYC verification");}}>Identity verification</button></>}
    </div></div>}
    {toast&&<div className="toast"><Check size={16}/>{toast}</div>}
  </div>;
}
createRoot(document.getElementById("root")).render(<App/>);
