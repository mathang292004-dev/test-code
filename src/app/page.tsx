import { redirect } from 'next/navigation';

/**
 * Home Page
 * Redirects to cover page
 */
const HomePage = () => {
  redirect('/cover');
};

export default HomePage;
