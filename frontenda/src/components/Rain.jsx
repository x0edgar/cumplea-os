import { useMemo } from 'react';

/**
 * Componente de lluvia: dibuja múltiples gotas SVG cayendo lentamente.
 * Las gotas no bloquean clics (pointer-events:none), así puedes abrir el sobre.
 */
export default function Rain({ count = 70 }) {
  // Generamos gotas una sola vez (montaje)
  const drops = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,              // posición horizontal (%)
      delay: -Math.random() * 8,           // desfase negativo para desincronizar
      duration: 7 + Math.random() * 9,     // velocidad de caída (s)
      scale: 0.6 + Math.random() * 0.9,    // tamaño relativo
      opacity: 0.55 + Math.random() * 0.4, // visibilidad de la gota
    }));
  }, [count]);

  return (
    <div className="rain" aria-hidden="true">
      {drops.map((d) => {
        const style = {
          left: `${d.x}%`,
          opacity: d.opacity,
        };
        // Variables CSS personalizadas para animación
        style['--dur'] = `${d.duration}s`;
        style['--delay'] = `${d.delay}s`;
        style['--scale'] = d.scale;

        return (
          <div className="drop" key={d.id} style={style}>
            <svg viewBox="0 0 32 32" className="drop-svg">
              {/* Forma simple de gota */}
              <path
                d="M16 2 C11 11,7 16,7 21 a9 9 0 0 0 18 0 c0-5-4-10-9-19z"
                fill="currentColor"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
