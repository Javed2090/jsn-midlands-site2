import React from 'react';
export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className='', children, ...rest }) => (
  <div className={'border rounded p-4 ' + className} {...rest}>{children}</div>
);
export default Card;
