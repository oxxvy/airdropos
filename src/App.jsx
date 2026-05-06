import { useMemo, useState } from "react";

const initialTasks = [
  { id: 1, title: "Execute zkSync Era swap", wallet: "0x4a2...f91", chain: "zkSync", due: "Today", reward: "~$40", done: false },
  { id: 2, title: "Bridge liquidity to Base", wallet: "0x8b1...c44", chain: "Base", due: "Today", reward: "~$25", done: false },
  { id: 3, title: "Add Scroll pool liquidity", wallet: "0x3f7...a88", chain: "Scroll", due: "Today", reward: "~$60", done: true },
  { id: 4, title: "Mint verified Zora collectible", wallet: "0x7d9...b12", chain: "Zora", due: "Today", reward: "~$15", done: false },
  { id: 5, title: "Submit Arbitrum governance vote", wallet: "0x4a2...f91", chain: "Arbitrum", due: "Today", reward: "~$80", done: false },
  { id: 6, title: "Complete Galxe partner campaign", wallet: "0x3f7...a88", chain: "Multi", due: "This Week", reward: "~$120", done: false }
];

const opportunities = [
  { name: "Berachain", ticker: "BERA", score: 9.5, stage: "Early", chain: "Berachain", funding: "$142M", effort: "High", hot: true, desc: "Proof-of-liquidity network with strong testnet and liquidity activity signals." },
  { name: "LayerZero", ticker: "ZRO", score: 9.2, stage: "Early", chain: "Multi-chain", funding: "$263M", effort: "Medium", hot: true, desc: "Cross-chain messaging ecosystem with high-value recurring usage potential." },
  { name: "Monad", ticker: "MON", score: 8.9, stage: "Early", chain: "Monad", funding: "$225M", effort: "Medium", hot: true, desc: "High-performance EVM campaign focused on testnet and community activity." },
  { name: "zkSync", ticker: "ZK", score: 8.7, stage: "Mid", chain: "zkSync", funding: "$458M", effort: "Low", hot: true, desc: "ZK-rollup activity profile built around bridging, swaps, and DeFi usage." },
  { name: "EigenLayer", ticker: "EIGEN", score: 8.3, stage: "Mid", chain: "Ethereum", funding: "$100M", effort: "High", hot: false, desc: "Restaking ecosystem rewarding deposits, operator selection, and protocol use." },
  { name: "Scroll", ticker: "SCR", score: 7.9, stage: "Early", chain: "Scroll", funding: "$80M", effort: "Low", hot: false, desc: "EVM-compatible ZK network where native bridge and DeFi diversity matter." }
];

const wallets = [
  { name: "Primary Farmer", address: "0x4a2c...af91", balance: "$2,841", score: 94, tx: 847, gas: "$312", chains: ["ETH", "ARB", "zkS"] },
  { name: "Base Operator", address: "0x8b1d...7c44", balance: "$1,203", score: 71, tx: 423, gas: "$156", chains: ["BASE", "OPT"] },
  { name: "Scroll Route", address: "0x3f7e...8a88", balance: "$654", score: 58, tx: 201, gas: "$89", chains: ["SCR", "LNA"] },
  { name: "Fresh Profile", address: "0x7d9b...1c12", balance: "$180", score: 23, tx: 47, gas: "$22", chains: ["ETH"] }
];

const pages = [
  ["dashboard", "Dashboard"],
  ["opportunities", "Opportunities"],
  ["tasks", "Tasks"],
  ["wallets", "Wallets"],
  ["analytics", "Analytics"],
  ["creator", "Creator Hub"],
  ["alpha", "Alpha Intel"],
  ["strategy", "Strategy"],
  ["notes", "Notes"]
];

function App() {
  const [page, setPage] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [tasks, setTasks] = useState(initialTasks);
  const [toast, setToast] = useState("");
  const [modal, setModal] = useState(null);

  const notify = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2600);
  };

  const openPage = (id) => {
    setPage(id);
    setMenuOpen(false);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  };

  return (
    <div className="app">
      <Ticker />
      <div className="layout">
        <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
          <div className="brand">
            <span>AO</span>
            <div>
              <strong>AirdropOS</strong>
              <small>Command Center</small>
            </div>
          </div>

          <nav>
            {pages.map(([id, label]) => (
              <button key={id} className={page === id ? "active" : ""} onClick={() => openPage(id)}>
                {label}
                {id === "tasks" && <em>{tasks.filter((task) => !task.done).length}</em>}
              </button>
            ))}
          </nav>

          <button className="profile" onClick={() => openPage("wallets")}>
            <span>RH</span>
            <div>
              <strong>Rejaul Hoque</strong>
              <small>Pro Farmer</small>
            </div>
          </button>
        </aside>

        <main className="main">
          <header className="topbar">
            <button className="menuBtn" onClick={() => setMenuOpen(true)}>☰</button>
            <div>
              <h1>{pages.find(([id]) => id === page)?.[1]}</h1>
              <p>{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
            </div>
            <div className="topActions">
              <button onClick={() => notify("Current gas estimate: 24 gwei.")}>24 gwei</button>
              <button onClick={() => setModal({
                title: "Tracked Portfolio",
                body: "Your current tracked allocation is $14,820 with 12.4% growth across connected wallet profiles."
              })}>$14,820 <span>+12.4%</span></button>
              <button onClick={() => setModal({
                title: "Priority Alerts",
                body: "Two daily actions are pending and one high-conviction campaign has a new activity requirement."
              })}>!</button>
            </div>
          </header>

          <section className="content">
            {page === "dashboard" && <Dashboard tasks={tasks} toggleTask={toggleTask} notify={notify} setModal={setModal} openPage={openPage} />}
            {page === "opportunities" && <Opportunities setModal={setModal} />}
            {page === "tasks" && <Tasks tasks={tasks} toggleTask={toggleTask} notify={notify} />}
            {page === "wallets" && <Wallets setModal={setModal} />}
            {page === "analytics" && <Analytics notify={notify} setModal={setModal} />}
            {["creator", "alpha", "strategy", "notes"].includes(page) && <ProfessionalPage page={page} notify={notify} />}
          </section>
        </main>
      </div>

      {menuOpen && <button className="scrim" onClick={() => setMenuOpen(false)} />}
      {toast && <div className="toast">{toast}</div>}
      {modal && <Modal modal={modal} onClose={() => setModal(null)} />}
    </div>
  );
}

function Ticker() {
  const items = ["ETH $3,241 +2.1%", "BTC $68,420 +1.4%", "ARB $1.24 -0.8%", "OP $2.87 +3.2%", "ZK $0.28 +8.7%", "BERA Season 2 Live", "LayerZero TGE Watch"];
  return (
    <div className="ticker">
      <div>
        {[...items, ...items].map((item, index) => <span key={index}>{item}</span>)}
      </div>
    </div>
  );
}

function Dashboard({ tasks, toggleTask, notify, setModal, openPage }) {
  const today = tasks.filter((task) => task.due === "Today");
  const complete = today.filter((task) => task.done).length;

  return (
    <div className="stack">
      <section className="kpiGrid">
        <Kpi title="Tracked Allocation" value="$14,820" sub="+12.4% this month" />
        <Kpi title="Gas Spent" value="$1,243" sub="-3.1% vs last week" red />
        <Kpi title="Estimated ROI" value="1,092%" sub="Net of operational cost" gold />
        <Kpi title="Active Campaigns" value="11" sub="2 new opportunities" blue />
      </section>

      <section className="dashboardGrid">
        <div className="card">
          <Header title="Today's Action Plan" sub="Prioritized tasks for eligibility, wallet quality, and consistency." action={`${complete}/${today.length} Complete`} onClick={() => openPage("tasks")} />
          <div className="progress"><span style={{ width: `${(complete / today.length) * 100}%` }} /></div>
          <div className="taskList">
            {today.map((task) => (
              <div key={task.id} className={`task ${task.done ? "done" : ""}`}>
                <button className="check" onClick={() => toggleTask(task.id)}>{task.done ? "✓" : ""}</button>
                <div>
                  <strong>{task.title}</strong>
                  <small>{task.wallet} · {task.chain} · {task.reward}</small>
                </div>
                <button className="primary" onClick={() => notify(`${task.chain} workspace opened for ${task.wallet}.`)}>Start</button>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <Header title="High-Conviction Campaigns" sub="Ranked by potential value." action="View All" onClick={() => openPage("opportunities")} />
          <div className="miniList">
            {opportunities.slice(0, 4).map((op) => (
              <button key={op.name} className="mini" onClick={() => setModal({ title: `${op.name} Brief`, body: op.desc })}>
                <span>{op.ticker}</span>
                <div>
                  <strong>{op.name}</strong>
                  <small>{op.chain}</small>
                </div>
                <b>{op.score}</b>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="card">
        <Header title="Wallet Activity" sub="Activity quality across connected farming profiles." action="Manage Wallets" onClick={() => openPage("wallets")} />
        <div className="walletGrid">
          {wallets.map((wallet) => <WalletCard key={wallet.address} wallet={wallet} setModal={setModal} />)}
        </div>
      </div>
    </div>
  );
}

function Opportunities({ setModal }) {
  const [search, setSearch] = useState("");
  const [stage, setStage] = useState("All");

  const filtered = useMemo(() => opportunities.filter((op) => {
    const matchesSearch = `${op.name} ${op.ticker} ${op.chain}`.toLowerCase().includes(search.toLowerCase());
    const matchesStage = stage === "All" || op.stage === stage;
    return matchesSearch && matchesStage;
  }), [search, stage]);

  return (
    <div className="stack">
      <div className="filters card">
        <input placeholder="Search protocols, chains, or tickers" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={stage} onChange={(e) => setStage(e.target.value)}>
          <option>All</option>
          <option>Early</option>
          <option>Mid</option>
          <option>Late</option>
        </select>
        <span>{filtered.length} campaigns</span>
      </div>

      <div className="opGrid">
        {filtered.map((op) => (
          <article className="op card" key={op.name}>
            <div className="opTop">
              <span>{op.ticker}</span>
              <div>
                <h3>{op.name}</h3>
                <small>{op.chain}</small>
              </div>
              {op.hot && <em>Priority</em>}
            </div>
            <p>{op.desc}</p>
            <div className="stats">
              <Info label="Score" value={op.score} />
              <Info label="Stage" value={op.stage} />
              <Info label="Funding" value={op.funding} />
              <Info label="Effort" value={op.effort} />
            </div>
            <button className="primary" onClick={() => setModal({ title: `${op.name} Eligibility Plan`, body: op.desc })}>View Brief</button>
          </article>
        ))}
      </div>
    </div>
  );
}

function Tasks({ tasks, toggleTask, notify }) {
  const [tab, setTab] = useState("All");
  const filtered = tasks.filter((task) => tab === "Daily" ? task.due === "Today" : tab === "Weekly" ? task.due === "This Week" : true);

  return (
    <div className="stack">
      <div className="toolbar card">
        {["All", "Daily", "Weekly"].map((item) => (
          <button key={item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>{item}</button>
        ))}
        <strong>{filtered.filter((task) => task.done).length}/{filtered.length} complete</strong>
      </div>

      <div className="table card">
        {filtered.map((task) => (
          <div key={task.id} className={`tableRow ${task.done ? "done" : ""}`}>
            <button onClick={() => toggleTask(task.id)}>{task.done ? "✓" : "□"} {task.title}</button>
            <span>{task.wallet}</span>
            <span>{task.chain}</span>
            <span>{task.reward}</span>
            <button className="primary" onClick={() => notify(`${task.chain} task opened.`)}>Start</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Wallets({ setModal }) {
  const [selected, setSelected] = useState(wallets[0]);

  return (
    <div className="walletLayout">
      <aside className="card walletList">
        <Header title="Connected Wallets" />
        {wallets.map((wallet) => (
          <button key={wallet.address} className={selected.address === wallet.address ? "active" : ""} onClick={() => setSelected(wallet)}>
            <strong>{wallet.name}</strong>
            <small>{wallet.address}</small>
            <b>{wallet.score}</b>
          </button>
        ))}
      </aside>

      <section className="stack">
        <div className="card walletHero">
          <div>
            <h2>{selected.name}</h2>
            <p>{selected.address}</p>
          </div>
          <button className="primary" onClick={() => setModal({ title: selected.name, body: `Balance: ${selected.balance}. Activity score: ${selected.score}. Transactions: ${selected.tx}.` })}>Risk Review</button>
        </div>

        <div className="kpiGrid">
          <Kpi title="Balance" value={selected.balance} sub="Current tracked value" />
          <Kpi title="Gas Spent" value={selected.gas} sub={`${selected.tx} transactions`} red />
          <Kpi title="Activity Score" value={selected.score} sub="Profile quality" gold />
        </div>
      </section>
    </div>
  );
}

function Analytics({ notify, setModal }) {
  const data = [820, 940, 780, 1100, 890, 1340, 1180, 1560, 1290, 1820, 2100, 1940, 2340];
  const max = Math.max(...data);

  return (
    <div className="stack">
      <div className="card">
        <Header title="Earnings Over Time" sub="13-week estimated allocation performance." action="Export Report" onClick={() => notify("Professional report prepared for export.")} />
        <div className="bars">
          {data.map((value, index) => (
            <button key={index} style={{ height: `${(value / max) * 100}%` }} onClick={() => notify(`Week ${index + 1}: $${value}`)}>
              <span>${value}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <Header title="Next Optimization" />
        <p className="muted">Increase activity on underrepresented chains and avoid repeating identical action patterns across wallets within the same time window.</p>
        <button className="primary" onClick={() => setModal({ title: "Recommended Strategy", body: "Route two low-cost swaps through Scroll, add one bridge into Base, and space wallet actions by at least six hours." })}>Generate Strategy</button>
      </div>
    </div>
  );
}

function ProfessionalPage({ page, notify }) {
  const copy = {
    creator: ["Creator Hub", "Track campaign links, audience conversions, partner announcements, and distribution performance."],
    alpha: ["Alpha Intel", "Prioritize opportunities using funding data, wallet behavior, ecosystem momentum, and deadline awareness."],
    strategy: ["Strategy Studio", "Build repeatable playbooks that balance gas cost, eligibility quality, and wallet safety."],
    notes: ["Research Notes", "Store thesis notes, protocol links, snapshots, eligibility rumors, and wallet-specific observations."]
  }[page];

  return (
    <div className="empty card">
      <h2>{copy[0]}</h2>
      <p>{copy[1]}</p>
      <button className="primary" onClick={() => notify(`${copy[0]} workspace created.`)}>Create Workspace</button>
    </div>
  );
}

function Kpi({ title, value, sub, red, gold, blue }) {
  return (
    <article className="kpi card">
      <span>{title}</span>
      <strong>{value}</strong>
      <small className={red ? "red" : gold ? "gold" : blue ? "blue" : "green"}>{sub}</small>
    </article>
  );
}

function Header({ title, sub, action, onClick }) {
  return (
    <header className="sectionHeader">
      <div>
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {action && <button onClick={onClick}>{action}</button>}
    </header>
  );
}

function Info({ label, value }) {
  return (
    <div className="info">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function WalletCard({ wallet, setModal }) {
  return (
    <button className="walletCard" onClick={() => setModal({ title: wallet.name, body: `Address: ${wallet.address}. Balance: ${wallet.balance}. Score: ${wallet.score}.` })}>
      <strong>{wallet.name}</strong>
      <small>{wallet.address}</small>
      <b>{wallet.score}</b>
      <div>{wallet.chains.map((chain) => <span key={chain}>{chain}</span>)}</div>
    </button>
  );
}

function Modal({ modal, onClose }) {
  return (
    <div className="modalBg" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose}>×</button>
        <h2>{modal.title}</h2>
        <p>{modal.body}</p>
        <button className="primary" onClick={onClose}>Continue</button>
      </div>
    </div>
  );
}

export default App;
