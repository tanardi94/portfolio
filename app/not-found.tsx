import type { Metadata } from 'next';
import NotFoundView from './components/NotFoundView';

export const metadata: Metadata = {
  title: '404 - Route not found',
  description: 'The page you were looking for does not exist or has moved.',
};

export default function NotFound() {
  return <NotFoundView />;
}
