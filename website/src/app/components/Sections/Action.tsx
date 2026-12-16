'use client';

import React, { useEffect, useRef, useState } from 'react';
import { FaFileAlt } from 'react-icons/fa';
import { FaBuildingShield } from 'react-icons/fa6';
import { GiLifeSupport } from 'react-icons/gi';
import { useIntlayer } from 'react-intlayer';
import { MarkdownRenderer } from 'react-intlayer/markdown';
import { Card, CardContent } from '../ui/card';

const Action = () => {
  const id = 'action';
  const content = useIntlayer('action-section');

  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(Array(content.items.length).fill(false));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute('data-index'));
          setVisibleItems((prev) => {
            const updated = [...prev];
            updated[index] = entry.isIntersecting;
            return updated;
          });
        });
      },
      {
        threshold: 0.2, // trigger when 20% of the item is visible
      },
    );

    const observedRefs = [...refs.current];
    observedRefs.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      observedRefs.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, [content.items.length]);

  const getProcessClass = (statusKey: string) => {
    if (statusKey == 'on-hold') {
      return 'animate-pulse';
    }
    if (statusKey == 'not-started') {
      return 'opacity-60';
    }
  };

  const renderComplaints = () => (
    <>
      {content.whoComplaint && (
        <div className='flex flex-row items-start justify-center gap-2 sm:gap-4 text-rose-700 w-full md:px-4'>
          <div className='mt-7 flex items-start justify-start shrink-0'>
            <FaFileAlt size={24} />
          </div>
          <article className='prose-custom-all text-left w-full'>
            <MarkdownRenderer>{content.whoComplaint.value}</MarkdownRenderer>
          </article>
        </div>
      )}

      {content.UNComplaint && (
        <div className='flex flex-row items-start justify-center gap-2 sm:gap-4 text-rose-700 w-full md:px-4'>
          <div className='mt-7 flex items-start justify-start shrink-0'>
            <FaFileAlt size={24} />
          </div>
          <article className='prose-custom-all text-left w-full'>
            <MarkdownRenderer>{content.UNComplaint.value}</MarkdownRenderer>
          </article>
        </div>
      )}

      {content.yargitayComplaint && (
        <div className='flex flex-row items-start justify-center gap-2 sm:gap-4 text-rose-700 w-full md:px-4'>
          <div className='mt-7 flex items-start shrink-0'>
            <FaFileAlt size={24} />
          </div>
          <article className='prose-custom-all text-left w-full'>
            <MarkdownRenderer>{content.yargitayComplaint.value}</MarkdownRenderer>
          </article>
        </div>
      )}

      {content.emergencyComplaint && (
        <div className='flex flex-row items-start justify-center gap-2 sm:gap-4 text-rose-700 w-full md:px-4'>
          <div className='mt-7 flex items-start shrink-0'>
            <FaFileAlt size={24} />
          </div>
          <article className='prose-custom-all text-left w-full'>
            <MarkdownRenderer>{content.emergencyComplaint.value}</MarkdownRenderer>
          </article>
        </div>
      )}
    </>
  );

  return (
    <section id={id} className='relative max-w-screen mx-auto overflow-hidden bg-white px-6'>
      <div className='max-w-5xl mx-auto'>
        <div className='relative mx-auto mb-6 pb-1 rounded-2xl text-center'>
          <div
            className={`z-20 relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-lg my-8 group transition-all duration-300 hover:scale-110`}
          >
            <FaBuildingShield
              className='text-rose-700 transition-all duration-500 ease-in-out group-hover:scale-125'
              size={40}
            />
          </div>

          <h2 className={`text-3xl sm:text-5xl lg:text-6xl font-bold text-rose-700 leading-tight text-ellipsis`}>
            {content.title}
          </h2>
          <div className='max-w-4xl mx-auto mt-10 text-rose-700! leading-relaxed text-left'>
            <article className='prose-custom-all text-left w-full'></article>
            <MarkdownRenderer>{content.subtitle.value}</MarkdownRenderer>
          </div>
        </div>
      </div>
      <div className='max-w-5xl mx-auto relative flex flex-col items-center justify-start'>
        {/* Mobile position */}
        {(content.UNComplaint || content.yargitayComplaint) && (
          <div className='block md:hidden mb-8'>
            <div className='flex flex-col gap-2 w-full'>{renderComplaints()}</div>
          </div>
        )}

        {/* Desktop position*/}
        {(content.UNComplaint || content.yargitayComplaint) && (
          <div className='hidden md:grid md:col-span-2 grid-cols-2 gap-4 w-full mt-4 mb-10'>{renderComplaints()}</div>
        )}
      </div>
      <div className='max-w-5xl mx-auto relative mb-10 flex flex-col items-center justify-start'>
        {content.items && (
          <div className='grid grid-cols-1 md:grid-cols-2 gap-10 mb-12 mx-auto w-full'>
            {content.items.map((example: (typeof content.items)[number], index: number) => {
              const title = example.title;
              const subtitle = example.subtitle;
              const status = example.status;

              return (
                <React.Fragment key={index}>
                  <Card
                    ref={(el) => {
                      refs.current[index] = el;
                    }}
                    data-index={index}
                    style={{ willChange: 'transform' }}
                    className={`group bg-purple-100/50 backdrop-blur-xs shadow-xl border-0 bg-linear-to-br sm:bg-linear-to-b from-purple-100/60 to-black-100/60 relative transform transition-all duration-700 ease-out transform-origin-center ${
                      visibleItems[index] ? 'scale-100 translate-y-0' : 'scale-90 translate-y-4'
                    }`}
                  >
                    <CardContent className='p-8 pb-0 flex flex-col sm:items-center gap-4 whitespace-pre-line'>
                      <div className='sm:hidden sm:col-span-1 flex items-center justify-center w-24 h-24 -z-10 sm:opacity-100 sm:w-12 sm:h-12 rounded-full bg-purple-100/80 sm:bg-rose-700/90 absolute top-[-10px] left-[-10px] overflow-clip sm:static'>
                        <div className='text-rose-700 font-bold text-2xl'>{index + 1}</div>
                      </div>
                      <div
                        className={`hidden sm:visible sm:flex items-center justify-center absolute left-[-10px] top-[-10px] opacity-100 w-12 h-12 rounded-full bg-rose-700/90 ${getProcessClass(example.status.key.value)}`}
                      >
                        <div className='text-white font-bold text-2xl'>{index + 1}</div>
                      </div>
                      <div>
                        <h3 className={`text-left sm:text-center text-xl font-bold text-rose-700 mt-8 sm:mt-0`}>
                          {title}
                        </h3>

                        <div className={`text-left sm:text-center italic text-sm mt-4 `}>{status.text}</div>
                        <article className='prose-custom-all mt-[-12px] text-left [&_ul]:list-disc [&_li]:-mt-3'>
                          <MarkdownRenderer>{subtitle.value}</MarkdownRenderer>
                        </article>
                      </div>
                    </CardContent>
                  </Card>
                </React.Fragment>
              );
            })}
          </div>
        )}

        <Card
          ref={(el) => {
            refs.current[content.items.length] = el;
          }}
          data-index={content.items.length}
          style={{ willChange: 'transform' }}
          className={`group bg-purple-100/50 backdrop-blur-xs shadow-xl border-0 bg-linear-to-br sm:bg-linear-to-b from-white to-purple-100/60 relative transform transition-all duration-700 ease-out transform-origin-center ${
            visibleItems[content.items.length] ? 'scale-100 translate-y-0' : 'scale-90 translate-y-4'
          }`}
        >
          <CardContent className='p-8 flex flex-col sm:items-center gap-4 whitespace-pre-line'>
            <div className='col-span-6'>
              {content.message1 && (
                <div className='max-w-5xl mx-auto text-center mb-8 flex flex-col lg:flex-row items-center justify-center text-xl sm:text-3xl lg:text-3xl text-gray-900 [&_strong]:font-semibold'>
                  <MarkdownRenderer>{content.message1.value}</MarkdownRenderer>
                </div>
              )}
              <div className='flex items-center justify-center text-xl font-bold text-rose-700 mb-8 mt-[-5]'>
                <GiLifeSupport className='text-rose-700 transition-all animate-soft-glow' size={80} />
              </div>
              {content.message2 && (
                <div className='max-w-5xl mx-auto my-8 text-center flex flex-col lg:flex-row items-center justify-center gap-6 text-xl sm:text-3xl lg:text-3xl text-gray-900 [&_strong]:font-semibold'>
                  <MarkdownRenderer>{content.message2.value}</MarkdownRenderer>
                </div>
              )}
              <article className='prose-custom-all text-left'>
                <MarkdownRenderer>{content.support.value}</MarkdownRenderer>
              </article>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Action;
