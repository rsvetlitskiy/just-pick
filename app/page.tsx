import Roulette from '@/components/Roulette';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto py-12">
        <Roulette />
      </div>
    </div>
  );
}
