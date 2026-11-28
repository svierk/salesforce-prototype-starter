import { useMemo, useState } from 'react';
import { brand, images } from '../brand/brand';
import { Icon } from '../components/Icons';
import { TopBar } from '../components/Ui';
import { articles, CATEGORIES } from '../data/knowledge';
import { useStore } from '../store';

export function Guides() {
  const { view, device } = useStore();
  const articleId = view.tab === 'guides' ? view.articleId : undefined;
  // tablet and web: the list beside the open article
  if (device !== 'phone') {
    const id = articleId ?? articles[0].Id;
    return (
      <div className="split">
        <div className="split-list">
          <GuideIndex />
        </div>
        <div className="split-detail fade-in" key={id}>
          <Article id={id} />
        </div>
      </div>
    );
  }
  return articleId ? <Article id={articleId} /> : <GuideIndex />;
}

function GuideIndex() {
  const { go, view, device } = useStore();
  const activeId = device === 'phone' ? undefined : (view.tab === 'guides' && view.articleId) || articles[0].Id;
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<string | null>(null);

  const hits = useMemo(() => {
    const term = q.trim().toLowerCase();
    return articles.filter((a) => {
      if (cat && a.Category !== cat) return false;
      if (!term) return true;
      const hay = [a.Title, a.Summary, ...a.sections.flatMap((s) => [s.heading, ...s.body])].join(' ').toLowerCase();
      return hay.includes(term);
    });
  }, [q, cat]);

  return (
    <div className="screen guides">
      <TopBar title="Guides" />
      <div className="pad">
        <div className="guides-cover">
          <img src={images.rear} alt="" />
          <div>
            <div className="eyebrow">Digital owner's manual</div>
            <h3>{brand.product}</h3>
            <div className="muted small">Edition 11.2026 · English</div>
          </div>
        </div>
        <label className="search">
          <Icon name="search" size={18} />
          <input placeholder="Search, e.g. charging" value={q} onChange={(e) => setQ(e.target.value)} />
          {q && (
            <button onClick={() => setQ('')} aria-label="Clear search">
              <Icon name="close" size={16} />
            </button>
          )}
        </label>
        <div className="chips">
          <button className={!cat ? 'chip active' : 'chip'} onClick={() => setCat(null)}>
            All
          </button>
          {CATEGORIES.map((c) => (
            <button key={c} className={cat === c ? 'chip active' : 'chip'} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>

        <div className="card list">
          {hits.map((a) => (
            <button
              className={`row link ${a.Id === activeId ? 'active' : ''}`}
              key={a.Id}
              onClick={() => go({ tab: 'guides', articleId: a.Id })}
            >
              <span className="row-icon">
                <Icon name={a.icon} size={20} />
              </span>
              <div className="row-main">
                <div className="row-value">{a.Title}</div>
                <div className="row-label">{a.Summary}</div>
              </div>
              <Icon name="chevron" size={16} />
            </button>
          ))}
          {hits.length === 0 && (
            <div className="empty">
              No results for “{q}”.
              <button
                className="btn ghost small"
                onClick={() => go({ tab: 'advisor', sub: 'chat', draft: `I have a question: ${q}` })}
              >
                Ask your advisor
              </button>
            </div>
          )}
        </div>
        <p className="fine">Sample content. Replace with the customer's manual or help centre topics.</p>
      </div>
    </div>
  );
}

function Article({ id }: { id: string }) {
  const { go, device } = useStore();
  const a = articles.find((x) => x.Id === id) ?? articles[0];
  const next = articles[articles.indexOf(a) + 1];
  return (
    <div className="screen guides article">
      <TopBar title={a.Category} onBack={device === 'phone' ? () => go({ tab: 'guides' }) : undefined} />
      {a.image && <img className="art-img" src={a.image} alt={a.Title} />}
      <div className="pad">
        <div className="art-head">
          <span className="row-icon big">
            <Icon name={a.icon} size={28} />
          </span>
          <h2>{a.Title}</h2>
          <div className="muted small">
            {a.minutes} min read · Article {a.ArticleNumber}
          </div>
        </div>
        {a.sections.map((s) => (
          <section className="art-section" key={s.heading}>
            <h3>{s.heading}</h3>
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {s.note && (
              <div className={`note ${s.note.kind}`}>
                <Icon name={s.note.kind === 'warning' ? 'alert' : 'info'} size={18} />
                <div>
                  <strong>{s.note.kind === 'warning' ? 'Warning' : 'Note'}</strong>
                  <p>{s.note.text}</p>
                </div>
              </div>
            )}
          </section>
        ))}

        <div className="card ask">
          <div>
            <strong>Questions about this topic?</strong>
            <div className="muted small">Your advisor answers personally.</div>
          </div>
          <button
            className="btn primary small"
            onClick={() => go({ tab: 'advisor', sub: 'chat', draft: `Question about “${a.Title}”: ` })}
          >
            Ask
          </button>
        </div>

        {next && (
          <button className="next-art" onClick={() => go({ tab: 'guides', articleId: next.Id })}>
            <span className="eyebrow">Next</span>
            <span>
              {next.Title} <Icon name="chevron" size={16} />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
