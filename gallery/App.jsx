import React, { useEffect, useState } from 'react';
import { Player, Thumbnail } from '@remotion/player';
import { THEMES } from '../src/tokens/index.js';
import { SHARED_CATALOG } from '../src/components/shared/catalog.jsx';
import { DemoComposition } from './DemoComposition.jsx';

const parseHash = (hash) => {
  const clean = (hash || '').replace(/^#/, '');
  const match = clean.match(/^\/theme\/(.+)$/);
  if (match) {
    return { view: 'detail', name: decodeURIComponent(match[1]) };
  }
  return { view: 'list', name: null };
};

const useHashRoute = () => {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
};

const pageStyle = {
  minHeight: '100vh',
  backgroundColor: '#0b0c10',
  color: '#e5e7eb',
  fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  padding: '32px 40px',
  boxSizing: 'border-box',
};

const sectionTitleStyle = {
  fontSize: 18,
  fontWeight: 700,
  margin: '32px 0 14px',
  color: '#f3f4f6',
};

const preStyle = {
  backgroundColor: '#13161f',
  border: '1px solid #262b38',
  borderRadius: 10,
  padding: 16,
  overflowX: 'auto',
  fontSize: 13,
  lineHeight: 1.5,
  color: '#d1d5db',
  margin: 0,
};

const ThemeListPage = () => {
  const entries = Object.entries(THEMES);

  return (
    <div style={pageStyle}>
      <h1 style={{ margin: '0 0 8px', fontSize: 28, fontWeight: 700 }}>Theme Gallery</h1>
      <p style={{ margin: '0 0 28px', color: '#9ca3af', fontSize: 14 }}>
        Chọn một theme để xem bảng token và danh sách component shared.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 20,
        }}
      >
        {entries.map(([name, theme]) => (
          <div
            key={name}
            role="button"
            tabIndex={0}
            onClick={() => {
              window.location.hash = `#/theme/${encodeURIComponent(name)}`;
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                window.location.hash = `#/theme/${encodeURIComponent(name)}`;
              }
            }}
            style={{
              backgroundColor: '#13161f',
              border: '1px solid #262b38',
              borderRadius: 14,
              padding: 20,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div
              style={{
                borderRadius: 10,
                overflow: 'hidden',
                border: '1px solid #262b38',
                alignSelf: 'flex-start',
              }}
            >
              <Thumbnail
                component={DemoComposition}
                inputProps={{ themeName: name, entryId: 'background' }}
                compositionWidth={1080}
                compositionHeight={1920}
                durationInFrames={90}
                fps={30}
                frameToDisplay={0}
                style={{ width: 180 }}
              />
            </div>

            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#f9fafb' }}>{theme.label}</div>
              <div style={{ fontSize: 13, color: '#9ca3af', marginTop: 4 }}>
                name: <code>{theme.name}</code> · background: <code>{theme.background.type}</code>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {Object.entries(theme.color).map(([role, value]) => (
                <div
                  key={role}
                  title={`${role}: ${value}`}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 6,
                    backgroundColor: value,
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ThemeDetailPage = ({ name }) => {
  const theme = THEMES[name];

  if (!theme) {
    return (
      <div style={pageStyle}>
        <a href="#/" style={{ color: '#93c5fd', textDecoration: 'none', fontSize: 14 }}>
          ← Tất cả theme
        </a>
        <h1 style={{ marginTop: 20, fontSize: 24 }}>
          Không tìm thấy theme <code>{name}</code>
        </h1>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <a href="#/" style={{ color: '#93c5fd', textDecoration: 'none', fontSize: 14 }}>
        ← Tất cả theme
      </a>

      <h1 style={{ margin: '16px 0 4px', fontSize: 28, fontWeight: 700 }}>{theme.label}</h1>
      <div style={{ color: '#9ca3af', fontSize: 14 }}>
        name: <code>{theme.name}</code> · background.type: <code>{theme.background.type}</code>
      </div>

      <h2 style={sectionTitleStyle}>Colors</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: 12,
        }}
      >
        {Object.entries(theme.color).map(([role, value]) => (
          <div
            key={role}
            style={{
              backgroundColor: '#13161f',
              border: '1px solid #262b38',
              borderRadius: 10,
              padding: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                backgroundColor: value,
                border: '1px solid rgba(255, 255, 255, 0.2)',
                flexShrink: 0,
              }}
            />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#f9fafb' }}>{role}</div>
              <div
                style={{
                  fontSize: 12,
                  color: '#9ca3af',
                  fontFamily: 'monospace',
                  wordBreak: 'break-all',
                }}
              >
                {value}
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 style={sectionTitleStyle}>Font</h2>
      <div
        style={{
          backgroundColor: '#13161f',
          border: '1px solid #262b38',
          borderRadius: 10,
          padding: 16,
        }}
      >
        <div style={{ fontFamily: theme.font.body, fontSize: 22, color: '#f9fafb' }}>
          The quick brown fox jumps over the lazy dog
        </div>
        <div style={{ fontSize: 12, color: '#9ca3af', fontFamily: 'monospace', marginTop: 8 }}>
          font.body: {theme.font.body}
        </div>
      </div>

      <h2 style={sectionTitleStyle}>Shadows</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 28, padding: '12px 0' }}>
        {Object.entries(theme.shadow).map(([key, value]) => (
          <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              style={{
                width: 160,
                height: 100,
                borderRadius: 12,
                backgroundColor: theme.color.surface,
                border: `1.5px solid ${theme.color.border}`,
                boxShadow: value,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: theme.color.text,
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              {key}
            </div>
          </div>
        ))}
      </div>

      <h2 style={sectionTitleStyle}>Radius, Background &amp; Motion</h2>
      <pre style={preStyle}>
        {JSON.stringify(
          {
            radius: theme.radius,
            background: { type: theme.background.type, config: theme.background[theme.background.type] },
            motion: theme.motion,
          },
          null,
          2,
        )}
      </pre>

      <h2 style={sectionTitleStyle}>Components</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(302px, 1fr))',
          gap: 20,
        }}
      >
        {SHARED_CATALOG.map((entry) => (
          <div
            key={entry.id}
            style={{
              backgroundColor: '#13161f',
              border: '1px solid #262b38',
              borderRadius: 14,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 600, color: '#f9fafb', alignSelf: 'flex-start' }}>
              {entry.label}
            </div>
            <Player
              component={DemoComposition}
              inputProps={{ themeName: name, entryId: entry.id }}
              durationInFrames={entry.durationInFrames}
              fps={30}
              compositionWidth={1080}
              compositionHeight={1920}
              style={{ width: 270, height: 480, borderRadius: 10, overflow: 'hidden' }}
              controls
              loop
              autoPlay
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const route = useHashRoute();
  if (route.view === 'detail') {
    return <ThemeDetailPage name={route.name} />;
  }
  return <ThemeListPage />;
}
