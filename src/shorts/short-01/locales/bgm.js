export const BGM_TRACKS = {
  digitalCorporate: {
    src: "bgm/digital-corporate-260757.mp3",
    volume: 0.06,
    fadeInFrames: 30,
  },
  jomonGrove: {
    src: "bgm/Jomon Grove - The Mini Vandals.mp3",
    volume: 0.06,
    fadeInFrames: 30,
  },
  pulsar: {
    src: "bgm/Pulsar - The Grey Room _ Density & Time.mp3",
    volume: 0.02,
    fadeInFrames: 30,
    startFromSeconds: 15,
  },
  rickyTar: {
    src: "bgm/Ricky Tar - Casa Rosa's Tulum Vibes.mp3",
    volume: 0.04,
    fadeInFrames: 30,
    startFromSeconds: 0.2,
    endAtSeconds: 100,
  },
  sizzr: {
    src: "bgm/Sizzr - Schwartzy.mp3",
    volume: 0.06,
    fadeInFrames: 30,
  },
};

export const ACTIVE_BGM = BGM_TRACKS.pulsar;

export const SHORT1_BGM = ACTIVE_BGM;
