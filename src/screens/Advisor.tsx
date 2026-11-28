import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/Icons';
import { Avatar, TopBar } from '../components/Ui';
import { advisor, type CaseRecord, type CaseStatus, type CaseType } from '../data/records';
import { useStore } from '../store';

export function Advisor() {
  const { view, device } = useStore();
  const sub = view.tab === 'advisor' ? view.sub : undefined;
  // tablet and web: the advisor's profile beside the chat, which is always open
  if (device !== 'phone')
    return (
      <div className="split advisor-split">
        <div className="split-list">
          <Overview />
        </div>
        <div className="split-detail fade-in" key={sub === 'requests' ? 'requests' : 'chat'}>
          {sub === 'requests' ? <Requests /> : <Chat />}
        </div>
      </div>
    );
  if (sub === 'chat') return <Chat />;
  if (sub === 'requests') return <Requests />;
  return <Overview />;
}

type Sheet = null | 'appointment' | 'problem';
const firstName = advisor.Name.split(' ')[0];

function Overview() {
  const { go, cases, unread, createCase, showToast } = useStore();
  const [sheet, setSheet] = useState<Sheet>(null);
  const open = cases.filter((c) => c.Status !== 'Closed');
  return (
    <div className="screen advisor">
      <TopBar title="Your advisor" />
      <div className="pad">
        <div className="contact-profile">
          <Avatar name={advisor.Name} accent size={84} />
          <h2>{advisor.Name}</h2>
          <div className="muted">{advisor.Title}</div>
          <div className="online">
            <span /> Available now
          </div>
          <div className="contact-actions">
            <button onClick={() => go({ tab: 'advisor', sub: 'chat' })}>
              <Icon name="chat" />
              Message
              {unread > 0 && <span className="badge">{unread}</span>}
            </button>
            <button onClick={() => showToast(`Calling ${advisor.Name} …`)}>
              <Icon name="phone" />
              Call
            </button>
            <button
              onClick={() =>
                createCase('Callback requested', 'Question', 'Please call me back today when it suits you.')
              }
            >
              <Icon name="reset" />
              Callback
            </button>
          </div>
        </div>

        <div className="card list">
          <div className="row">
            <Icon name="pin" size={18} />
            <div className="row-main">
              <div className="row-label">Market</div>
              <div className="row-value">{advisor.Market__c}</div>
            </div>
          </div>
          <div className="row">
            <Icon name="calendar" size={18} />
            <div className="row-main">
              <div className="row-label">Availability</div>
              <div className="row-value">{advisor.Availability__c}</div>
            </div>
          </div>
          <div className="row">
            <Icon name="chat" size={18} />
            <div className="row-main">
              <div className="row-label">Languages</div>
              <div className="row-value">{advisor.Languages__c}</div>
            </div>
          </div>
        </div>

        <div className="eyebrow section-title">How can I help?</div>
        <div className="actions-grid">
          <button className="action" onClick={() => setSheet('appointment')}>
            <Icon name="calendar" />
            <strong>Book an appointment</strong>
            <span>Atelier, training, design studio</span>
          </button>
          <button className="action" onClick={() => setSheet('problem')}>
            <Icon name="alert" />
            <strong>Report a problem</strong>
            <span>Warning light, breakdown, damage</span>
          </button>
        </div>

        <button className="card requests-link" onClick={() => go({ tab: 'advisor', sub: 'requests' })}>
          <div>
            <strong>My requests</strong>
            <div className="muted small">
              {open.length} open · {cases.length} total
            </div>
          </div>
          <Icon name="chevron" size={18} />
        </button>

        <p className="fine">Behind the scenes, the central concierge team supports you around the clock.</p>
      </div>
      {sheet && <RequestSheet kind={sheet} onClose={() => setSheet(null)} />}
    </div>
  );
}

const APPOINTMENTS = [
  'Atelier tour & handover preparation',
  'Driver training',
  'Design studio session',
  'Home charging consultation'
];
const PROBLEMS = ['Warning light in the display', 'Breakdown', 'Damage to the car', 'Something else'];
const DATES = ['Mon 7 Dec', 'Wed 9 Dec', 'Fri 11 Dec', 'Tue 15 Dec'];

function RequestSheet({ kind, onClose }: { kind: Exclude<Sheet, null>; onClose: () => void }) {
  const { createCase, go } = useStore();
  const options = kind === 'appointment' ? APPOINTMENTS : PROBLEMS;
  const [choice, setChoice] = useState(options[0]);
  const [date, setDate] = useState(DATES[1]);
  const [location, setLocation] = useState(true);

  const submit = () => {
    const type: CaseType = kind === 'appointment' ? 'Service request' : 'Problem';
    const text =
      kind === 'appointment'
        ? `Appointment request: ${choice}, preferred date ${date}`
        : `Problem report: ${choice}${location ? ' (location shared)' : ''}`;
    createCase(choice, type, text);
    onClose();
    go({ tab: 'advisor', sub: 'chat' });
  };

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="grabber" />
        <h3>{kind === 'appointment' ? 'Book an appointment' : 'Report a problem'}</h3>
        <div className="options">
          {options.map((o) => (
            <button key={o} className={choice === o ? 'option active' : 'option'} onClick={() => setChoice(o)}>
              <span className="radio" />
              {o}
            </button>
          ))}
        </div>
        {kind === 'appointment' ? (
          <>
            <div className="eyebrow">Preferred date</div>
            <div className="chips">
              {DATES.map((d) => (
                <button key={d} className={date === d ? 'chip active' : 'chip'} onClick={() => setDate(d)}>
                  {d}
                </button>
              ))}
            </div>
          </>
        ) : (
          <label className="toggle">
            <span>
              <strong>Share location</strong>
              <span className="muted small">Helps with roadside assistance</span>
            </span>
            <input type="checkbox" checked={location} onChange={(e) => setLocation(e.target.checked)} />
            <span className="switch" />
          </label>
        )}
        <button className="btn primary" onClick={submit}>
          Send to {firstName}
        </button>
      </div>
    </div>
  );
}

const QUICK = ['When will my car be built?', 'How do I charge at home?', 'Book a driver training'];

function Chat() {
  const { chat, typing, sendMessage, go, view, device } = useStore();
  const initialDraft = view.tab === 'advisor' ? (view.draft ?? '') : '';
  const [draft, setDraft] = useState(initialDraft);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [chat.length, typing]);

  useEffect(() => {
    if (initialDraft) inputRef.current?.focus();
  }, [initialDraft]);

  const send = (t: string) => {
    sendMessage(t);
    setDraft('');
  };

  return (
    <div className="screen chat">
      <header className="chat-head">
        {device === 'phone' && (
          <button className="icon-btn" onClick={() => go({ tab: 'advisor' })} aria-label="Back">
            <Icon name="back" />
          </button>
        )}
        <Avatar name={advisor.Name} accent size={38} />
        <div>
          <strong>{advisor.Name}</strong>
          <div className="online small">
            <span /> {typing ? 'typing …' : 'online'}
          </div>
        </div>
      </header>
      <div className="messages">
        <div className="e2e">
          <Icon name="lock" size={12} /> End-to-end encrypted · only you and your concierge team
        </div>
        {chat.map((m) =>
          m.from === 'system' ? (
            <div key={m.id} className="day">
              {m.text}
            </div>
          ) : (
            <div key={m.id} className={`bubble ${m.from}`}>
              {m.text}
              <span className="time">{m.time}</span>
            </div>
          )
        )}
        {typing && (
          <div className="bubble advisor typing">
            <i />
            <i />
            <i />
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div className="quick">
        {QUICK.map((q) => (
          <button key={q} className="chip" onClick={() => send(q)}>
            {q}
          </button>
        ))}
      </div>
      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
      >
        <input
          ref={inputRef}
          placeholder={`Message ${firstName} …`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button type="submit" disabled={!draft.trim()} aria-label="Send">
          <Icon name="send" size={18} />
        </button>
      </form>
    </div>
  );
}

const STEPS: CaseStatus[] = ['New', 'In progress (central)', 'In progress (local)', 'Closed'];

function CaseCard({ c }: { c: CaseRecord }) {
  const step = STEPS.indexOf(c.Status);
  return (
    <div className="card case">
      <div className="case-top">
        <span className={`pill ${c.Type === 'Problem' ? 'red' : c.Status === 'Closed' ? '' : 'accent'}`}>{c.Type}</span>
        <span className="muted small">#{c.CaseNumber}</span>
      </div>
      <strong>{c.Subject}</strong>
      <div className="case-steps">
        {STEPS.map((s, i) => (
          <span key={s} className={i <= step ? 'on' : ''} />
        ))}
      </div>
      <div className="case-meta">
        <span>{c.Status}</span>
        <span className="muted">{c.Owner}</span>
      </div>
    </div>
  );
}

function Requests() {
  const { cases, go, device } = useStore();
  return (
    <div className="screen requests">
      <TopBar
        title="My requests"
        onBack={() => go(device === 'phone' ? { tab: 'advisor' } : { tab: 'advisor', sub: 'chat' })}
      />
      <div className="pad">
        <p className="muted small">
          Every request is taken in centrally by the concierge team and handed to your advisor on site when needed.
        </p>
        {cases.map((c) => (
          <CaseCard key={c.Id} c={c} />
        ))}
      </div>
    </div>
  );
}
