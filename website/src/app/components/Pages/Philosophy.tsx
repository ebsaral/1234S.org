'use client';

import EndingSection from '@/app/components/Sections/EndingSection';
import { FAQ } from '@/app/components/Sections/FAQ';
import { Health } from '@/app/components/Sections/Health';
import Hero from '@/app/components/Sections/Hero';
import Intro from '@/app/components/Sections/Intro';
import { Justice } from '@/app/components/Sections/Justice';
import { Wholeness } from '@/app/components/Sections/Wholeness';
import { useMenu } from '@/app/hooks/useMenu';
import { useEffect } from 'react';
import { useIntlayer } from 'react-intlayer';
import LastUpdate from '../Custom/LastUpdate';
import License from '../Custom/License';
import MarkdownProvider from '../Custom/MarkdownProvider';
import Title from '../Custom/Title';

const Philosophy = () => {
  const content = useIntlayer('philosophy-page-metadata');
  const navigation = useIntlayer('navigation');
  const { setActiveMenu } = useMenu();
  useEffect(() => {
    setActiveMenu({ root: 'philosophy' });
  }, [setActiveMenu]);
  return (
    <MarkdownProvider>
      <main>
        <Title title={content.title.value} />
        <Hero />
        <Intro id={navigation.intro.hash.value} />
        <Wholeness id={navigation.wholeness.hash.value} />
        <Justice id={navigation.justice.hash.value} />
        <Health id={navigation.health.hash.value} />
        <EndingSection id='ending' />
        <FAQ id={navigation.faq.hash.value} />
        <LastUpdate className='max-w-4xl mx-auto px-6 mb-10 text-gray-800 text-center' />
        <License className='max-w-4xl mx-auto px-6 mb-10 text-gray-800 text-center' />
      </main>
    </MarkdownProvider>
  );
};

export default Philosophy;
