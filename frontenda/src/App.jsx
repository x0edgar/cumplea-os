import { useState } from 'react';
import Rain from './components/Rain.jsx';
import Envelope from './components/Envelope.jsx';
import './index.css';

export default function App() {
  const [open, setOpen] = useState(false);

  const closeModal = () => setOpen(false);

  return (
    <div className="page sky">
      <Rain />

      <div className="center">
        <Envelope open={open} onToggle={() => setOpen(true)} />
      </div>

      {/* Modal con backdrop */}
      {open && (
        <div className="modal-root" role="dialog" aria-modal="true" aria-label="Mensaje de cumpleaños">
          <div className="modal-backdrop" onClick={closeModal} />
          <div className="modal-card" role="document">
            <h2 className="message-title">Feliz cumpleeeeeeeeeeee</h2>
            <p className="message-text" style={{ textAlign: 'left', whiteSpace: 'pre-line' }}>
              {`Feliz cumpleeeeeee, legal around the world dijo darrel, démele merito a la pagina ;), aprovechando que estudiamos lo mismo jajaja, bueno, normalmente no soy mucho de expresarme pero creo que vale la pena este momento, nos conocemos de hace muchos años y mucho de ese  tiempo si hemos sido "cercanos", tiempo que valoro y me ha dado a conocer lo buena persona que es usted, literal no lo piensa solo lo es, como consejo le digo, sea mas carepicha aveces, asi los maes no piensan que los esta coqueteando, yo se cosas ;) jajaja, pero bueno, de verdad ojala disfrute su día, escribiendo desde el pasado, ojalá se tome mucho guaro, se canten bastantes rancheras, buen baile pero que no pase nada a la casa jajja y no amanezcamos de goma para el día siguiente ir al tope fresh, aprecio mucho de verdad su amistad y si me necesita ahí voy a estar, siempre la voy ayudar en lo que pueda, feliz dia gotita, te quiero <3`}
            </p>
            <button className="close-btn close-btn--danger" onClick={closeModal} autoFocus>
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
