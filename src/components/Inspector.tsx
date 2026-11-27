import { useState } from 'react';
import { blocksFor, JUMPS } from '../data/inspector';
import { useStore } from '../store';
import { Icon } from './Icons';

/** Desktop side panel: the Salesforce records behind the current screen, and presenter shortcuts. */
export function Inspector() {
  const { phase, view, cases, chat, reset, setPhase, go } = useStore();
  const blocks = blocksFor({ phase, view, cases, chat });
  const [tab, setTab] = useState<'data' | 'presenter'>('data');
  return (
    <aside className="inspector">
      <div className="insp-tabs">
        <button className={tab === 'data' ? 'active' : ''} onClick={() => setTab('data')}>
          <Icon name="database" size={16} /> Salesforce data
        </button>
        <button className={tab === 'presenter' ? 'active' : ''} onClick={() => setTab('presenter')}>
          <Icon name="sparkle" size={16} /> Presenter
        </button>
      </div>
      {tab === 'data' ? (
        <div className="insp-body">
          <p className="insp-intro">
            The records behind this screen. The real app reads them through the Salesforce API - here they are mock
            data.
          </p>
          {blocks.map((b) => (
            <div className="insp-block" key={b.label}>
              <div className="insp-head">
                <strong>{b.label}</strong>
                <span>{b.api}</span>
              </div>
              <pre className="soql">{b.query}</pre>
              <pre className="json">{JSON.stringify(b.data, null, 2)}</pre>
            </div>
          ))}
        </div>
      ) : (
        <div className="insp-body">
          <p className="insp-intro">
            Shortcuts for the presentation. Deep links work in the URL too, e.g. #asset/specs.
          </p>
          <div className="insp-group">
            <strong>Jump to</strong>
            <div className="jump">
              <button onClick={reset}>Invitation</button>
              {JUMPS.map((j) => (
                <button
                  key={j.label}
                  onClick={() => {
                    setPhase('app');
                    go(j.view);
                  }}
                >
                  {j.label}
                </button>
              ))}
            </div>
          </div>
          <button className="insp-reset" onClick={reset}>
            <Icon name="reset" size={16} /> Reset the demo
          </button>
        </div>
      )}
    </aside>
  );
}
