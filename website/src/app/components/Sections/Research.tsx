'use client';

import { getLocalizedUrl } from 'intlayer';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useIntlayer, useLocale } from 'react-intlayer';
import { MarkdownRenderer } from 'react-intlayer/markdown';
import { Tooltip } from 'react-tooltip';

type BeatStyle = {
  borderColor: string;
  glowColor: string;
  scale: number;
  duration: number;
  delay: number;
};

const JAM_CONFIG = {
  colors: ['#ff2e63', '#08d9d6', '#ff9f1c', '#ffe66d', '#6a5acd', '#c77dff', '#00f5d4', '#ff66c4'],

  minScale: 1.03,
  maxScale: 1.1,

  minDuration: 0.5,
  maxDuration: 1.6,

  glowMin: 12,
  glowMax: 30,

  reshuffleInterval: 4000, // ms

  borderWidth: 2,
};

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateStyles(count: number): BeatStyle[] {
  return Array.from({ length: count }).map(() => ({
    borderColor: pick(JAM_CONFIG.colors),
    glowColor: pick(JAM_CONFIG.colors),
    scale: randomBetween(JAM_CONFIG.minScale, JAM_CONFIG.maxScale),
    duration: randomBetween(JAM_CONFIG.minDuration, JAM_CONFIG.maxDuration),
    delay: randomBetween(0, 1),
  }));
}

const Research = () => {
  const content = useIntlayer('home-page');
  const { locale } = useLocale();

  const [jamMode, setJamMode] = useState(false);
  const [styles, setStyles] = useState<BeatStyle[]>([]);

  useEffect(() => {
    if (!jamMode) return;

    const interval = setInterval(() => {
      setStyles(generateStyles(content.projects.items.length));
    }, JAM_CONFIG.reshuffleInterval);

    return () => clearInterval(interval);
  }, [jamMode, content.projects.items.length]);

  const toggleJamMode = () => {
    if (!jamMode) {
      setStyles(generateStyles(content.projects.items.length));
    }
    setJamMode((enabled) => !enabled);
  };

  return (
    <>
      <div className='max-w-5xl mx-auto w-full py-16 px-6'>
        <div className='max-w-4xl mx-auto flex flex-col gap-5'>
          <h2 className='text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-ellipsis text-white'>
            {content.projects.title.value}
          </h2>
        </div>

        <div className='max-w-4xl mx-auto mt-12 -mb-4 text-left text-gray-100'>
          <MarkdownRenderer>{content.projects.description.value}</MarkdownRenderer>
        </div>

        <Tooltip
          id='tooltip'
          className='relative z-10 bg-white! text-gray-900! font-medium p-2 rounded-md shadow-lg max-w-xs opacity-100!'
        />

        <div
          className='research max-w-5xl mx-auto mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8'
          onClick={toggleJamMode}
        >
          {content.projects.items.map((item: (typeof content.projects.items)[number], index: number) => {
            const style = styles[index];

            const glow = style && randomBetween(JAM_CONFIG.glowMin, JAM_CONFIG.glowMax);

            return (
              <div
                key={index}
                className={`item flex flex-col gap-6 bg-gray-700 rounded-lg p-6 text-left ${jamMode ? 'jam-card' : ''}`}
                style={
                  jamMode && style
                    ? {
                        border: `${JAM_CONFIG.borderWidth}px solid ${style.borderColor}`,
                        boxShadow: `
                        0 0 ${glow}px ${style.glowColor},
                        0 0 ${glow * 2}px ${style.glowColor},
                        inset 0 0 ${glow / 2}px ${style.glowColor}
                      `,
                        animation: `jamBeat ${style.duration}s ease-in-out ${style.delay}s infinite`,
                        transform: `scale(${style.scale})`,
                        willChange: 'transform, box-shadow',
                      }
                    : undefined
                }
              >
                <MarkdownRenderer>{item.title.value}</MarkdownRenderer>
                <MarkdownRenderer>{item.subtitle.value}</MarkdownRenderer>
              </div>
            );
          })}
        </div>
      </div>

      <div className='max-w-4xl mx-auto prose-custom-all px-6 -mt-6 mb-12 text-left text-gray-100 [&_a]:text-white [&_a]:font-semibold [&_a.tooltip-link]:text-white! [&_a.tooltip-link]:font-semibold '>
        <MarkdownRenderer>{content.projects.criticism.value}</MarkdownRenderer>
      </div>
      <Link
        href={getLocalizedUrl('/blog', locale)}
        className='relative z-10 inline-flex items-center justify-center rounded-full bg-white px-7 py-3 mb-14 text-lg font-semibold text-blue-950 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-purple-100 hover:shadow-xl focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-white/50 active:translate-y-0 active:scale-95 '
      >
        <div className='max-w-4xl mx-auto text-center'>{content.storyButton.label}</div>
      </Link>

      <style jsx global>{`
        @keyframes jamBeat {
          0% {
            transform: scale(1) rotate(0deg);
          }

          30% {
            transform: scale(1.06) rotate(-0.5deg);
          }

          50% {
            transform: scale(1.1) rotate(0.5deg);
          }

          70% {
            transform: scale(1.04) rotate(-0.3deg);
          }

          100% {
            transform: scale(1) rotate(0deg);
          }
        }

        .jam-card {
          transition:
            border-color 0.25s ease,
            box-shadow 0.25s ease,
            transform 0.15s ease;
        }
      `}</style>
    </>
  );
};

export default Research;
