import { useEffect, useState } from 'react';
import { brand, images } from '../brand/brand';
import { Logo } from '../brand/Logo';
import { Icon } from '../components/Icons';
import { account, advisor } from '../data/records';
import { useStore } from '../store';

/** Invitation-only access: the advisor enables the customer; there is no self-registration. */
export function Invite() {
  const { setPhase } = useStore();
  return (
    <div className="screen onboarding invite">
      <img className="invite-bg" src={images.hero} alt={brand.product} />
      <div className="invite-top">
        <Logo width={96} />
        <h1 className="brand-title">{brand.name}</h1>
        <div className="eyebrow">{brand.tagline}</div>
      </div>
      <div className="invite-body">
        <p className="lead">
          Dear {account.FirstName} {account.LastName},
          <br />
          you are invited.
        </p>
        <p className="muted">
          {advisor.Name}, your personal client advisor, has enabled exclusive access to your {brand.product} No.{' '}
          {brand.serial}.
        </p>
        <div className="invite-code">
          <Icon name="lock" size={16} /> Personal access · not transferable
        </div>
        <button className="btn primary" onClick={() => setPhase('verify')}>
          Accept invitation
        </button>
        <p className="fine">Access by invitation only. Self-registration is not possible.</p>
      </div>
    </div>
  );
}

export function Verify() {
  const { setPhase, device } = useStore();
  // a browser signs in with a passkey, a phone or tablet with Face ID
  const bio = device === 'web' ? 'a passkey' : 'Face ID';
  const [digits, setDigits] = useState('');
  const [faceId, setFaceId] = useState<'idle' | 'scanning' | 'done'>('idle');
  const code = '042250';

  // the SMS code "arrives" and fills itself in
  useEffect(() => {
    if (digits.length >= code.length) return;
    const t = window.setTimeout(() => setDigits(code.slice(0, digits.length + 1)), digits.length === 0 ? 900 : 110);
    return () => clearTimeout(t);
  }, [digits]);

  const startFace = () => {
    setFaceId('scanning');
    window.setTimeout(() => setFaceId('done'), 1400);
    window.setTimeout(() => setPhase('welcome'), 2200);
  };

  const complete = digits.length === code.length;
  return (
    <div className="screen onboarding verify">
      <div className="verify-head">
        <button className="icon-btn back" onClick={() => setPhase('invite')} aria-label="Back">
          <Icon name="back" />
        </button>
        <Logo width={58} />
        <span className="icon-btn ghost" />
      </div>
      <div className="step">Step 1 of 2</div>
      <h2>Confirm your identity</h2>
      <p className="muted">
        We sent a code to the mobile number on file, {account.PersonMobilePhone.slice(0, 7)} ••• ••42.
      </p>
      <div className="otp">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={digits[i] ? 'filled' : ''}>
            {digits[i] ?? ''}
          </span>
        ))}
      </div>
      {complete && (
        <div className="verified">
          <Icon name="check" size={16} /> Code confirmed
        </div>
      )}

      <div className={`face-card ${complete ? '' : 'disabled'}`}>
        <div className="step">Step 2 of 2</div>
        <div className={`face-icon ${faceId}`}>
          <Icon name={faceId === 'done' ? 'check' : device === 'web' ? 'key' : 'face'} size={44} />
        </div>
        <p>
          {device === 'web'
            ? 'Create a passkey to sign in next time with your fingerprint or face - no password needed.'
            : 'Turn on Face ID to open the app with a glance - no password needed.'}
        </p>
        <button className="btn primary" disabled={!complete || faceId !== 'idle'} onClick={startFace}>
          {faceId === 'idle'
            ? device === 'web'
              ? `Create ${bio}`
              : `Turn on ${bio}`
            : faceId === 'scanning'
              ? 'Checking …'
              : 'Turned on'}
        </button>
      </div>
    </div>
  );
}

export function Welcome() {
  const { setPhase } = useStore();
  return (
    <div className="screen onboarding welcome">
      <div className="welcome-inner">
        <Logo width={84} />
        <h2>Welcome, {account.FirstName}.</h2>
        <p className="muted">You are now one of {brand.limitedTo}.</p>
        <div className="plaque">
          <span>{brand.name}</span>
          <strong>{brand.serial}</strong>
          <span>/ {brand.limitedTo}</span>
        </div>
        <img className="welcome-img" src={images.front34} alt={brand.product} />
        <p className="muted small">
          Your client advisor <strong>{advisor.Name}</strong> is with you from today until the handover and beyond.
        </p>
      </div>
      <button className="btn primary" onClick={() => setPhase('app')}>
        Get started
      </button>
    </div>
  );
}
