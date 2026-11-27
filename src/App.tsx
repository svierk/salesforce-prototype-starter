import { useEffect, useRef, useState } from 'react';
import { brand } from './brand/brand';
import { Logo } from './brand/Logo';
import { Icon } from './components/Icons';
import { Inspector } from './components/Inspector';
import { Advisor } from './screens/Advisor';
import { Asset } from './screens/Asset';
import { Guides } from './screens/Guides';
import { Home } from './screens/Home';
import { Invite, Verify, Welcome } from './screens/Onboarding';
import { Profile } from './screens/Profile';
import { useStore, type Tab } from './store';

const TABS: { tab: Tab; label: string; icon: string }[] = [
  { tab: 'home', label: 'Home', icon: 'home' },
  { tab: 'asset', label: 'My Aero', icon: 'car' },
  { tab: 'guides', label: 'Guides', icon: 'book' },
  { tab: 'advisor', label: 'Advisor', icon: 'chat' }
];

function Screen() {
  const { phase, view } = useStore();
  if (phase === 'invite') return <Invite />;
  if (phase === 'verify') return <Verify />;
  if (phase === 'welcome') return <Welcome />;
  if (view.tab === 'home') return view.sub === 'profile' ? <Profile /> : <Home />;
  if (view.tab === 'asset') return <Asset />;
  if (view.tab === 'guides') return <Guides />;
  return <Advisor />;
}

function TabBar() {
  const { view, go, unread } = useStore();
  return (
    <nav className="tabbar">
      {TABS.map((t) => (
        <button key={t.tab} className={view.tab === t.tab ? 'active' : ''} onClick={() => go({ tab: t.tab } as never)}>
          <span className="tab-icon">
            <Icon name={t.icon} size={22} />
            {t.tab === 'advisor' && unread > 0 && <span className="dot-badge" />}
          </span>
          {t.label}
        </button>
      ))}
    </nav>
  );
}

function Phone() {
  const { phase, view, toast } = useStore();
  const scroller = useRef<HTMLDivElement>(null);
  const isChat = phase === 'app' && view.tab === 'advisor' && view.sub === 'chat';
  const key = phase + JSON.stringify(view);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [key]);

  return (
    <div className="phone">
      <div className="statusbar">
        <span>9:41</span>
        <span className="island" />
        <span className="sb-icons">
          <svg width="18" height="11" viewBox="0 0 18 11" fill="currentColor">
            <rect x="0" y="7" width="3" height="4" rx="1" />
            <rect x="5" y="5" width="3" height="6" rx="1" />
            <rect x="10" y="2.5" width="3" height="8.5" rx="1" />
            <rect x="15" y="0" width="3" height="11" rx="1" />
          </svg>
          <svg width="25" height="12" viewBox="0 0 25 12" fill="none" stroke="currentColor">
            <rect x="0.5" y="0.5" width="21" height="11" rx="3" opacity="0.5" />
            <rect x="2" y="2" width="16" height="8" rx="1.5" fill="currentColor" />
            <path d="M23 4v4" opacity="0.5" />
          </svg>
        </span>
      </div>
      <div className={`viewport ${isChat ? 'no-scroll' : ''}`} ref={scroller}>
        <div className="fade-in" key={key}>
          <Screen />
        </div>
      </div>
      {phase === 'app' && !isChat && <TabBar />}
      {toast && <div className="toast">{toast}</div>}
      <div className="home-indicator" />
    </div>
  );
}

/**
 * Desktop: a header bar in the normal flow, then the phone and the data panel.
 * Nothing is position: fixed, so nothing can overlap the phone at any window size.
 * Phones (≤ 600 px): the app alone, full screen.
 */
export default function App() {
  const [inspector, setInspector] = useState(() => window.innerWidth > 1100);
  return (
    <div className="stage-root">
      <header className="desk-bar">
        <div className="desk-brand">
          <Logo width={58} />
          <div>
            <span className="desk-title">
              {brand.product} · {brand.appTitle}
            </span>
            <span className="desk-sub">Clickable prototype · Salesforce-shaped data</span>
          </div>
        </div>
        <button className="insp-toggle" onClick={() => setInspector((v) => !v)}>
          <Icon name={inspector ? 'close' : 'database'} size={16} /> {inspector ? 'Close panel' : 'Salesforce data'}
        </button>
      </header>
      <main className="desk-main">
        <Phone />
        {inspector && <Inspector />}
      </main>
    </div>
  );
}
