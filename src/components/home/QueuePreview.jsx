// "Watch your order, live": the real order room inside a browser window, playing one scripted order
// from start to finish: searching (faces cycle, the timer runs fast), a teammate accepts, the chat
// opens and they talk, then the order is done: the customer rates it, tags it, leaves a tip and
// sends it. Every card is the order room's own component (account/MatchStage.jsx: stage, queue
// timer, steps, order card, chat, "You’re covered" panel, review and tip form, review thanks, the
// teammate's proof with proofs/PrivateProofs' list) in the room's own two-column layout; titles, sublines and buttons copy the
// room's wording.
// It is a picture: nothing in it can be clicked or focused. Runs only while on screen and starts
// from the search each time it comes into view. Styles: globals.css (qp-*).
import BundledImage from '../shared/BundledImage';
import React from 'react';
import MatchStage, {
  ChatPanel,
  CoveredPanel,
  OrderCard,
  ProofPanel,
  QueueSteps,
  QueueTimer,
  ReviewForm,
  ReviewThanks,
  SessionTracker,
  clock,
} from '../account/MatchStage';
import { ProofView } from '../proofs/proof-view';
import { GAME, IGN_LABEL } from '../../design-reference/lib/games';
import { servicesFor } from '../../design-reference/lib/catalog';
import { rankPrice } from '../../design-reference/lib/ranks';
import { TRUSTPILOT_EVALUATE } from '../../site/trustpilot';
import { FavoriteAsk } from '../account/FavoriteHeart';
import { DISCORD_INVITE_MESSAGE } from '../../site/nav';

// a Pokémon Unite Duo Pro order (lib/catalog.js: 2.99 a game, Master teammate; Veteran is the
// base-price rank, 3 games take 10% off) on the Asia servers, with itskeikooo from Japan
const GAME_ID = 'pu';
// priced like the homepage prices the same order: the per-game price for the rank, converted to the
// selected currency (Home.jsx conv), times the games, minus the 3-game discount (Home.jsx disc[3])
const SERVICE = 'duo2';
const RANK = 'Veteran';
const THREE_GAMES_OFF = 0.1;
const BASE_EUR = rankPrice(
  GAME_ID,
  SERVICE,
  servicesFor(GAME_ID).modes.find((m) => m.id === SERVICE).price,
  RANK,
);
const ORDER = {
  ref: 'DL-48321',
  title: 'Duo Pro',
  games: 3,
  region: 'Asia',
  from: RANK,
  ign: 'Alex',
  voice: true,
};
const USER = { name: 'Alex', image: '/assets/avatars/avatar-1.png' };
const MATE = {
  name: 'itskeikooo',
  image: '/assets/avatars/itskeikooo.jpg',
  country: 'jp',
  bio: 'Master in Unite. Calm comms and rotations planned around Zapdos.',
  languages: ['Japanese', 'English'],
};
const REVIEW_TEXT = 'Super calm, explained every rotation. Thanks!';
const TIP = 5; // one of the order room's tip buttons (2, 5, 10)
// the teammate's screenshots that closed the order: one per game, uploaded a few minutes apart
// (demo images in public/assets/demo, drawn for this preview), minutes before the order was done;
// the preview squeezes the 3 games into seconds, so they count back from the match
const PROOFS = [
  ['1', 29],
  ['2', 15],
  ['3', 1],
];
const proofState = (doneAt) => ({
  kind: 'ready',
  proofs: PROOFS.map(([n, minsBefore]) => ({
    id: '00000000-0000-4000-8000-00000000000' + n,
    order_id: '00000000-0000-4000-8000-000000048321',
    assignment_id: '00000000-0000-4000-8000-000000000100',
    mime: 'image/png',
    byte_size: 1,
    // as the database sends it, shown as the order room shows it
    created_at: new Date(doneAt - minsBefore * 60000)
      .toISOString()
      .replace(/\.\d+Z$/, '+00:00'),
  })),
  stale: false,
  pending: false,
  choice: null,
  error: '',
  message: '',
});
const proofSrc = (proof) =>
  '/assets/demo/proof-pu-' + proof.id.slice(-1) + '.svg';
const DISPLAY = "'Bricolage Grotesque', 'Bricolage Fallback', sans-serif";

// Paced for someone seeing the order room for the first time: about 39 s a loop.
// the search: 33 ticks of 250 ms (about 8 s) take the timer to 1:23
const TICK_MS = 250;
const TICK_WAIT_MS = 2600;
const SEARCH_TICKS = 33;
const REROLL_LEFT_MS = 271000; // the re-roll window shows 4:31 left right after the match
const CYCLE_MS = 900; // how often the order room swaps the searching face
const QUEUE_LIMIT_MS = 300000; // the order room's 5 minutes before the order goes back to the balance
// after the match, in ms: [when, what]
const AFTER_MATCH = [
  // the chat's one-time Discord invite, as the order chat sends it when the teammate accepts
  [1200, { say: ['system', DISCORD_INVITE_MESSAGE] }],
  [2500, { typing: true }],
  // the live session tracker (20261203100000): each step is the teammate tapping their desk
  [3000, { session: 'launching' }],
  [
    4500,
    {
      typing: false,
      say: ['teammate', 'Hey! Accepted 🙌 Sending the invite to Alex now.'],
    },
  ],
  [7000, { say: ['customer', 'Ready when you are!'] }],
  [8500, { typing: true }],
  [
    10500,
    {
      typing: false,
      session: 'invite',
      say: ['teammate', 'Invite sent, see you in the lobby. GL HF!'],
    },
  ],
  [13500, { session: 'lobby' }],
  [17000, { phase: 'done' }],
  // the review form, filled in like a customer would: stars, two tags, a few words, a €5 tip
  [18500, { rv: { hover: 5 } }],
  [19200, { rv: { rating: 5 } }],
  [20400, { rv: { tags: ['Great comms'] } }],
  [21200, { rv: { tags: ['Great comms', 'Patient'] } }],
  [22200, { rv: { text: REVIEW_TEXT } }],
  [23600, { rv: { tip: TIP } }],
  [25600, { reviewed: true }],
  // then hearts the teammate, which the teammate card shows too
  [28600, { fav: true }],
  // the thank-you holds for 8 s: time to read it, the steps and the covered panel
  [33600, { restart: true }],
];
// the tracker steps in the order they come
const SESSION_KEYS = {
  launching: 'launching',
  invite: 'invite',
  lobby: 'lobby',
};

export default class QueuePreview extends React.Component {
  constructor(props) {
    super(props);
    // `frozen` pins one moment of the script (tests); the homepage passes nothing and it plays
    this.state = { ...this.fresh(), ...(props.frozen || {}) };
    this._root = React.createRef();
    this._timers = [];
  }
  fresh() {
    return {
      phase: 'searching',
      waited: 0,
      cycle: 0,
      burst: 0,
      chat: [],
      typing: false,
      matchedAt: 0, // when the teammate accepted: the re-roll window counts down from here
      now: 0,
      // the review form (QueueRoom.jsx state.rv), then sent
      rv: {
        rating: 0,
        hover: 0,
        tags: [],
        text: '',
        tip: 0,
        custom: '',
        err: '',
      },
      reviewed: false,
      fav: false, // the favorite heart, tapped after the review
      // live session tracker: when the teammate reported each step (null until then)
      session: { launching: null, invite: null, lobby: null },
    };
  }
  componentDidMount() {
    if (this.props.frozen) return;
    const el = this._root.current;
    if (!el || typeof IntersectionObserver === 'undefined') return this.play();
    // Plays while it is on screen, from the start each time it comes into view. Only coming into
    // and going out of view count (threshold 0; the bottom 15% of the screen doesn't count yet, so
    // it starts once it is properly in view). It used to watch for 25% of the preview being
    // visible, but the preview grows when the review form appears, a lot on a phone where it is
    // already taller than the screen, and that growth alone dropped it under 25%: the timers
    // stopped and the review was never filled in. A change while it is already playing must never
    // stop or restart it.
    this._io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) this.stop();
        else if (!this._playing) this.play();
      },
      { threshold: 0, rootMargin: '0px 0px -15% 0px' },
    );
    this._io.observe(el);
  }
  componentWillUnmount() {
    this.stop();
    if (this._io) this._io.disconnect();
  }
  play() {
    this.stop();
    this._playing = true;
    this.setState(this.fresh());
    let ticks = 0;
    this._cycle = setInterval(
      () => this.setState((s) => ({ cycle: s.cycle + 1 })),
      CYCLE_MS,
    );
    this._tick = setInterval(() => {
      ticks++;
      if (ticks < SEARCH_TICKS)
        return this.setState((s) => ({ waited: s.waited + TICK_WAIT_MS }));
      clearInterval(this._tick);
      clearInterval(this._cycle);
      const at = Date.now();
      this.setState({ phase: 'matched', burst: at, matchedAt: at, now: at });
      // the covered panel's re-roll countdown ticks like the order room's clock
      this._now = setInterval(() => this.setState({ now: Date.now() }), 1000);
      this.afterMatch();
    }, TICK_MS);
  }
  afterMatch() {
    for (const [at, step] of AFTER_MATCH)
      this._timers.push(
        setTimeout(() => {
          if (step.restart) return this.play();
          this.setState((s) => ({
            ...(step.phase ? { phase: step.phase } : {}),
            ...('typing' in step ? { typing: step.typing } : {}),
            ...(step.rv ? { rv: { ...s.rv, ...step.rv } } : {}),
            ...(step.reviewed ? { reviewed: true } : {}),
            ...(step.fav ? { fav: true } : {}),
            ...(step.session
              ? {
                  session: {
                    ...s.session,
                    [SESSION_KEYS[step.session]]: Date.now(),
                  },
                }
              : {}),
            ...(step.say
              ? {
                  chat: s.chat.concat({
                    id: 'p' + s.chat.length,
                    from: step.say[0],
                    text: step.say[1],
                    at: Date.now(),
                  }),
                }
              : {}),
          }));
        }, at),
      );
  }
  stop() {
    this._playing = false;
    clearInterval(this._tick);
    clearInterval(this._cycle);
    clearInterval(this._now);
    this._timers.forEach(clearTimeout);
    this._timers = [];
  }
  render() {
    const {
      phase,
      waited,
      cycle,
      burst,
      chat,
      typing,
      matchedAt,
      now,
      rv,
      reviewed,
    } = this.state;
    const session = this.state.session || {};
    // where the session stands, as the order room's sessionStage() reads it
    const stage =
      phase !== 'matched'
        ? null
        : session.lobby
          ? 'lobby'
          : session.invite
            ? 'invite'
            : session.launching
              ? 'launching'
              : 'accepted';
    const game = GAME[GAME_ID];
    // Home passes the selected currency and its converter; on its own the preview shows euros
    const { cur = 'EUR', conv = (p) => p } = this.props;
    const sym = cur === 'USD' ? '$' : '€';
    const paid =
      Math.round(conv(BASE_EUR) * ORDER.games * (1 - THREE_GAMES_OFF) * 100) /
      100;
    const order = {
      ...ORDER,
      paid: { method: 'PayPal', total: paid, currency: cur },
    };
    const ignLabel = IGN_LABEL[GAME_ID] || 'in-game name';
    const searching = phase === 'searching';
    const done = phase === 'done';
    const mate = searching ? null : MATE;
    // [label, done, current], as the order room computes them
    const steps = [
      ['Paid', true, false],
      ['In queue', !searching, searching],
      ['Playing', done, phase === 'matched'],
      ['Done', done, false],
    ];
    const head = searching
      ? [
          'Finding your teammate',
          'Your order is live for rank-verified ' +
            game.name +
            ' teammates. We’ll show you who took it the second they accept.',
        ]
      : done
        ? ['GG!', 'Your 3 games with ' + MATE.name + ' are done. How was it?']
        : {
            launching: [
              MATE.name + ' is launching ' + game.name,
              'The invite to ' +
                ORDER.ign +
                ' is next. Keep ' +
                game.name +
                ' open.',
            ],
            invite: [
              'Your invite is waiting!',
              'Accept ' +
                MATE.name +
                '’s invite to ' +
                ORDER.ign +
                ' in ' +
                game.name +
                '.',
            ],
            lobby: [
              'You’re in the lobby with ' + MATE.name,
              'Have a great game. Your chat stays open here if you need anything.',
            ],
          }[stage] || [
            MATE.name + ' is on it!',
            'They accepted your order and will invite ' +
              ORDER.ign +
              ' in-game. Keep ' +
              game.name +
              ' open.',
          ];
    // the favorite heart, as the order room shows it (a picture: it does nothing)
    const heart = {
      on: this.state.fav,
      busy: false,
      err: '',
      onToggle: () => {},
    };
    const orderCard = (
      <OrderCard
        order={order}
        game={game}
        total={sym + paid.toFixed(2)}
        free={false}
        mate={mate}
        ignLabel={ignLabel}
        fav={mate ? heart : null}
      />
    );
    return (
      <div className="qp" ref={this._root}>
        <div className="qp-copy">
          <div className="qp-eyebrow">After you pay</div>
          <h3 className="qp-title">Watch your order, live.</h3>
          <p className="qp-text">
            Your order room shows everything as it happens: the search, who
            accepted, your chat with them, and the finish.
          </p>
        </div>
        <figure className="qp-win">
          <figcaption className="qp-sr">
            Preview of the order room: it searches for a teammate, shows who
            accepted, opens a chat with them and marks the order done.
          </figcaption>
          <div className="qp-bar" aria-hidden="true">
            <span className="qp-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="qp-url">
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              duoly.gg/queue/{ORDER.ref}
            </span>
          </div>
          {/* the order room page itself (QueueRoom.jsx render), driven by the script above */}
          <div className="qp-body" aria-hidden="true" inert>
            <div className="qp-top">
              <BundledImage
                src="/assets/brand/logo-wordmark.webp"
                alt=""
                width="96"
                height="36"
                loading="lazy"
                decoding="async"
              />
              <span className="qp-user">
                <BundledImage
                  src={USER.image}
                  alt=""
                  width="30"
                  height="30"
                  loading="lazy"
                  decoding="async"
                />
                {USER.name}
              </span>
            </div>
            <div className="q-grid">
              <div className="qp-col">
                <div className="qp-card">
                  <MatchStage
                    phase={phase}
                    order={order}
                    game={game}
                    user={USER}
                    mate={mate}
                    cycle={cycle}
                    burst={burst}
                  />
                  <div className="qp-head" style={{ fontFamily: DISPLAY }}>
                    {head[0]}
                    {searching ? (
                      <span className="qp-dotsline">
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            style={{ animationDelay: i * 0.2 + 's' }}
                          />
                        ))}
                      </span>
                    ) : null}
                  </div>
                  <p className="qp-sub">{head[1]}</p>
                  {searching ? <QueueTimer waited={waited} /> : null}
                  {stage ? (
                    <SessionTracker
                      order={{ acceptedAt: matchedAt, session }}
                      stage={stage}
                      mate={MATE}
                      game={game.name}
                      now={now || matchedAt}
                      onChat={() => {}}
                    />
                  ) : null}
                  {done && reviewed ? (
                    <ReviewThanks
                      name={MATE.name}
                      rating={rv.rating}
                      tip={{ amount: rv.tip, currency: cur, state: 'paid' }}
                      reviewUrl={TRUSTPILOT_EVALUATE}
                    >
                      <FavoriteAsk
                        name={MATE.name}
                        rating={rv.rating}
                        fav={heart}
                      />
                    </ReviewThanks>
                  ) : done ? (
                    <ReviewForm
                      name={MATE.name}
                      sym={sym}
                      rv={rv}
                      busy={false}
                      tips
                      onEdit={() => {}}
                      onSend={() => {}}
                    />
                  ) : null}
                  {searching ? null : (
                    <div className="qp-btns">
                      {done ? (
                        <>
                          {/* Play again, as the order room shows it (a picture, nothing is charged) */}
                          <span className="qp-btn is-primary" data-play-again>
                            Play again with {MATE.name} ·{' '}
                            {sym + paid.toFixed(2).replace(/\.00$/, '')}
                          </span>
                          <span className="qp-btn">Queue again</span>
                          <span className="qp-btn">Go to my dashboard</span>
                        </>
                      ) : (
                        <>
                          <span className="qp-btn is-primary">
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
                            </svg>
                            Message {MATE.name}
                          </span>
                          <span className="qp-btn">Dashboard</span>
                        </>
                      )}
                    </div>
                  )}
                  <QueueSteps steps={steps} />
                </div>
                {searching ? null : <div className="qp-order">{orderCard}</div>}
              </div>
              <div className="qp-col">
                {searching ? (
                  <>
                    <div className="qp-order">{orderCard}</div>
                    {/* the order room's 5-minute box: what happens if nobody takes it (QueueRoom.jsx) */}
                    <section
                      style={{
                        marginTop: '16px',
                        padding: '18px 20px',
                        borderRadius: '24px',
                        background: '#120B22',
                        border: '1px solid rgba(196, 170, 255, .1)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '10px',
                          fontSize: '13px',
                          color: '#8E84AB',
                        }}
                      >
                        <span>
                          Nobody free in 5:00? {sym + paid.toFixed(2)} back to
                          your Duoly balance.
                        </span>
                        <span style={{ color: '#A79DC4', fontWeight: '600' }}>
                          {clock(Math.max(0, QUEUE_LIMIT_MS - waited))}
                        </span>
                      </div>
                      <div
                        style={{
                          marginTop: '8px',
                          height: '4px',
                          borderRadius: '999px',
                          background: 'rgba(196, 170, 255, .08)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width:
                              Math.min(
                                100,
                                (waited / QUEUE_LIMIT_MS) * 100,
                              ).toFixed(1) + '%',
                            height: '100%',
                            borderRadius: '999px',
                            background:
                              'linear-gradient(90deg, #D6BBFF, #F0A6FF)',
                            transition: 'width 1s linear',
                          }}
                        />
                      </div>
                      <span
                        style={{
                          display: 'inline-block',
                          marginTop: '12px',
                          color: '#A79DC4',
                          fontSize: '13.5px',
                          fontWeight: '600',
                          textDecoration: 'underline',
                          textUnderlineOffset: '3px',
                        }}
                      >
                        Cancel order · free until someone accepts
                      </span>
                    </section>
                  </>
                ) : (
                  <>
                    <ChatPanel
                      mate={MATE}
                      order={order}
                      phase={phase}
                      ignLabel={ignLabel}
                      chat={chat}
                      typing={typing}
                      draft=""
                      warn=""
                      onDraft={() => {}}
                      onSend={() => {}}
                    />
                    <CoveredPanel
                      order={{
                        ...order,
                        rerollsLeft: 2,
                        rerollsUnlimited: false,
                        reports: [],
                        // 4:31 left at the match; once done the window is long over (locked)
                        rerollUntil: done ? 0 : matchedAt + REROLL_LEFT_MS,
                      }}
                      mate={MATE}
                      sym={sym}
                      now={now}
                      reportsEnabled
                      onReroll={() => {}}
                      onReport={() => {}}
                    />
                    {done ? (
                      <ProofPanel reportsEnabled onReport={() => {}}>
                        <ProofView
                          orderId={ORDER.ref}
                          mode="customer"
                          state={proofState(matchedAt)}
                          imageSrc={proofSrc}
                        />
                      </ProofPanel>
                    ) : null}
                  </>
                )}
              </div>
            </div>
          </div>
        </figure>
      </div>
    );
  }
}
