'use client';
import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils/clipboard';

interface CopyButtonProps { value: string; label?: string; className?: string; size?: 'sm' | 'md'; }

export function CopyButton({ value, label = 'Copy', className = '', size = 'md' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    if (await copyToClipboard(value)) { setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };
  const isSmall = size === 'sm';
  return (
    <button onClick={handleCopy} title={`Copy: ${value}`} aria-label={`Copy ${value}`}
      className={`btn ${isSmall ? 'btn-sm' : ''} ${className}`}
      style={{ background: copied ? '#EDFAF3' : 'var(--bg-card)', color: copied ? '#1A7A4A' : 'var(--ink-3)', border: '1.5px solid', borderColor: copied ? '#A8E6C3' : 'var(--border-md)', padding: isSmall ? '5px 10px' : '7px 14px', fontSize: isSmall ? 11 : 12, fontWeight: 600, gap: 5 }}>
      {copied ? <Check size={isSmall ? 11 : 13} strokeWidth={2.5} /> : <Copy size={isSmall ? 11 : 13} />}
      {copied ? 'Copied!' : label}
    </button>
  );
}
