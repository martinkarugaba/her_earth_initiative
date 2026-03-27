import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <div className="bg-white p-6 rounded-full shadow-sm mb-8 border border-gray-100 flex items-center justify-center">
        <span className="material-symbols-outlined text-5xl text-[#2a6b5e]" style={{ fontVariationSettings: "'FILL' 1" }}>
          search_off
        </span>
      </div>
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1b1c1a] mb-4">
        Page Not Found
      </h1>
      <p className="text-lg text-gray-600 mb-8 max-w-[500px]">
        Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or never existed.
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
