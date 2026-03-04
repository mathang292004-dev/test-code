import Link from 'next/link';

const NotFound = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
    <h1 className="font-futura-pt text-6xl font-medium text-brand">404</h1>
    <h2 className="mt-4 font-futura-pt text-2xl font-medium text-brand">
      Page not found
    </h2>
    <p className="mt-4 max-w-md font-joanna-sans text-brand/70 leading-relaxed">
      The page you are looking for does not exist or has been moved.
    </p>
    <Link
      href="/"
      className="mt-8 rounded-full bg-brand px-8 py-3 font-joanna-sans font-medium text-white transition-opacity hover:opacity-90"
    >
      Go home
    </Link>
  </div>
);

export default NotFound;
