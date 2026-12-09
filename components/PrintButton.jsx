'use client';

export default function PrintButton() {
  return (
    <button className="btn btn-primary no-print" onClick={() => window.print()}>
      🖨️ Imprimir / Salvar em PDF
    </button>
  );
}
