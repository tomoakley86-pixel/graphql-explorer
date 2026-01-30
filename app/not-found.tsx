// app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <div>
      <h1>404 - Not Found</h1>
      <p>The page or resource you're looking for doesn't exist.</p>
      <Link href="/">Return Home</Link>
    </div>
  );
}
