'use client';

import { useState } from 'react';
import BarcodeScanner from './BarcodeScanner';
import { useIsMobile } from '../hooks/useIsMobile';
// Importujeme naši databázi a funkce z firebase
import { db } from '../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

export default function StartProductionModal({ onClose }) {
  const [orderCode, setOrderCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const isMobile = useIsMobile();

  // Funkci měníme na "async", aby mohla čekat na odpověď z databáze
  const processCode = async (code) => {
    if (!code) return;
    setIsLoading(true); // Začínáme načítat

    try {
      // Vytvoříme odkaz na dokument v kolekci "orders" s ID podle naskenovaného kódu
      const docRef = doc(db, 'orders', code);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        // Dokument existuje!
        alert(`Zakázka ${code} nalezena!`);
        // Zde budeme pokračovat v dalších krocích...
      } else {
        // Dokument neexistuje.
        alert(`CHYBA: Zakázka s číslem ${code} v databázi neexistuje!`);
      }
    } catch (error) {
      console.error("Chyba při komunikaci s databází:", error);
      alert("Nastala chyba při připojení k databázi.");
    } finally {
      setIsLoading(false); // Končíme načítání
    }
  };

  const handleScanSuccess = (decodedText) => {
    setOrderCode(decodedText);
    processCode(decodedText);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    processCode(orderCode);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-lg bg-white p-6 shadow-2xl">
        <h2 className="mb-4 text-2xl font-bold text-gray-800">
          Načíst výrobní zakázku
        </h2>

        {isMobile && !isLoading && (
          <>
            <div id="barcode-scanner-placeholder" className="mb-4 w-full rounded-md"></div>
            <BarcodeScanner onScanSuccess={handleScanSuccess} />
          </>
        )}

        {isLoading && <div className="mb-4 flex h-48 w-full items-center justify-center rounded-md bg-gray-200">Načítám...</div>}

        <input
          type="text"
          value={orderCode}
          onChange={(e) => setOrderCode(e.target.value)}
          placeholder="Naskenujte nebo zadejte kód"
          autoFocus
          className="w-full rounded-md border border-gray-300 p-3 text-lg focus:border-blue-500 focus:ring-blue-500"
        />

        <div className="mt-6 flex justify-between">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-gray-200 px-5 py-2 font-semibold text-gray-700 transition hover:bg-gray-300"
          >
            Zavřít
          </button>
          <button
            type="submit"
            disabled={!orderCode || isLoading}
            className="rounded-lg bg-blue-600 px-5 py-2 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            {isLoading ? 'Kontroluji...' : 'Zkontrolovat zakázku'}
          </button>
        </div>
      </form>
    </div>
  );
}