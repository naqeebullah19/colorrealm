import { ReactNode } from 'react';
interface ButtonProps { children: ReactNode; onClick?: () => void; variant?: 'primary'|'secondary'|'ghost'; size?: 'sm'|'md'|'lg'; disabled?: boolean; className?: string; type?: 'button'|'submit'; }
export function Button({ children, onClick, variant='primary', size='md', disabled, className='', type='button' }: ButtonProps) {
  const vc = { primary:'btn-primary', secondary:'btn-secondary', ghost:'btn-ghost' }[variant];
  const sc = { sm:'btn-sm', md:'', lg:'btn-lg' }[size];
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`btn ${vc} ${sc} ${className}`}
      style={{ opacity: disabled ? 0.45 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}>
      {children}
    </button>
  );
}
