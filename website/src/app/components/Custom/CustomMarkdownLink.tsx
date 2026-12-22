import { ComponentProps } from 'react';
import { ExtraProps } from 'react-markdown';
import { PlacesType } from 'react-tooltip';

type AnchorProps = ComponentProps<'a'> & ExtraProps;

const CustomMarkdownLink = ({ href, children, ...props }: AnchorProps) => {
  const tooltip = props['data-tooltip-id'];
  const content = props['data-tooltip-content'];
  const place = props['data-tooltip-place'] || 'top';
  const isExternal = /^https?:\/\//i.test(href ?? '');
  const target = props.target || (isExternal ? '_blank' : undefined);

  const rel = props.rel || (target === '_blank' ? 'noopener noreferrer' : undefined);

  if (tooltip && content) {
    return (
      <a
        className='tooltip-link'
        data-tooltip-id={tooltip as string}
        data-tooltip-content={content as string}
        data-tooltip-place={place as PlacesType}
      >
        {children}
      </a>
    );
  }

  return (
    <a target={target} href={href} rel={rel}>
      {children}
    </a>
  );
};

export default CustomMarkdownLink;
