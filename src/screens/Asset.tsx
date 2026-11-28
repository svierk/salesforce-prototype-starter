import { useState } from 'react';
import { brand, images } from '../brand/brand';
import { Icon } from '../components/Icons';
import { Segmented, TopBar } from '../components/Ui';
import { asset, configuration, gallery, headlineStats, specs } from '../data/records';
import { useStore } from '../store';

type Angle = 'front34' | 'front' | 'side' | 'rear';
const ANGLES: { value: Angle; label: string; src: string }[] = [
  { value: 'front34', label: '3/4', src: images.front34 },
  { value: 'front', label: 'Front', src: images.front },
  { value: 'side', label: 'Side', src: images.side },
  { value: 'rear', label: 'Rear', src: images.rear }
];

export function Asset() {
  const { view, go } = useStore();
  const sub = (view.tab === 'asset' && view.sub) || 'config';
  return (
    <div className="screen asset">
      <TopBar title={`My ${brand.product.replace(`${brand.name} `, '')}`} />
      <Segmented
        value={sub}
        onChange={(s) => go({ tab: 'asset', sub: s })}
        options={[
          { value: 'config', label: 'Configuration' },
          { value: 'specs', label: 'Specs' },
          { value: 'gallery', label: 'Gallery' }
        ]}
      />
      {sub === 'config' && <Config />}
      {sub === 'specs' && <Specs />}
      {sub === 'gallery' && <Gallery />}
    </div>
  );
}

function Config() {
  const { go } = useStore();
  const [angle, setAngle] = useState<Angle>('front34');
  return (
    <div className="pad config-pad">
      <div className="stage">
        <div className="stage-imgs">
          {ANGLES.map((a) => (
            <img
              key={a.value}
              src={a.src}
              alt={`${brand.product} ${a.label}`}
              className={angle === a.value ? 'show' : ''}
            />
          ))}
        </div>
        <div className="angle-switch">
          {ANGLES.map((a) => (
            <button key={a.value} className={angle === a.value ? 'active' : ''} onClick={() => setAngle(a.value)}>
              {a.label}
            </button>
          ))}
        </div>
      </div>
      <div className="id-row">
        <div>
          <div className="eyebrow">Serial number</div>
          <div className="mono">{asset.SerialNumber}</div>
        </div>
        <div className="serial big">
          {brand.serial} / {brand.limitedTo}
        </div>
      </div>

      <div className="card list">
        {configuration.map((i) => (
          <div className="row" key={i.label}>
            {i.swatch ? (
              <span className="swatch" style={{ background: i.swatch }} />
            ) : (
              <Icon name="sparkle" size={18} className="accent-text" />
            )}
            <div className="row-main">
              <div className="row-label">{i.label}</div>
              <div className="row-value">{i.value}</div>
            </div>
            <span className="row-sub">{i.code}</span>
          </div>
        ))}
      </div>

      <div className="card list">
        <div className="eyebrow pad-s">Packages</div>
        {asset.Packages__c.split(';').map((p) => (
          <div className="row" key={p}>
            <Icon name="check" size={18} className="accent-text" />
            <div className="row-main">
              <div className="row-value">{p}</div>
            </div>
          </div>
        ))}
      </div>

      <a className="card link-card" href={brand.productUrl} target="_blank" rel="noreferrer">
        <span className="row-icon">
          <Icon name="cube" size={20} />
        </span>
        <div className="row-main">
          <div className="row-value">3D view in the configurator</div>
          <div className="row-label">Code {asset.ConfigurationCode__c} · opens the brand's website</div>
        </div>
        <Icon name="external" size={16} />
      </a>

      <button className="btn ghost" onClick={() => go({ tab: 'advisor', sub: 'chat' })}>
        <Icon name="chat" size={18} /> Discuss a change with your advisor
      </button>
      <p className="fine center">Configuration changes are possible until 15 Jan 2027.</p>
    </div>
  );
}

function Specs() {
  const { device } = useStore();
  const [open, setOpen] = useState<string>(specs[0].title);
  // tablet and web have room for every group at once
  const isOpen = (title: string) => device !== 'phone' || open === title;
  return (
    <div className="pad specs-pad">
      <div className="stats">
        {headlineStats.map(([value, label]) => (
          <div className="stat" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className="spec-groups">
        {specs.map((g) => (
          <div className={`card accordion ${isOpen(g.title) ? 'open' : ''}`} key={g.title}>
            <button
              className="acc-head"
              disabled={device !== 'phone'}
              onClick={() => setOpen(open === g.title ? '' : g.title)}
            >
              <span>{g.title}</span>
              {device === 'phone' && <Icon name="chevron" size={18} />}
            </button>
            {isOpen(g.title) && (
              <dl className="spec-table">
                {g.rows.map(([k, val]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{val}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        ))}
      </div>
      <p className="fine">Sample values. Values marked * are estimates.</p>
    </div>
  );
}

function Gallery() {
  const [zoom, setZoom] = useState<number | null>(null);
  return (
    <div className="pad gallery-pad">
      <div className="gallery">
        {gallery.map((g, i) => (
          <button key={g.Id} className={`g-card ${i % 5 === 0 ? 'wide' : ''}`} onClick={() => setZoom(i)}>
            <img src={g.Url} alt={g.Title} loading="lazy" />
            <span>{g.Title}</span>
          </button>
        ))}
      </div>
      <p className="fine">Photo credit: name the copyright holder here, e.g. “Photos: Meridian AG”.</p>
      {zoom !== null && (
        <div className="lightbox" onClick={() => setZoom(null)}>
          <button className="icon-btn close" aria-label="Close">
            <Icon name="close" />
          </button>
          <img src={gallery[zoom].Url} alt={gallery[zoom].Title} />
          <div className="lb-nav" onClick={(e) => e.stopPropagation()}>
            <button
              className="icon-btn"
              aria-label="Previous image"
              onClick={() => setZoom((zoom + gallery.length - 1) % gallery.length)}
            >
              <Icon name="back" />
            </button>
            <span className="lb-title">
              {gallery[zoom].Title} · {zoom + 1}/{gallery.length}
            </span>
            <button className="icon-btn" aria-label="Next image" onClick={() => setZoom((zoom + 1) % gallery.length)}>
              <Icon name="chevron" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
