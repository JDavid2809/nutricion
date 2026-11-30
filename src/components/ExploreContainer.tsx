import './ExploreContainer.css';

const ExploreContainer: React.FC = () => {
  return (
    <div id="container" className="mx-auto flex max-w-md flex-col items-center gap-3 px-6 pt-safe pb-safe">
      <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary ios:tracking-tight android:uppercase">
        Nutrición Multiplataforma
      </span>
      <strong className="text-xl font-bold text-on-surface dark:text-white">Ready to create an app?</strong>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Start with Ionic{' '}
        <a
          className="font-medium text-primary underline-offset-4 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
          href="https://ionicframework.com/docs/components"
        >
          UI Components
        </a>{' '}
        and Tailwind CSS v4.
      </p>
    </div>
  );
};

export default ExploreContainer;
