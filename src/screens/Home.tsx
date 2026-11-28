import { brand, images } from '../brand/brand';
import { Logo } from '../brand/Logo';
import { Icon } from '../components/Icons';
import { Avatar } from '../components/Ui';
import { account, advisor, asset, DEMO_TODAY, journey, nextEvent } from '../data/records';
import { useStore } from '../store';

const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

function daysUntil(date: string) {
  return Math.max(0, Math.round((new Date(date).getTime() - new Date(DEMO_TODAY).getTime()) / 86400000));
}

export function Home() {
  const { go, chat, unread } = useStore();
  const done = journey.filter((j) => j.Status__c === 'Done').length;
  const nextStep = journey.find((j) => j.Status__c !== 'Done');
  const lastAdvisor = [...chat].reverse().find((m) => m.from === 'advisor');

  return (
    <div className="screen home">
      <header className="app-head">
        <Logo width={64} />
        <button className="avatar-btn" onClick={() => go({ tab: 'home', sub: 'profile' })} aria-label="Profile">
          <Avatar name={`${account.FirstName} ${account.LastName}`} size={38} />
        </button>
      </header>

      <section className="hero" onClick={() => go({ tab: 'asset' })}>
        <img src={images.front34} alt={`Your ${brand.product}`} />
        <div className="hero-overlay">
          <div className="eyebrow">Good afternoon, {account.FirstName}</div>
          <h1>Your {brand.product.replace(`${brand.name} `, '')}</h1>
          <div className="hero-meta">
            <span className="serial">
              No. {brand.serial} / {brand.limitedTo}
            </span>
            <span className="dot" />
            <span>Graphite matte</span>
          </div>
        </div>
      </section>

      <section className="card journey-card">
        <div className="card-head">
          <span className="eyebrow">My journey</span>
          <span className="pill accent">{asset.JourneyStage__c}</span>
        </div>
        <div className="countdown">
          <strong>{daysUntil(asset.PlannedHandoverDate__c)}</strong>
          <span>days until your handover on {fmt(asset.PlannedHandoverDate__c)}</span>
        </div>
        <div className="progress">
          {journey.map((j, i) => (
            <span key={j.Id} className={i < done ? 'on' : i === done ? 'next' : ''} />
          ))}
        </div>
        <ul className="timeline">
          {journey.map((j) => (
            <li key={j.Id} className={j.Status__c === 'Done' ? 'done' : j.Id === nextStep?.Id ? 'current' : ''}>
              <span className="tl-dot" />
              <span className="tl-name">{j.Name}</span>
              <span className="tl-date">{fmt(j.Date__c)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card contact-card" onClick={() => go({ tab: 'advisor', sub: 'chat' })}>
        <Avatar name={advisor.Name} accent />
        <div className="contact-preview">
          <div className="contact-name">
            {advisor.Name} {unread > 0 && <span className="badge">{unread}</span>}
          </div>
          <div className="muted clamp">{lastAdvisor?.text}</div>
        </div>
        <Icon name="chevron" size={18} />
      </section>

      <div className="tiles">
        <button className="tile" onClick={() => go({ tab: 'asset', sub: 'specs' })}>
          <Icon name="car" />
          <span>Technical data</span>
        </button>
        <button className="tile" onClick={() => go({ tab: 'guides' })}>
          <Icon name="book" />
          <span>Guides</span>
        </button>
        <button className="tile" onClick={() => go({ tab: 'advisor', sub: 'requests' })}>
          <Icon name="calendar" />
          <span>My requests</span>
        </button>
        <button className="tile" onClick={() => go({ tab: 'asset', sub: 'gallery' })}>
          <Icon name="sparkle" />
          <span>Gallery</span>
        </button>
      </div>

      <section className="card event-card">
        <div className="eyebrow">Next appointment</div>
        <h3>{nextEvent.Campaign.Name}</h3>
        <div className="muted small">
          <Icon name="calendar" size={14} /> 12 December 2026, 6:30 pm
          <br />
          <Icon name="pin" size={14} /> {nextEvent.Campaign.Location__c}
        </div>
        <span className="pill">{nextEvent.Status}</span>
      </section>
    </div>
  );
}
