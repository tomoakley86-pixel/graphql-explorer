// components/schema/CategoryCard.tsx
import Link from 'next/link';

interface CategoryCardProps {
  title: string;
  description: string;
  count: number;
  href: string;
  icon: string;
}

export default function CategoryCard({ 
  title, 
  description, 
  count, 
  href, 
  icon 
}: CategoryCardProps) {
  return (
    <Link href={href}>
      <div>
        <div>
          <span>{icon}</span>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        <p>{count} items</p>
      </div>
    </Link>
  );
}
