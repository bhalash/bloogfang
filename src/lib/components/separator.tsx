import '@/styles/separator.css';

export interface SeparatorProps {
  skew?: 'forward' | 'backward';
};

export function Separator({ skew = 'forward' }: SeparatorProps = {}) {
  return <hr className={`skew-separator h-0 my-6 w-full skew-${skew}`} />;
}
