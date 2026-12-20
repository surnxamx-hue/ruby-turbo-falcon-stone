import { createFileRoute } from "@tanstack/react-router";
import { Globe, HardDrive, LayoutDashboard, Plus, Receipt, Server } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { PLANS, loadState, planOf, saveState, type PlanId, type Site, type SiteStatus, SEED } from "@/lib/panel";

export const Route = createFileRoute("/")({ component: Home });

type Tab = "overview" | "sites" | "plans" | "billing";

function Home() {
  const [tab, setTab] = useState<Tab>("overview");
  const [sites, setSites] = useState<Site[]>(SEED);
  const [domain, setDomain] = useState("");
  const [plan, setPlan] = useState<PlanId>("starter");
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setSites(loadState().sites);
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) saveState({ sites });
  }, [sites, ready]);

  const used = useMemo(() => sites.reduce((n, s) => n + s.diskMb, 0), [sites]);
  const quota = useMemo(() => {
    const top = sites.reduce((max, s) => Math.max(max, planOf(s.plan).diskMb), 1024);
    return Math.max(top, 1024);
  }, [sites]);

  function addSite() {
    const clean = domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    if (!/^[a-z0-9][a-z0-9.-]{1,60}$/.test(clean)) {
      setNotice("ใส่โดเมนแบบ aurora.example");
      return;
    }
    if (sites.some((s) => s.domain === clean)) {
      setNotice("โดเมนนี้มีอยู่แล้ว");
      return;
    }
    const next: Site = {
      id: crypto.randomUUID(),
      domain: clean,
      plan,
      status: "provisioning",
      diskMb: 12,
    };
    setSites((list) => [next, ...list]);
    setDomain("");
    setNotice("บันทึกคำสั่งสร้างเว็บแล้ว (เดโมในเครื่องนี้ ไม่ได้เปิดเซิร์ฟเวอร์จริง)");
    setTab("sites");
    window.setTimeout(() => {
      setSites((list) => list.map((s) => (s.id === next.id ? { ...s, status: "active" } : s)));
    }, 900);
  }

  return (
    <div className="min-h-screen text-ink">
      <div className="mx-auto flex min-h-screen max-w-6xl">
        <aside className="m-4 hidden w-60 shrink-0 flex-col rounded-3xl bg-ink p-5 text-paper md:flex">
          <Brand />
          <nav className="mt-8 flex flex-col gap-1">
            <Nav tab={tab} id="overview" label="ภาพรวม" icon={<LayoutDashboard className="size-4" />} onPick={setTab} />
            <Nav tab={tab} id="sites" label="เว็บไซต์" icon={<Globe className="size-4" />} onPick={setTab} />
            <Nav tab={tab} id="plans" label="แพ็กเกจ" icon={<Server className="size-4" />} onPick={setTab} />
            <Nav tab={tab} id="billing" label="การเงิน" icon={<Receipt className="size-4" />} onPick={setTab} />
          </nav>
          <div className="mt-auto rounded-2xl bg-white/8 p-3 text-xs leading-5 text-paper/70">
            โหนดกรุงเทพ · เดโมในเบราว์เซอร์ ไม่ได้เปิดเซิร์ฟเวอร์จริง
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 pb-28 pt-6 md:px-8 md:pb-12">
          <header className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">Nova Hosting</p>
              <h1 className="display mt-1 text-4xl font-medium md:text-5xl">แผงควบคุม</h1>
            </div>
            <span className="card rounded-full px-3 py-1 text-xs font-medium text-muted">
              log-only
            </span>
          </header>

          {notice ? (
            <p className="card mb-4 px-4 py-3 text-sm">{notice}</p>
          ) : null}

          {tab === "overview" ? <Overview sites={sites} used={used} quota={quota} /> : null}
          {tab === "sites" ? (
            <Sites
              sites={sites}
              domain={domain}
              plan={plan}
              setDomain={setDomain}
              setPlan={setPlan}
              onAdd={addSite}
              onStatus={(id, status) => setSites((list) => list.map((s) => (s.id === id ? { ...s, status } : s)))}
            />
          ) : null}
          {tab === "plans" ? <Plans current={sites[0]?.plan ?? "free"} /> : null}
          {tab === "billing" ? <Billing sites={sites} /> : null}
        </main>
      </div>

      <nav className="card fixed inset-x-3 bottom-3 grid grid-cols-4 bg-ink p-1 text-paper md:hidden">
        {(
          [
            ["overview", "ภาพรวม", LayoutDashboard],
            ["sites", "เว็บ", Globe],
            ["plans", "แพ็ก", Server],
            ["billing", "บิล", Receipt],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl text-xs ${tab === id ? "bg-copper text-paper" : "text-paper/70"}`}
          >
            <Icon className="size-4" />
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-10 place-items-center rounded-xl bg-copper text-base font-semibold text-paper">N</span>
      <div>
        <p className="text-sm font-semibold tracking-wide">Nova</p>
        <p className="text-xs text-paper/60">Hosting desk</p>
      </div>
    </div>
  );
}

function Nav({
  tab,
  id,
  label,
  icon,
  onPick,
}: {
  tab: Tab;
  id: Tab;
  label: string;
  icon: ReactNode;
  onPick: (id: Tab) => void;
}) {
  const on = tab === id;
  return (
    <button
      type="button"
      onClick={() => onPick(id)}
      className={`flex min-h-11 items-center gap-2 rounded-xl px-3 text-left text-sm transition-colors ${on ? "bg-copper text-paper" : "text-paper/75 hover:bg-white/8"}`}
    >
      {icon}
      {label}
    </button>
  );
}

function Overview({ sites, used, quota }: { sites: Site[]; used: number; quota: number }) {
  const pct = Math.min(100, Math.round((used / quota) * 100));
  const online = sites.filter((s) => s.status === "active").length;
  return (
    <section className="grid gap-4 md:grid-cols-3">
      <article className="card p-5 md:col-span-2">
        <div className="mb-4 flex items-center justify-between text-sm text-muted">
          <span className="inline-flex items-center gap-2">
            <HardDrive className="size-4 text-copper" />
            พื้นที่รวม
          </span>
          <span>{pct}%</span>
        </div>
        <p className="display text-5xl leading-none">{used.toLocaleString("th-TH")}</p>
        <p className="mt-2 text-sm text-muted">MB จากโควตา {quota.toLocaleString("th-TH")} MB</p>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-paper">
          <div className="h-full rounded-full bg-copper" style={{ width: `${pct}%` }} />
        </div>
      </article>
      <article className="card flex flex-col justify-between p-5">
        <p className="text-sm text-muted">เว็บที่ดูแล</p>
        <p className="display text-5xl leading-none">{sites.length}</p>
        <p className="text-sm text-ok">{online} ออนไลน์</p>
      </article>
      <ul className="card md:col-span-3 divide-y divide-line">
        {sites.map((s) => (
          <li key={s.id} className="flex items-center justify-between gap-3 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-paper text-sm font-semibold text-copper">
                {s.domain.slice(0, 1).toUpperCase()}
              </span>
              <div>
                <p className="font-medium">{s.domain}</p>
                <p className="text-sm text-muted">{planOf(s.plan).name} · {s.diskMb} MB</p>
              </div>
            </div>
            <Status status={s.status} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Sites({
  sites,
  domain,
  plan,
  setDomain,
  setPlan,
  onAdd,
  onStatus,
}: {
  sites: Site[];
  domain: string;
  plan: PlanId;
  setDomain: (v: string) => void;
  setPlan: (v: PlanId) => void;
  onAdd: () => void;
  onStatus: (id: string, status: SiteStatus) => void;
}) {
  return (
    <section className="grid gap-4">
      <form
        className="card grid gap-3 p-4 md:grid-cols-[1fr_10rem_auto]"
        onSubmit={(e) => {
          e.preventDefault();
          onAdd();
        }}
      >
        <label className="grid gap-1 text-sm font-medium">
          โดเมนใหม่
          <input
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="shop.example"
            className="min-h-11 rounded-xl border border-line bg-paper px-3 font-normal"
          />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          แพ็กเกจ
          <select
            value={plan}
            onChange={(e) => setPlan(e.target.value as PlanId)}
            className="min-h-11 rounded-xl border border-line bg-paper px-3 font-normal"
          >
            {PLANS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-copper px-4 text-sm font-medium text-paper">
          <Plus className="size-4" />
          สร้าง
        </button>
      </form>
      <ul className="card divide-y divide-line">
        {sites.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <div>
              <p className="font-medium">{s.domain}</p>
              <p className="text-sm text-muted">
                {planOf(s.plan).name} · {s.diskMb} MB
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Status status={s.status} />
              <button
                type="button"
                className="min-h-11 rounded-xl bg-paper px-3 text-sm"
                onClick={() => onStatus(s.id, s.status === "suspended" ? "active" : "suspended")}
              >
                {s.status === "suspended" ? "เปิดใช้" : "ระงับ"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Plans({ current }: { current: PlanId }) {
  return (
    <section className="grid gap-3 md:grid-cols-2">
      {PLANS.map((p) => (
        <article key={p.id} className={`card p-5 ${p.id === current ? "ring-2 ring-copper" : ""}`}>
          <p className="text-sm text-muted">{p.tagline}</p>
          <h2 className="display text-2xl">{p.name}</h2>
          <p className="mt-2 text-lg">
            {p.monthly === 0 ? "ฟรี" : `${p.monthly.toLocaleString("th-TH")} บาท/เดือน`}
          </p>
          <p className="text-sm text-muted">
            {p.diskMb.toLocaleString("th-TH")} MB · {p.sites} เว็บ
          </p>
        </article>
      ))}
    </section>
  );
}

function Billing({ sites }: { sites: Site[] }) {
  const monthly = sites.reduce((n, s) => n + planOf(s.plan).monthly, 0);
  return (
    <section className="grid gap-3">
      <article className="card p-5">
        <p className="text-sm text-muted">ยอดเดโมเดือนนี้</p>
        <p className="display text-4xl">{monthly.toLocaleString("th-TH")} บาท</p>
        <p className="text-sm text-muted">ยังไม่เรียกเก็บจริง และไม่ส่งอีเมล</p>
      </article>
      <ul className="card divide-y divide-line">
        {sites.map((s) => (
          <li key={s.id} className="flex justify-between px-4 py-3 text-sm">
            <span>{s.domain}</span>
            <span>{planOf(s.plan).monthly === 0 ? "ฟรี" : `${planOf(s.plan).monthly} บาท`}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Status({ status }: { status: SiteStatus }) {
  const label = status === "active" ? "ใช้งาน" : status === "provisioning" ? "กำลังสร้าง" : "ระงับ";
  const tone =
    status === "active"
      ? "bg-ok/10 text-ok"
      : status === "provisioning"
        ? "bg-warn/10 text-warn"
        : "bg-paper text-muted";
  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${tone}`}>{label}</span>;
}
