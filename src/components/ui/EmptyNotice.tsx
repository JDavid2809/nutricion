import { IonIcon } from '@ionic/react';

interface EmptyNoticeProps {
  icon: string;
  title: string;
  description: string;
}

/** Spacious floating empty notice over pure white. */
export const EmptyNotice: React.FC<EmptyNoticeProps> = ({ icon, title, description }) => {
  return (
    <div className="surface-card flex flex-col items-center justify-center px-6 py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-well text-primary">
        <IonIcon icon={icon} className="text-xl" aria-hidden="true" />
      </div>
      <p className="m-0 mt-3 text-sm font-semibold text-ink">{title}</p>
      <p className="m-0 mt-1 text-xs text-ink-muted">{description}</p>
    </div>
  );
};
