import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  CheckCircle2,
  Download,
  Heart,
  Layers,
  MessageSquare,
  Search,
  Send,
  Sparkles,
  ThumbsUp,
} from 'lucide-react';
import { BackgroundCanvas } from '../../components/legacy/BackgroundCanvas.jsx';
import {
  SectionAudio,
  StandaloneBgm,
  useShort1Locale,
} from './locales/LocaleContext.jsx';

const HEADER_BEATS = [
  {
    start: 0,
    end: 185,
    step: '07 · NEXT LEVEL',
    accent: '#f59e0b',
    line1: 'WANT THE NEXT VIDEO?',
    line2: 'COMMENT BELOW',
  },
  {
    start: 185,
    end: 330,
    step: 'TRY IT FREE',
    accent: '#34d399',
    line1: 'TRY AI ARTIFACTS',
    line2: 'SEARCH IN VS CODE',
  },
];

const COMMENT_TEXT = 'Multi-Agent Workflow';
const SEARCH_TEXT = 'AI Artifacts';

const FEED_COMMENTS = [
  {
    id: 'c1',
    user: '@dev_alex',
    avatar: 'DA',
    text: 'Multi-Agent Workflow 🔥',
    accent: '#f59e0b',
    enterFrame: 96,
    rotate: -1.6,
    align: 'flex-start',
    offset: 16,
  },
  {
    id: 'c2',
    user: '@sarah.codes',
    avatar: 'SC',
    text: 'Multi-Agent Workflow please!',
    accent: '#38bdf8',
    enterFrame: 120,
    rotate: 1.4,
    align: 'flex-end',
    offset: 18,
  },
  {
    id: 'c3',
    user: '@minh.dev',
    avatar: 'MD',
    text: 'Multi-Agent Workflow 🚀',
    accent: '#34d399',
    enterFrame: 144,
    rotate: -0.9,
    align: 'flex-start',
    offset: 56,
  },
];

const FLOATING_REACTIONS = [
  { id: 'r1', startFrame: 94, startX: 830, sway: 20, type: 'heart', color: '#fb7185' },
  { id: 'r2', startFrame: 106, startX: 890, sway: -22, type: 'thumb', color: '#f59e0b' },
  { id: 'r3', startFrame: 118, startX: 760, sway: 24, type: 'plus', color: '#38bdf8' },
  { id: 'r4', startFrame: 132, startX: 860, sway: -18, type: 'msg', color: '#34d399' },
  { id: 'r5', startFrame: 148, startX: 790, sway: 16, type: 'sparkle', color: '#a78bfa' },
];

export const Section7CallToAction = ({ lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const locale = useShort1Locale(lang);

  const sec7Timing = locale.timings.section7 || {};
  const beat2Start = sec7Timing.beat2Start ?? 185;
  const sec7Duration = sec7Timing.durationInFrames ?? 330;
  const headerBeats = [
    { ...HEADER_BEATS[0], start: 0, end: beat2Start },
    { ...HEADER_BEATS[1], start: beat2Start, end: sec7Duration },
  ];

  const currentBeat =
    headerBeats.find((b) => frame >= b.start && frame < b.end) ||
    headerBeats[headerBeats.length - 1];

  const headerLocalFrame = Math.max(0, frame - currentBeat.start);
  const headerEnter = spring({
    frame: headerLocalFrame,
    fps,
    config: { damping: 15, stiffness: 135, mass: 0.75 },
  });
  const headerY = interpolate(headerEnter, [0, 1], [18, 0]);
  const headerBlur = interpolate(headerLocalFrame, [0, 9], [6, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const headerOpacity = interpolate(headerLocalFrame, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Beat 1 transitions out before beat2Start; Beat 2 springs in
  const beat1Opacity = interpolate(
    frame,
    [beat2Start - 9, beat2Start + 3],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const beat1Scale = interpolate(
    frame,
    [beat2Start - 9, beat2Start + 3],
    [1, 0.96],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const beat2Pop = spring({
    frame: Math.max(0, frame - (beat2Start - 1)),
    fps,
    config: { damping: 14, stiffness: 130, mass: 0.8 },
  });
  const beat2Opacity = interpolate(
    frame,
    [beat2Start - 1, beat2Start + 11],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Beat 1: Comment typing, cursor glide onto Send, ripple & live ticking counter
  const typedCount = Math.round(
    interpolate(frame, [14, 72], [0, COMMENT_TEXT.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const typedComment = COMMENT_TEXT.slice(0, typedCount);
  const showCommentCursor =
    frame >= 10 && frame < 92 && Math.floor(frame / 8) % 2 === 0;
  const isCommentSent = frame >= 96;

  const cursorGlide = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.7 },
  });
  const cursorX = interpolate(cursorGlide, [0, 1], [105, 0]);
  const cursorY = interpolate(cursorGlide, [0, 1], [72, 0]);
  const cursorVisible = frame >= 66 && frame <= 114;
  const cursorOpacity = interpolate(
    frame,
    [66, 72, 104, 114],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const clickPress =
    frame >= 88 && frame < 96
      ? interpolate(frame, [88, 92, 96], [1, 0.9, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  const rippleProgress = interpolate(frame, [90, 112], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rippleScale = interpolate(rippleProgress, [0, 1], [0.5, 2.35]);
  const rippleOpacity =
    frame >= 90 && frame <= 112
      ? interpolate(rippleProgress, [0, 0.25, 1], [0, 0.88, 0])
      : 0;

  const enteredFeedComments = FEED_COMMENTS.filter((c) => frame >= c.enterFrame);
  const commentCount = 124 + enteredFeedComments.length;
  const lastEnteredFrame =
    enteredFeedComments.length > 0
      ? enteredFeedComments[enteredFeedComments.length - 1].enterFrame
      : 0;
  const counterBump =
    lastEnteredFrame > 0
      ? interpolate(
          spring({
            frame: Math.max(0, frame - lastEnteredFrame),
            fps,
            config: { damping: 10, stiffness: 220, mass: 0.5 },
          }),
          [0, 0.5, 1],
          [1.24, 1.08, 1]
        )
      : 1;

  // Beat 2: Extensions search typing & Install pulse
  const searchCount = Math.round(
    interpolate(
      frame,
      [beat2Start + 13, beat2Start + 47],
      [0, SEARCH_TEXT.length],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }
    )
  );
  const typedSearch = SEARCH_TEXT.slice(0, searchCount);
  const showSearchCursor =
    frame >= beat2Start + 7 &&
    frame < beat2Start + 59 &&
    Math.floor(frame / 8) % 2 === 0;
  const installReady = frame >= beat2Start + 57;
  const installPulse = installReady
    ? 1 + 0.035 * Math.sin(((frame - (beat2Start + 57)) / fps) * Math.PI * 3)
    : 1;

  // Karaoke captions
  const captions = locale.sections.section7.captions;
  const phrase =
    captions.find((p) => frame >= p.start && frame < p.end) ||
    captions[captions.length - 1];
  const words = phrase.text.split(' ');
  const elapsed = Math.max(0, frame - phrase.start);
  const wordProgress = Math.min(1, elapsed / ((phrase.end - phrase.start) * 0.9));
  const activeWordCount = Math.max(1, Math.ceil(wordProgress * words.length));
  const captionBoxOpacity = interpolate(elapsed, [0, 8], [0.4, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <StandaloneBgm lang={lang} />
      <SectionAudio audio={locale.sections.section7.audio} />
      <BackgroundCanvas frameOffset={480} />

      {/* Top Kinetic Header */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 0,
          right: 0,
          height: 345,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingLeft: 48,
          paddingRight: 48,
          textAlign: 'center',
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 20px',
            borderRadius: 9999,
            backgroundColor: 'rgba(15, 23, 42, 0.72)',
            border: '1px solid rgba(148, 163, 184, 0.24)',
            marginBottom: 22,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '9999px',
              backgroundColor: currentBeat.accent,
            }}
          />
          <span
            style={{
              color: '#cbd5e1',
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: '0.12em',
            }}
          >
            VS CODE · AI ARTIFACTS
          </span>
          <span
            style={{
              color: currentBeat.accent,
              fontSize: 20,
              fontWeight: 800,
              fontFamily: "'JetBrains Mono', Consolas, monospace",
            }}
          >
            {currentBeat.step}
          </span>
        </div>

        <div
          style={{
            transform: `translateY(${headerY}px)`,
            filter: `blur(${headerBlur}px)`,
            opacity: headerOpacity,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: currentBeat.accent,
              textShadow: `0 0 24px ${currentBeat.accent}1c`,
              textTransform: 'uppercase',
            }}
          >
            {currentBeat.line1}
          </div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#f8fafc',
              textTransform: 'uppercase',
              marginTop: 6,
            }}
          >
            {currentBeat.line2}
          </div>
        </div>
      </div>

      {/* Middle Visual Stage (Open-Canvas, Zero Wrapper Boxes) */}
      <div
        style={{
          position: 'absolute',
          top: 385,
          left: 0,
          right: 0,
          height: 1140,
          paddingLeft: 56,
          paddingRight: 56,
        }}
      >
        {/* BEAT 1: Box-Free Floating Drop-Comment Stage */}
        {beat1Opacity > 0.01 && (
          <div
            style={{
              position: 'absolute',
              inset: '0 56px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 30,
              opacity: beat1Opacity,
              transform: `scale(${beat1Scale})`,
            }}
          >
            {/* Floating Status Pills Directly Over Dark Canvas */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 18px',
                  borderRadius: 9999,
                  backgroundColor: 'rgba(245, 158, 11, 0.1)',
                  border: '1px solid rgba(245, 158, 11, 0.36)',
                  color: '#f3d98b',
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: '0.07em',
                }}
              >
                <Layers size={16} color="#f59e0b" />
                <span>NEXT-LEVEL · WORK SESSIONS &amp; MULTI-AGENT</span>
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  borderRadius: 9999,
                  backgroundColor: isCommentSent
                    ? 'rgba(245, 158, 11, 0.12)'
                    : 'rgba(15, 23, 42, 0.72)',
                  border: isCommentSent
                    ? '1px solid rgba(245, 158, 11, 0.45)'
                    : '1px solid rgba(148, 163, 184, 0.25)',
                  color: isCommentSent ? '#f3d98b' : '#cbd5e1',
                  fontSize: 16,
                  fontWeight: 800,
                  fontFamily: "'JetBrains Mono', Consolas, monospace",
                  transform: `scale(${counterBump})`,
                }}
              >
                <MessageSquare
                  size={15}
                  color={isCommentSent ? '#f59e0b' : '#94a3b8'}
                />
                <span>{commentCount} comments</span>
              </div>
            </div>

            {/* Direct Canvas Prompt Text */}
            <div
              style={{
                fontSize: 34,
                fontWeight: 900,
                color: '#f1f5f9',
                lineHeight: 1.26,
                letterSpacing: '-0.02em',
                textAlign: 'center',
                textShadow: '0 8px 28px rgba(0, 0, 0, 0.65)',
              }}
            >
              Want me to make the next video on this?
              <br />
              <span style={{ color: '#f59e0b' }}>Comment below</span> to let me
              know:
            </div>

            {/* 3 Free-Floating Bouncy Comment Bubbles (No Inner Feed Box) */}
            <div
              style={{
                height: 330,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 20,
                position: 'relative',
              }}
            >
              {enteredFeedComments.length === 0 && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    color: '#94a3b8',
                    fontSize: 22,
                    fontWeight: 700,
                    opacity: interpolate(
                      frame,
                      [0, 18, 86, 96],
                      [0.45, 0.8, 0.8, 0],
                      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
                    ),
                  }}
                >
                  <Sparkles size={20} color="#f59e0b" />
                  <span>Drop the keyword below...</span>
                </div>
              )}

              {FEED_COMMENTS.map((item, idx) => {
                if (frame < item.enterFrame) {
                  return null;
                }
                const local = Math.max(0, frame - item.enterFrame);
                const pop = spring({
                  frame: local,
                  fps,
                  config: { damping: 8, stiffness: 195, mass: 0.65 },
                });
                const floatY =
                  Math.sin((local / fps) * Math.PI * 2.2 + idx * 1.4) * 5;
                const translateY = interpolate(pop, [0, 1], [34, 0]) + floatY;
                const bubbleScale = interpolate(pop, [0, 1], [0.78, 1]);

                return (
                  <div
                    key={item.id}
                    style={{
                      alignSelf: item.align,
                      marginLeft: item.align === 'flex-start' ? item.offset : 0,
                      marginRight: item.align === 'flex-end' ? item.offset : 0,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 14,
                      padding: '15px 24px',
                      borderRadius: 20,
                      backgroundColor: 'rgba(15, 22, 38, 0.88)',
                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                      border: `1.5px solid ${item.accent}66`,
                      boxShadow: `0 16px 36px rgba(0, 0, 0, 0.52), 0 0 18px ${item.accent}18`,
                      transform: `translateY(${translateY}px) scale(${bubbleScale}) rotate(${item.rotate}deg)`,
                    }}
                  >
                    <span
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: '9999px',
                        backgroundColor: `${item.accent}28`,
                        border: `1.5px solid ${item.accent}`,
                        color: item.accent,
                        fontSize: 14,
                        fontWeight: 900,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {item.avatar}
                    </span>
                    <span
                      style={{
                        fontSize: 18,
                        fontWeight: 700,
                        color: '#94a3b8',
                      }}
                    >
                      {item.user}
                    </span>
                    <span
                      style={{
                        fontSize: 22,
                        fontWeight: 900,
                        color: '#f1f5f9',
                      }}
                    >
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Floating Pill Input Bar + Cursor + Ripple */}
            <div
              style={{
                position: 'relative',
                padding: '16px 20px',
                borderRadius: 9999,
                backgroundColor: 'rgba(12, 18, 32, 0.88)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border: isCommentSent
                  ? '1.5px solid rgba(52, 211, 153, 0.55)'
                  : '1.5px solid rgba(245, 158, 11, 0.5)',
                boxShadow: isCommentSent
                  ? '0 20px 50px rgba(0, 0, 0, 0.55), 0 0 20px rgba(52, 211, 153, 0.12)'
                  : '0 20px 50px rgba(0, 0, 0, 0.55), 0 0 20px rgba(245, 158, 11, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  paddingLeft: 12,
                  fontSize: 29,
                  fontWeight: 900,
                  fontFamily: "'JetBrains Mono', Consolas, monospace",
                  color: isCommentSent ? '#6ee7b7' : '#f3d98b',
                }}
              >
                <span style={{ color: '#64748b', fontSize: 24 }}>&quot;</span>
                <span>
                  {typedComment || (frame < 14 ? '' : ' ')}
                  {showCommentCursor && (
                    <span style={{ color: '#f8fafc', marginLeft: 2 }}>|</span>
                  )}
                </span>
                {typedCount === COMMENT_TEXT.length && (
                  <span style={{ color: '#64748b', fontSize: 24 }}>&quot;</span>
                )}
              </div>

              <div style={{ position: 'relative', flexShrink: 0 }}>
                {rippleOpacity > 0.01 && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: -6,
                      borderRadius: 9999,
                      border: '2.5px solid #f59e0b',
                      opacity: rippleOpacity,
                      transform: `scale(${rippleScale})`,
                      pointerEvents: 'none',
                    }}
                  />
                )}

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '12px 26px',
                    borderRadius: 9999,
                    backgroundColor: isCommentSent ? '#10b981' : '#f59e0b',
                    color: '#06101f',
                    fontSize: 19,
                    fontWeight: 900,
                    transform: `scale(${clickPress})`,
                  }}
                >
                  {isCommentSent ? (
                    <>
                      <CheckCircle2 size={19} />
                      <span>Dropped!</span>
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Send</span>
                    </>
                  )}
                </div>

                {cursorVisible && (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    style={{
                      position: 'absolute',
                      right: 10,
                      bottom: -16,
                      transform: `translate(${cursorX}px, ${cursorY}px) scale(${clickPress})`,
                      opacity: cursorOpacity,
                      pointerEvents: 'none',
                      zIndex: 25,
                      filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.75))',
                    }}
                  >
                    <path
                      d="M5 3L19 12L12.5 13.8L9.5 20.5L5 3Z"
                      fill="#ffffff"
                      stroke="#0f172a"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            </div>

            {/* 5 Free-Floating Reaction Icons Rising Across Open Stage */}
            {FLOATING_REACTIONS.map((reaction) => {
              if (
                frame < reaction.startFrame ||
                frame >= reaction.startFrame + 52
              ) {
                return null;
              }
              const t = (frame - reaction.startFrame) / 52;
              const riseY = interpolate(t, [0, 1], [0, -240]);
              const swayX = Math.sin(t * Math.PI * 2.5) * reaction.sway;
              const op = interpolate(t, [0, 0.16, 0.72, 1], [0, 1, 0.9, 0]);
              const sc = interpolate(t, [0, 0.25, 1], [0.55, 1.12, 0.92]);

              return (
                <div
                  key={reaction.id}
                  style={{
                    position: 'absolute',
                    bottom: 210,
                    left: reaction.startX,
                    padding: '9px 13px',
                    borderRadius: 9999,
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: `1.5px solid ${reaction.color}`,
                    boxShadow: `0 10px 24px ${reaction.color}38`,
                    color: reaction.color,
                    fontSize: 16,
                    fontWeight: 900,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `translate(${swayX}px, ${riseY}px) scale(${sc})`,
                    opacity: op,
                    pointerEvents: 'none',
                    zIndex: 30,
                  }}
                >
                  {reaction.type === 'heart' && (
                    <Heart size={19} color={reaction.color} fill={reaction.color} />
                  )}
                  {reaction.type === 'thumb' && (
                    <ThumbsUp size={19} color={reaction.color} />
                  )}
                  {reaction.type === 'msg' && (
                    <MessageSquare size={18} color={reaction.color} />
                  )}
                  {reaction.type === 'sparkle' && (
                    <Sparkles size={18} color={reaction.color} />
                  )}
                  {reaction.type === 'plus' && <span>+1</span>}
                </div>
              );
            })}
          </div>
        )}

        {/* BEAT 2: Box-Free Open-Canvas Extension Install Showcase */}
        {beat2Opacity > 0.01 && (
          <div
            style={{
              position: 'absolute',
              inset: '0 56px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: 28,
              opacity: beat2Opacity,
              transform: `translateY(${interpolate(beat2Pop, [0, 1], [24, 0])}px) scale(${interpolate(
                beat2Pop,
                [0, 1],
                [0.95, 1]
              )})`,
            }}
          >
            {/* Official Icon with Soft Halo Glow */}
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  position: 'absolute',
                  inset: -26,
                  borderRadius: '9999px',
                  background:
                    'radial-gradient(circle, rgba(52, 211, 153, 0.28) 0%, rgba(56, 189, 248, 0.14) 50%, rgba(6, 5, 13, 0) 75%)',
                  pointerEvents: 'none',
                }}
              />
              <Img
                src={staticFile('ai-artifacts-icon.png')}
                style={{
                  position: 'relative',
                  width: 116,
                  height: 116,
                  borderRadius: 26,
                  border: '2px solid rgba(52, 211, 153, 0.55)',
                  boxShadow: '0 22px 54px rgba(0, 0, 0, 0.6)',
                }}
              />
            </div>

            <div>
              <div
                style={{
                  fontSize: 48,
                  fontWeight: 900,
                  color: '#ffffff',
                  lineHeight: 1.08,
                  letterSpacing: '-0.025em',
                }}
              >
                AI Artifacts
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                  color: '#cbd5e1',
                  marginTop: 8,
                }}
              >
                Interactive Review &amp; Multi-Agent Work Sessions
              </div>
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                padding: '10px 22px',
                borderRadius: 9999,
                backgroundColor: 'rgba(16, 185, 129, 0.14)',
                border: '1.5px solid rgba(52, 211, 153, 0.55)',
                color: '#6ee7b7',
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              <Download size={18} color="#34d399" />
              <span>8,000+ Downloads · Open VSX</span>
            </div>

            {/* Floating VS Code Extensions Search Pill */}
            <div
              style={{
                width: 840,
                padding: '16px 20px',
                borderRadius: 9999,
                backgroundColor: 'rgba(12, 18, 32, 0.9)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border: '2px solid rgba(56, 189, 248, 0.6)',
                boxShadow:
                  '0 20px 50px rgba(0, 0, 0, 0.55), 0 0 30px rgba(56, 189, 248, 0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  paddingLeft: 10,
                  fontSize: 28,
                  fontWeight: 800,
                  color: '#f8fafc',
                }}
              >
                <Search size={24} color="#38bdf8" />
                <span>
                  {typedSearch || 'Search Extensions...'}
                  {showSearchCursor && (
                    <span style={{ color: '#38bdf8', marginLeft: 2 }}>|</span>
                  )}
                </span>
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '12px 28px',
                  borderRadius: 9999,
                  backgroundColor: installReady
                    ? '#007acc'
                    : 'rgba(56, 189, 248, 0.25)',
                  color: '#ffffff',
                  fontSize: 20,
                  fontWeight: 900,
                  boxShadow: installReady
                    ? '0 10px 28px rgba(0, 122, 204, 0.5)'
                    : 'none',
                  transform: `scale(${installPulse})`,
                  flexShrink: 0,
                }}
              >
                <Download size={18} />
                <span>Install</span>
              </div>
            </div>

            {/* Store Pills & Supported Clients */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <div style={{ display: 'flex', gap: 14 }}>
                <span
                  style={{
                    padding: '8px 18px',
                    borderRadius: 9999,
                    backgroundColor: 'rgba(56, 189, 248, 0.12)',
                    border: '1px solid rgba(56, 189, 248, 0.36)',
                    color: '#bae6fd',
                    fontSize: 17,
                    fontWeight: 800,
                  }}
                >
                  VS Code Marketplace
                </span>
                <span
                  style={{
                    padding: '8px 18px',
                    borderRadius: 9999,
                    backgroundColor: 'rgba(52, 211, 153, 0.12)',
                    border: '1px solid rgba(52, 211, 153, 0.36)',
                    color: '#a7f3d0',
                    fontSize: 17,
                    fontWeight: 800,
                  }}
                >
                  Open VSX
                </span>
              </div>

              <span
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: '#94a3b8',
                }}
              >
                Cursor · Claude Code · Codex · GitHub Copilot · Windsurf · Cline
                · Antigravity
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Karaoke Captions */}
      <div
        style={{
          position: 'absolute',
          bottom: 115,
          left: 54,
          right: 54,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 30,
        }}
      >
        <div
          style={{
            maxWidth: 940,
            padding: '20px 30px',
            borderRadius: 22,
            backgroundColor: 'rgba(10, 12, 22, 0.8)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(148, 163, 184, 0.16)',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
            textAlign: 'center',
            opacity: captionBoxOpacity,
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: words.length > 16 ? 31 : 35,
              lineHeight: 1.38,
              fontWeight: 800,
              letterSpacing: '-0.01em',
            }}
          >
            {words.map((word, idx) => {
              const isActive = idx < activeWordCount;
              const isCurrent = idx === activeWordCount - 1;

              return (
                <span
                  key={`${phrase.start}-${idx}`}
                  style={{
                    color: isCurrent
                      ? phrase.accent
                      : isActive
                      ? '#ffffff'
                      : 'rgba(203, 213, 225, 0.42)',
                    marginRight: idx === words.length - 1 ? 0 : 9,
                    display: 'inline-block',
                  }}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
