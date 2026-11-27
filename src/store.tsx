import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  advisor,
  advisorReply,
  initialCases,
  initialChat,
  type CaseRecord,
  type CaseType,
  type ChatMessage
} from './data/records';

export type Phase = 'invite' | 'verify' | 'welcome' | 'app';
export type Tab = 'home' | 'asset' | 'guides' | 'advisor';
export type View =
  | { tab: 'home'; sub?: 'profile' }
  | { tab: 'asset'; sub?: 'config' | 'specs' | 'gallery' }
  | { tab: 'guides'; articleId?: string }
  | { tab: 'advisor'; sub?: 'chat' | 'requests'; draft?: string };

type Store = {
  phase: Phase;
  view: View;
  chat: ChatMessage[];
  typing: boolean;
  cases: CaseRecord[];
  unread: number;
  toast: string | null;
  setPhase: (p: Phase) => void;
  go: (v: View) => void;
  sendMessage: (text: string) => void;
  createCase: (subject: string, type: CaseType, chatText: string) => void;
  showToast: (t: string) => void;
  reset: () => void;
};

const Ctx = createContext<Store | null>(null);

const now = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

/**
 * Deep links for presenters and for the screenshot script:
 * #home, #home/profile, #asset/specs, #guides/<articleId>, #advisor/chat, #verify, #welcome.
 * Without a hash the prototype starts at the invitation.
 */
export function fromHash(hash: string): { phase: Phase; view: View } {
  const [a, b] = hash.replace(/^#\/?/, '').split('/');
  if (a === 'verify' || a === 'welcome') return { phase: a, view: { tab: 'home' } };
  if (a === 'home') return { phase: 'app', view: b === 'profile' ? { tab: 'home', sub: 'profile' } : { tab: 'home' } };
  if (a === 'asset') return { phase: 'app', view: { tab: 'asset', sub: b as 'config' | 'specs' | 'gallery' } };
  if (a === 'guides') return { phase: 'app', view: { tab: 'guides', articleId: b } };
  if (a === 'advisor') return { phase: 'app', view: { tab: 'advisor', sub: b as 'chat' | 'requests' } };
  return { phase: 'invite', view: { tab: 'home' } };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(() => fromHash(window.location.hash));
  const [phase, setPhase] = useState<Phase>(initial.phase);
  const [view, setView] = useState<View>(initial.view);
  const [chat, setChat] = useState<ChatMessage[]>(initialChat);
  const [typing, setTyping] = useState(false);
  const [cases, setCases] = useState<CaseRecord[]>(initialCases);
  const [unread, setUnread] = useState(1);
  const [toast, setToast] = useState<string | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const onHash = () => {
      const next = fromHash(window.location.hash);
      setPhase(next.phase);
      setView(next.view);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const showToast = useCallback((t: string) => {
    setToast(t);
    later(() => setToast(null), 2600);
  }, []);

  const go = useCallback((v: View) => {
    setView(v);
    if (v.tab === 'advisor' && v.sub === 'chat') setUnread(0);
  }, []);

  const pushReply = (text: string) => {
    later(() => setTyping(true), 700);
    later(
      () => {
        setTyping(false);
        setChat((c) => [...c, { id: `a${Date.now()}`, from: 'advisor', text, time: now() }]);
      },
      700 + 1400 + Math.min(text.length * 12, 1600)
    );
  };

  const sendMessage = useCallback((text: string) => {
    const t = text.trim();
    if (!t) return;
    setChat((c) => [...c, { id: `c${Date.now()}`, from: 'customer', text: t, time: now() }]);
    pushReply(advisorReply(t));
  }, []);

  /** A request walks the lifecycle New → In progress (central) → In progress (local), as a Case would. */
  const createCase = useCallback(
    (subject: string, type: CaseType, chatText: string) => {
      const num = String(42100 + Math.floor(Math.random() * 800)).padStart(8, '0');
      const rec: CaseRecord = {
        Id: `500Pr${Date.now()}`,
        CaseNumber: num,
        Subject: subject,
        Type: type,
        Status: 'New',
        CreatedDate: new Date().toISOString().slice(0, 10),
        Owner: 'Concierge team'
      };
      setCases((c) => [rec, ...c]);
      setChat((c) => [...c, { id: `c${Date.now()}`, from: 'customer', text: chatText, time: now() }]);
      later(
        () => setCases((c) => c.map((x) => (x.Id === rec.Id ? { ...x, Status: 'In progress (central)' } : x))),
        2500
      );
      later(
        () =>
          setCases((c) =>
            c.map((x) => (x.Id === rec.Id ? { ...x, Status: 'In progress (local)', Owner: advisor.Name } : x))
          ),
        6000
      );
      pushReply(
        type === 'Problem'
          ? 'I have your report and informed our service team. A technician will call you within 15 minutes.'
          : `Thank you - your request “${subject}” is with me. I will confirm the appointment personally today.`
      );
      showToast(`Request ${num} sent to your advisor`);
    },
    [showToast]
  );

  const reset = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
    setPhase('invite');
    setView({ tab: 'home' });
    setChat(initialChat);
    setTyping(false);
    setCases(initialCases);
    setUnread(1);
    setToast(null);
    if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search);
  }, []);

  const value = useMemo(
    () => ({
      phase,
      view,
      chat,
      typing,
      cases,
      unread,
      toast,
      setPhase,
      go,
      sendMessage,
      createCase,
      showToast,
      reset
    }),
    [phase, view, chat, typing, cases, unread, toast, go, sendMessage, createCase, showToast, reset]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('StoreProvider missing');
  return s;
}
