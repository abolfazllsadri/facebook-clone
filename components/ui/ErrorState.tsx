type ErrorStateProps = {
  title: string;
  description: string;
  code?: string; // big gradient label such as "404"
  icon?: React.ReactNode; // used when there is no code
  fullPage?: boolean; // true for pages outside the main layout
  children?: React.ReactNode; // action buttons
};

export default function ErrorState({
  title,
  description,
  code,
  icon,
  fullPage = false,
  children,
}: ErrorStateProps) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center px-4 text-center ${
        fullPage ? "h-dvh overflow-y-auto bg-gray-100" : "min-h-96 py-10"
      }`}
    >
      <div className="motion-safe:animate-fade-up relative mb-6">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 scale-150 rounded-full bg-blue-400/30 blur-3xl"
        />

        {code ? (
          <span className="motion-safe:animate-float block bg-linear-to-br from-blue-500 to-indigo-600 bg-clip-text text-8xl font-black text-transparent select-none sm:text-9xl">
            {code}
          </span>
        ) : (
          <span className="shadow-facebook motion-safe:animate-float bg-surface flex h-24 w-24 items-center justify-center rounded-full">
            {icon}
          </span>
        )}
      </div>

      <h1 className="mb-2 text-2xl font-bold text-gray-900 sm:text-3xl">
        {title}
      </h1>

      <p className="mb-6 max-w-md text-base text-gray-500">{description}</p>

      <div className="flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
        {children}
      </div>
    </div>
  );
}
