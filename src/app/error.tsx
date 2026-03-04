'use client';

const Error = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
    <h1 className="font-futura-pt text-4xl font-medium text-brand">
      Something went wrong
    </h1>
    <p className="mt-4 max-w-md font-joanna-sans text-brand/70 leading-relaxed">
      An unexpected error occurred. Please try again.
    </p>
    {error.digest && (
      <p className="mt-2 font-joanna-sans text-sm text-brand/40">
        Error ID: {error.digest}
      </p>
    )}
    <button
      type="button"
      onClick={reset}
      className="mt-8 rounded-full bg-brand px-8 py-3 font-joanna-sans font-medium text-white transition-opacity hover:opacity-90"
    >
      Try again
    </button>
  </div>
);

export default Error;
