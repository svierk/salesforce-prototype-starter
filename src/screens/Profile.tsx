import { useState } from 'react';
import { brand } from '../brand/brand';
import { Avatar, TopBar } from '../components/Ui';
import { account } from '../data/records';
import { useStore } from '../store';

export function Profile() {
  const { go, reset } = useStore();
  const [consents, setConsents] = useState({ app: true, email: true, phone: false, events: true });
  const toggle = (k: keyof typeof consents) => setConsents((c) => ({ ...c, [k]: !c[k] }));
  const rows: [string, string][] = [
    ['Email', account.PersonEmail],
    ['Mobile', account.PersonMobilePhone],
    ['Preferred partner', account.PreferredPartner__c],
    ['Language', 'English'],
    ['Communication style', account.CommunicationStyle__c],
    ['Interests', account.InterestAreas__c.split(';').join(', ')]
  ];
  const consentRows: [keyof typeof consents, string][] = [
    ['app', 'In-app messages'],
    ['email', 'Email'],
    ['phone', 'Phone'],
    ['events', 'Event invitations']
  ];
  return (
    <div className="screen profile">
      <TopBar title="Profile" onBack={() => go({ tab: 'home' })} />
      <div className="pad">
        <div className="contact-profile">
          <Avatar name={`${account.FirstName} ${account.LastName}`} size={72} />
          <h2>
            {account.FirstName} {account.LastName}
          </h2>
          <div className="muted small">
            {brand.product} owner · No. {brand.serial}
          </div>
        </div>
        <div className="card list">
          {rows.map(([k, v]) => (
            <div className="row" key={k}>
              <div className="row-main">
                <div className="row-label">{k}</div>
                <div className="row-value">{v}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="eyebrow section-title">Consents</div>
        <div className="card list">
          {consentRows.map(([k, label]) => (
            <label className="toggle row" key={k}>
              <span>{label}</span>
              <input type="checkbox" checked={consents[k]} onChange={() => toggle(k)} />
              <span className="switch" />
            </label>
          ))}
        </div>
        <p className="fine">Only your advisor and the concierge team see your preferences.</p>
        <button className="btn ghost" onClick={reset}>
          Sign out
        </button>
      </div>
    </div>
  );
}
