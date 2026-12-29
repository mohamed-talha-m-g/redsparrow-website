import Fill from './Fill.jsx';
import Icon from './Icon.jsx';

// A link that looks like a button, or a real button when it has no href.
export default function Button({ href, light = false, className = '', children, ...rest }) {
  const Tag = href ? 'a' : 'button';
  return (
    <Tag className={`btn ${light ? 'btn--light' : 'btn--red'} ${className}`.trim()} href={href} {...rest}>
      <Fill colour={light ? '#fff' : '#d91b2a'} />
      <span>{children}</span>
      <Icon name="arrow" size={20} strokeWidth={2.6} className="btn__arrow" />
    </Tag>
  );
}
