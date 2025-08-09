import React from 'react';
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default'|'outline' };
export const Button: React.FC<Props> = ({ variant='default', className='', children, ...rest }) => {
  const base = variant === 'outline' ? 'border px-4 py-2 rounded' : 'bg-slate-900 text-white px-4 py-2 rounded';
  return <button className={base + ' ' + className} {...rest}>{children}</button>;
};
export default Button;
