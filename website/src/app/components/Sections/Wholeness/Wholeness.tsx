'use client';

import { SlGlobe } from 'react-icons/sl';
import { useIntlayer } from 'react-intlayer';
import { MarkdownRenderer } from 'react-intlayer/markdown';

import { Examples, Experiment } from '@/app/components/Sections/Wholeness';
import { useMenu } from '@/app/hooks/useMenu';
import { useIntersectionObserver } from '@/app/hooks/useScrollEffects';
import { useEffect, useRef } from 'react';
import ReadingSuggestion from '../../Custom/ReadingSuggestion';
import Quote from '../Quote';

const Wholeness = ({ id }: { id: string }) => {
  const sectionKey = 'wholeness';
  const content = useIntlayer(`${sectionKey}-section`);
  const ref = useRef<HTMLDivElement | null>(null);
  const [isIntersecting] = useIntersectionObserver(ref);
  const { setActiveMenu } = useMenu();

  useEffect(() => {
    if (isIntersecting) {
      setActiveMenu({ root: 'philosophy', child: id });
    }
  }, [id, isIntersecting, setActiveMenu]);

  return (
    <section id={id} ref={ref} className='relative max-w-screen mx-auto overflow-hidden py-0'>
      {/* Decorative Elements */}
      <div className='-z-10 absolute top-0 left-0 right-0 h-32 bg-linear-to-b from-white to-transparent' />

      <div className='moving-bg'></div>
      <div className='moving-bg moving-bg2'></div>
      <div className='moving-bg moving-bg3'></div>

      <div className='max-w-4xl mx-auto px-4'>
        <div className='mx-auto my-32 pb-1 bg-white/80 rounded-2xl'>
          <div className='relative top-0 flex flex-col items-center h-32 overflow-hidden'>
            <div className='relative -top-32'>
              <SlGlobe className='text-blue-200' size={250} />
            </div>
          </div>

          <div
            className={`group z-20 relative -mt-24  mb-0 mx-auto flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-lg transition-all duration-300 hover:scale-110 text-blue-600`}
          >
            <SlGlobe className='transition-all duration-300 group-hover:scale-110' size={40} />
          </div>

          <article className='prose-custom-all -mt-4 sm:-mt-10 md:-mt-12 lg:-mt-16 w-full mx-auto'>
            <h2 className='text-center mb-5'>{content.title}</h2>
            <h3 className='text-center'>
              <b>
                <em>{content.subtitle}</em>
              </b>
            </h3>
          </article>

          <Quote text={content.quote.value} />

          <article className='prose-custom-all max-w-4xl mx-auto px-6 sm:px-10'>
            <MarkdownRenderer>{content.description.value}</MarkdownRenderer>
            <MarkdownRenderer>{content.paragraph1.value}</MarkdownRenderer>
          </article>

          <Examples className='max-w-4xl mx-auto mt-16 mb-6 -ml-6 mr-6' />

          <article className='prose-custom-all max-w-4xl mx-auto my-12 px-6 sm:px-10'>
            <MarkdownRenderer>{content.paragraph2.value}</MarkdownRenderer>
            <MarkdownRenderer>{content.paragraph3.value}</MarkdownRenderer>
            <MarkdownRenderer>{content.paragraph4.value}</MarkdownRenderer>
            <MarkdownRenderer>{content.paragraph5.value}</MarkdownRenderer>
          </article>

          <Experiment className='max-w-4xl mx-auto mt-20 mb-6 ml-6 -mr-6' />
        </div>
      </div>

      <ReadingSuggestion className='-mt-24 mb-24 z-10' content={content.reading.value} />

      {/* Decorative Elements */}
      <div className='-z-10 absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-white to-transparent' />
    </section>
  );
};

export default Wholeness;
