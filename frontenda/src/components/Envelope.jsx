/**
 * Sobre con:
 * - Franjas airmail alrededor (finas).
 * - Dos cintas diagonales desde arriba-izq y arriba-der hacia el centro.
 * - Hover: solapa se abre parcialmente.
 * - Click: abre modal externo (controlado por el padre).
 * - Pegatina: SOLO la manzana (sin círculo).
 */
export default function Envelope({ open, onToggle }) {
    const label = 'Abrir mensaje de cumpleaños';
  
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onToggle?.();
      }
    };
  
    return (
      <div
        className={`envelope ${open ? 'is-open' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={label}
        aria-expanded={open}
        onClick={onToggle}
        onKeyDown={handleKeyDown}
      >
        <div className="envelope__body">
          {/* Solapa superior (triángulo) */}
          <div className="envelope__flap" />
  
          {/* Cara blanca interna */}
          <div className="envelope__face" />
  
          {/* Franjas diagonales (arriba-izquierda y arriba-derecha) */}
          <div className="envelope__ribbon envelope__ribbon--left" aria-hidden="true" />
          <div className="envelope__ribbon envelope__ribbon--right" aria-hidden="true" />
  
          {/* Solo la manzana */}
          <div className="envelope__sticker" aria-hidden="true">
            <AppleSticker />
          </div>
        </div>
      </div>
    );
  }
  
  function AppleSticker() {
    return (
      <svg className="apple" viewBox="0 0 128 128" aria-hidden="true">
        {/* Hoja */}
        <path d="M86 22c10 0 18 7 18 15-9 4-21-2-25-11 2-3 4-4 7-4z" fill="#34a853" />
        {/* Manzana */}
        <path
          d="M64 36c13-10 35-6 41 11 4 12-1 27-8 37-8 12-19 22-33 22S39 97 31 84c-7-10-12-25-8-37C29 30 51 26 64 36z"
          fill="#e03a2f"
        />
        {/* Brillo */}
        <ellipse cx="51" cy="60" rx="7" ry="12" fill="#fff" opacity="0.5" />
      </svg>
    );
  }
  