import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface UnderConstructionProps {
  title?: string;
  description?: string;
}

export function UnderConstruction({ 
  title = "Page Under Construction",
  description = "We are currently working hard behind the scenes to bring you this content. Please check back later!"
}: UnderConstructionProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center py-12">
      <div className="bg-white p-6 rounded-full shadow-sm mb-8 border border-gray-100 flex items-center justify-center">
        <span className="material-symbols-outlined text-5xl text-[#ce9933]" style={{ fontVariationSettings: "'FILL' 1" }}>
          construction
        </span>
      </div>
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1b1c1a] mb-4">
        {title}
      </h1>
      <p className="text-lg text-gray-600 mb-8 max-w-[500px]">
        {description}
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button asChild size="lg" className="bg-[#2a6b5e] hover:bg-[#1f5046] text-white rounded-full px-8">
          <Link href="/">
            Return Home
          </Link>
        </Button>
      </div>
    </div>
  );
}
