import { initiales } from '../../format.js';

export default function Avatar({ nom }) {
  return <span className="avatar" aria-hidden="true">{initiales(nom)}</span>;
}
