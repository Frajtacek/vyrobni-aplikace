'use client';

import { useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

const BarcodeScanner = ({ onScanSuccess }) => {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      'barcode-scanner-placeholder', // ID divu z našeho modálu
      {
        qrbox: {
          width: 250,
          height: 100,
        },
        fps: 10, // Skenuje 10x za sekundu
        rememberLastUsedCamera: true,
        supportedScanTypes: [0], // 0 znamená pouze čárové kódy
      },
      false
    );

    const handleScanSuccess = (decodedText, decodedResult) => {
      scanner.clear();
      onScanSuccess(decodedText);
    };

    const handleScanError = (error) => {
      // Tady můžeme řešit chyby, prozatím je ignorujeme
      // console.error(error);
    };

    scanner.render(handleScanSuccess, handleScanError);

    // Funkce pro úklid po sobě, když se komponenta zavře
    return () => {
      scanner.clear();
    };
  }, [onScanSuccess]);

  return null; // Tato komponenta nic nezobrazuje, jen ovládá logiku skeneru
};

export default BarcodeScanner;