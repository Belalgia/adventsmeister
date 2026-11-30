import { CopyButton } from '../../ui/CopyButton.tsx';
import './RewardValue.css';

/** The reward text. The only selectable and copyable text in the whole app. */
export function RewardValue({ value }: { value: string }) {
  return (
    <div className="reward-value">
      <span className="reward-value__text selectable">{value}</span>
      <CopyButton value={value} />
    </div>
  );
}
