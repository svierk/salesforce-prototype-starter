import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { brand } from './brand/brand';
import { Logo } from './brand/Logo';
import { Icon } from './components/Icons';
import { Inspector } from './components/Inspector';
import { Avatar } from './components/Ui';
import { account, advisor } from './data/records';
import { Advisor } from './screens/Advisor';
import { Asset } from './screens/Asset';
import { Guides } from './screens/Guides';
import { Home } from './screens/Home';
import { Invite, Verify, Welcome } from './screens/Onboarding';
import { Profile } from './screens/Profile';
import { useStore, type Device, type Phase, type Tab, type View } from './store';

const TABS: { tab: Tab; label: string; icon: string }[] = [
  { tab: 'home', label: 'Home', icon: 'home' },
  { tab: 'asset', label: 'My Aero', icon: 'car' },
  { tab: 'guides', label: 'Guides', icon: 'book' },
  { tab: 'advisor', label: 'Advisor', icon: 'chat' }
];

/** Device sizes in CSS pixels: iPhone 15 Pro, iPad Pro 11" in landscape, a laptop browser window. */
const SIZES: Record<Device, { width: number; height: number }> = {
  phone: { width: 393, height: 852 },
  tablet: { width: 1194, height: 834 },
  web: { width: 1280, height: 820 }
};
const DEVICE_LABELS: Record<Device, [icon: string, label: string]> = {
  phone: ['smartphone', 'Phone'],
  tablet: ['tablet', 'Tablet'],
  web: ['browser', 'Web']
};
const PANEL_WIDTH = 420;
const GAP = 48;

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

/** Phone navigation: a tab bar at the bottom. */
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

/** Tablet navigation: a sidebar with the brand, the sections and the personal contact. */
function Sidebar() {
  const { view, go, unread } = useStore();
  return (
    <nav className="sidebar">
      <div className="side-brand">
        <Logo width={64} />
        <span>{brand.name}</span>
      </div>
      <div className="side-nav">
        {TABS.map((t) => (
          <button
            key={t.tab}
            className={view.tab === t.tab ? 'active' : ''}
            onClick={() => go({ tab: t.tab } as never)}
          >
            <Icon name={t.icon} size={20} />
            <span>{t.label}</span>
            {t.tab === 'advisor' && unread > 0 && <span className="badge">{unread}</span>}
          </button>
        ))}
      </div>
      <button className="side-contact" onClick={() => go({ tab: 'advisor' })}>
        <Avatar name={advisor.Name} accent size={36} />
        <span>
          <strong>{advisor.Name}</strong>
          <span className="online small">
            <span /> Your advisor
          </span>
        </span>
      </button>
      <ProfileButton className="side-profile" withName />
    </nav>
  );
}

/** Web navigation: a top bar with the brand, the sections, the contact and the profile. */
function WebNav() {
  const { view, go, unread } = useStore();
  return (
    <nav className="webnav">
      <div className="web-brand">
        <Logo width={52} />
        <span>{brand.name}</span>
      </div>
      <div className="web-links">
        {TABS.map((t) => (
          <button
            key={t.tab}
            className={view.tab === t.tab ? 'active' : ''}
            onClick={() => go({ tab: t.tab } as never)}
          >
            {t.label}
            {t.tab === 'advisor' && unread > 0 && <span className="badge">{unread}</span>}
          </button>
        ))}
      </div>
      <button className="web-contact" onClick={() => go({ tab: 'advisor', sub: 'chat' })}>
        <Avatar name={advisor.Name} accent size={30} />
        <span>{advisor.Name}</span>
      </button>
      <ProfileButton className="web-profile" />
    </nav>
  );
}

function ProfileButton({ className, withName }: { className: string; withName?: boolean }) {
  const { view, go } = useStore();
  const name = `${account.FirstName} ${account.LastName}`;
  return (
    <button
      className={`${className} ${view.tab === 'home' && view.sub === 'profile' ? 'active' : ''}`}
      onClick={() => go({ tab: 'home', sub: 'profile' })}
      aria-label="Profile"
    >
      <Avatar name={name} size={32} />
      {withName && <span>{name}</span>}
    </button>
  );
}

/**
 * Remount key for screen transitions. Beside a list (guides, advisor), the
 * list stays in place on tablet and web while the detail changes.
 */
function screenKey(phase: Phase, view: View, device: Device) {
  if (device !== 'phone' && (view.tab === 'guides' || view.tab === 'advisor')) return `${phase}-${view.tab}`;
  return phase + JSON.stringify(view);
}

/** The path the web view shows in its address bar. */
function pathFor(phase: Phase, view: View) {
  if (phase === 'invite') return '/invitation';
  if (phase === 'verify') return '/sign-in';
  if (phase === 'welcome') return '/welcome';
  const rest =
    'sub' in view && view.sub ? `/${view.sub}` : 'articleId' in view && view.articleId ? `/${view.articleId}` : '';
  return view.tab === 'home' && !rest ? '/' : `/${view.tab}${rest}`;
}

function StatusBar({ device }: { device: Device }) {
  return (
    <div className="statusbar">
      <span>{device === 'tablet' ? '9:41  Sat 28 Nov' : '9:41'}</span>
      {device === 'phone' && <span className="island" />}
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
  );
}

function BrowserBar() {
  const { phase, view } = useStore();
  return (
    <div className="browserbar">
      <span className="lights">
        <i />
        <i />
        <i />
      </span>
      <span className="nav-arrows">
        <Icon name="back" size={16} />
        <Icon name="chevron" size={16} />
      </span>
      <span className="address">
        <Icon name="lock" size={12} />
        {brand.webHost}
        <span className="path">{pathFor(phase, view)}</span>
      </span>
      <span className="nav-arrows">
        <Icon name="reset" size={14} />
      </span>
    </div>
  );
}

function DeviceFrame() {
  const { device, phase, view, toast } = useStore();
  const scroller = useRef<HTMLDivElement>(null);
  const app = phase === 'app';
  const isChat = app && view.tab === 'advisor' && view.sub === 'chat';
  // list and detail scroll inside their columns on tablet and web
  const fixed = isChat || (device !== 'phone' && app && (view.tab === 'guides' || view.tab === 'advisor'));
  const key = screenKey(phase, view, device);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [key]);

  return (
    <div className={`device ${device} ${device === 'phone' ? '' : 'wide'}`}>
      {device === 'web' ? <BrowserBar /> : <StatusBar device={device} />}
      <div className="device-body">
        {device === 'tablet' && app && <Sidebar />}
        {device === 'web' && app && <WebNav />}
        <div className={`viewport ${fixed ? 'no-scroll' : ''}`} ref={scroller}>
          <div className="fade-in" key={key}>
            <Screen />
          </div>
        </div>
      </div>
      {device === 'phone' && app && !isChat && <TabBar />}
      {toast && <div className="toast">{toast}</div>}
      {device !== 'web' && <div className="home-indicator" />}
    </div>
  );
}

/** Shown when brand.devices lists more than one device. */
function DeviceSwitch() {
  const { device, setDevice } = useStore();
  if (brand.devices.length < 2) return null;
  return (
    <div className="device-switch" role="tablist" aria-label="Device">
      {brand.devices.map((d) => (
        <button
          key={d}
          role="tab"
          aria-selected={device === d}
          className={device === d ? 'active' : ''}
          onClick={() => setDevice(d)}
        >
          <Icon name={DEVICE_LABELS[d][0]} size={16} /> {DEVICE_LABELS[d][1]}
        </button>
      ))}
    </div>
  );
}

/**
 * Fits device and panel into the window: CSS zoom (not transform), so the
 * layout boxes shrink too and nothing can overlap.
 */
function useStageZoom(device: Device, inspector: boolean, bare: boolean) {
  const main = useRef<HTMLElement>(null);
  const [zoom, setZoom] = useState(1);
  useLayoutEffect(() => {
    const fit = () => {
      const el = main.current;
      if (!el || bare || window.innerWidth <= 600) return setZoom(1);
      const { width, height } = SIZES[device];
      const needW = width + (inspector ? GAP + PANEL_WIDTH : 0) + 24;
      const needH = height + 24;
      const top = el.getBoundingClientRect().top;
      const availW = window.innerWidth - 56;
      const availH = window.innerHeight - top - 24;
      setZoom(Math.min(1, availW / needW, availH / needH));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [device, inspector, bare]);
  return { main, zoom };
}

/**
 * Desktop: a header bar in the normal flow, then the device and the data panel.
 * Nothing is position: fixed, so nothing can overlap the device at any window size.
 * A real phone or tablet: the app alone, full screen.
 */
export default function App() {
  const { device, bare } = useStore();
  const [inspector, setInspector] = useState(() => window.innerWidth > 1100);
  const { main, zoom } = useStageZoom(device, inspector, bare);
  return (
    <div className={`stage-root ${bare ? 'bare' : ''}`}>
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
        <DeviceSwitch />
        <button className="insp-toggle" onClick={() => setInspector((v) => !v)}>
          <Icon name={inspector ? 'close' : 'database'} size={16} /> {inspector ? 'Close panel' : 'Salesforce data'}
        </button>
      </header>
      <main className="desk-main" ref={main} style={{ zoom }}>
        <DeviceFrame />
        {inspector && !bare && <Inspector />}
      </main>
    </div>
  );
}
