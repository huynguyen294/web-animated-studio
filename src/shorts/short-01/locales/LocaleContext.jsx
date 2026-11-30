import React, { createContext, useContext } from 'react';
import { Audio, interpolate, staticFile, useVideoConfig } from 'remotion';
import { getShort1Locale } from './index.js';

const LocaleContext = createContext({
  lang: 'en',
  hasProvider: false,
  withBgm: false,
});

export const BackgroundMusic = ({ audio, frameOffset = 0 }) => {
  const { fps } = useVideoConfig();

  if (!audio?.src) {
    return null;
  }

  const baseVolume = audio.volume ?? 0.06;
  const fadeInFrames = audio.fadeInFrames ?? 30;
  const startOffsetFrames = Math.round((audio.startFromSeconds ?? 0) * fps);
  const endOffsetFrames =
    audio.endAtSeconds !== undefined
      ? Math.round(audio.endAtSeconds * fps)
      : undefined;
  const loopSpan =
    endOffsetFrames !== undefined && endOffsetFrames > startOffsetFrames
      ? endOffsetFrames - startOffsetFrames
      : undefined;
  const effectiveFrameOffset =
    loopSpan !== undefined ? frameOffset % loopSpan : frameOffset;

  return (
    <Audio
      src={staticFile(audio.src)}
      loop
      trimBefore={startOffsetFrames + effectiveFrameOffset}
      trimAfter={endOffsetFrames}
      volume={(f) =>
        fadeInFrames > 0
          ? interpolate(f, [0, fadeInFrames], [0, baseVolume], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          : baseVolume
      }
    />
  );
};

/**
 * Provides locale state and controls whether background music mounts for wrapped compositions.
 */
export const LocaleProvider = ({
  lang = 'en',
  withBgm = false,
  frameOffset = 0,
  children,
}) => {
  const locale = getShort1Locale(lang);

  return (
    <LocaleContext.Provider value={{ lang, hasProvider: true, withBgm }}>
      {withBgm && (
        <BackgroundMusic audio={locale.bgm} frameOffset={frameOffset} />
      )}
      {children}
    </LocaleContext.Provider>
  );
};

export const useShort1Locale = (langOverride) => {
  const { lang } = useContext(LocaleContext);
  return getShort1Locale(langOverride || lang);
};

/**
 * Fallback BGM for sections rendered outside LocaleProvider; defaults to off unless withBgm is true.
 */
export const StandaloneBgm = ({ lang, frameOffset = 0, withBgm = false }) => {
  const { lang: ctxLang, hasProvider } = useContext(LocaleContext);
  // Defer BGM ownership completely to LocaleProvider when wrapped.
  if (hasProvider || !withBgm) {
    return null;
  }

  const locale = getShort1Locale(lang || ctxLang);
  return <BackgroundMusic audio={locale.bgm} frameOffset={frameOffset} />;
};

export const SectionAudio = ({ audio, frameOffset = 0 }) => {
  if (!audio?.src) {
    return null;
  }

  const playbackRate = audio.playbackRate ?? 1;

  return (
    <Audio
      src={staticFile(audio.src)}
      playbackRate={playbackRate}
      trimBefore={Math.round(frameOffset * playbackRate)}
    />
  );
};
