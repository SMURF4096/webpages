import { withBasePath } from '@/lib/paths';

export default function EngineeringIcon({ name, className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <use href={`${withBasePath('/assets/engineering-icons.svg')}#${name}`} />
    </svg>
  );
}
