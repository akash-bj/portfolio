export default function Button({ children, variant = 'primary', size = 'md', icon: Icon, href, onClick, ...props }) {
  const className = `btn btn--${variant} ${size !== 'md' ? `btn--${size}` : ''}`;

  if (href) {
    return (
      <a href={href} className={className} {...props}>
        {Icon && <Icon size={16} className="btn__icon" />}
        {children}
      </a>
    );
  }

  return (
    <button className={className} onClick={onClick} {...props}>
      {Icon && <Icon size={16} className="btn__icon" />}
      {children}
    </button>
  );
}

