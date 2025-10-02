'use client';

import { useState } from 'react';
import StartProductionModal from '../components/StartProductionModal';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <button
        onClick={() => setIsModalOpen(true)}
        className="rounded-lg bg-blue-600 px-8 py-4 text-2xl font-bold text-white shadow-lg transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
      >
        Začít vyrábět
      </button>

      {isModalOpen && (
        <StartProductionModal onClose={() => setIsModalOpen(false)} />
      )}
    </main>
  );
}