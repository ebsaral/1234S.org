import { MarkdownProvider } from 'react-intlayer/markdown';
import Markdown, { defaultUrlTransform } from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import rehypeUnwrapImages from 'rehype-unwrap-images';
import remarkAttrs from 'remark-attrs';
import remarkGfm from 'remark-gfm';
import CustomMarkdownLink from '../Custom/CustomMarkdownLink';
import CustomMarkdownImage from './CustomMarkdownImage';

const MP = ({ children }: React.PropsWithChildren) => {
  const components = {
    a: CustomMarkdownLink,
    img: CustomMarkdownImage,
  };

  return (
    <MarkdownProvider
      renderMarkdown={(markdown) => {
        const content = typeof markdown === 'string' ? markdown : ((markdown as { content?: string }).content ?? '');

        return (
          <Markdown
            remarkPlugins={[remarkGfm, remarkAttrs]}
            rehypePlugins={[rehypeRaw, rehypeUnwrapImages]}
            components={components}
            urlTransform={(url) => (/^tel:/i.test(url) ? url : defaultUrlTransform(url))}
          >
            {content}
          </Markdown>
        );
      }}
    >
      {children}
    </MarkdownProvider>
  );
};

export default MP;
