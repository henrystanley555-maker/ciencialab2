import React, { useState } from 'react';

// --- DATOS ---
const manualesPrimaria = [
  { id: 'manual-4to', grado: '4to Grado', titulo: 'Manual Ciencia y Tecnología 4to Grado 2027', precio: 15, img: '/images/4to.jpg', desc: 'Manual completo + actividades + evaluaciones.' },
  { id: 'manual-5to', grado: '5to Grado', titulo: 'Manual Ciencia y Tecnología 5to Grado 2027', precio: 15, img: '/images/5to.jpg', desc: 'Manual completo + actividades + evaluaciones.' },
  { id: 'manual-6to', grado: '6to Grado', titulo: 'Manual Ciencia y Tecnología 6to Grado 2027', precio: 15, img: '/images/6to.jpg', desc: 'Manual completo + actividades + evaluaciones.' },
];
const manualesBachi = [
  { id: 'manual-1-bachi', grado: '1er Año Bachillerato', titulo: 'Manual Ciencia y Tecnología 1er Año Bachillerato 2027', precio: 20, img: '/images/1er-bachi.jpg', desc: 'Manual + guiones + evaluaciones.' },
  { id: 'manual-2-bachi', grado: '2do Año Bachillerato', titulo: 'Manual Ciencia y Tecnología 2do Año Bachillerato 2027', precio: 20, img: '/images/2do-bachi.jpg', desc: 'Manual + guiones + evaluaciones.' },
];
const modelos = [
  { id: 'modelo-examen', titulo: 'Modelo de Examen - Ciencia y Tecnología', precio: 5, desc: 'Plantilla Word editable de examen con clave.' },
  { id: 'modelo-planificacion', titulo: 'Modelo de Planificación Trimestral 2027', precio: 5, desc: 'Planificación lista para adaptar.' },
  { id: 'modelo-lista-cotejo', titulo: 'Modelo Lista de Cotejo y Rúbrica', precio: 5, desc: 'Rúbricas y listas de cotejo editables.' },
];
const gestionAcademica = [
  { id: 'zip-gestion', titulo: 'ZIP Gestión Académica 2027 - Paquete Completo', precio: 30, desc: 'ZIP con: Control de notas, asistencia, planificación, actas, informes y modelos. Todo en Word y Excel editable.' },
];
const guiones = [
  { id: 'guiones-1', grado: '1.º Año de Bachillerato', titulo: 'Guiones de Clases 2027 — 1.º Año (96 Guiones)', precio: 20, desc: 'Archivo Word 100% editable, 96 guiones de 1 página. Electroquímica hasta Fisiología Humana. Trimestre I (30) · II (39) · III (27)', archivo: '01_Guiones_Clases_2027_1er_Anio_Anio_Completo.docx' },
  { id: 'guiones-2', grado: '2.º Año de Bachillerato', titulo: 'Guiones de Clases 2027 — 2.º Año (96 Guiones)', precio: 20, desc: 'Archivo Word 100% editable, 96 guiones de 1 página. Ciencias del Espacio hasta Ecología y Ambiente. Trimestre I (33) · II (42) · III (21)', archivo: '02_Guiones_Clases_2027_2do_Anio_Anio_Completo.docx' },
];

function TarjetaSimple({ p }: { p: any }) {
  const [agregado, setAgregado] = useState(false);
  const [preview, setPreview] = useState(false);
  return (
    <article className="bg-white rounded-2xl shadow border overflow-hidden">
      {p.img && <img src={p.img} alt={p.titulo} className="w-full h-48 object-cover" />}
      <div className="p-4">
        {p.grado && <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full font-bold">{p.grado}</span>}
        <h3 className="font-bold mt-2 leading-tight">{p.titulo}</h3>
        <p className="text-sm text-slate-600 mt-1">{p.desc}</p>
        <p className="font-bold text-xl mt-2">${p.precio}.00</p>
        <div className="grid grid-cols-2 gap-2 mt-3">
          <button onClick={() => setPreview(true)} className="border-2 border-indigo-700 text-indigo-700 rounded-lg py-2 font-bold text-sm">👁️ Vista Previa</button>
          <button onClick={() => setAgregado(true)} className="bg-emerald-600 text-white rounded-lg py-2 font-bold text-sm">{agregado ? '✓ Agregado' : 'Agregar'}</button>
        </div>
      </div>
      {preview && (
        <div onClick={() => setPreview(false)} className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-xl max-w-2xl w-full overflow-hidden">
            <div className="p-3 flex justify-between font-bold border-b"><span>Vista Previa</span><button onClick={() => setPreview(false)}>✕ Cerrar</button></div>
            {p.img ? <img src={p.img} className="w-full" alt="Vista previa" /> : <p className="p-6 text-center text-sm text-slate-600">{p.desc}<br/>Al comprar recibe el archivo completo editable.</p>}
          </div>
        </div>
      )}
    </article>
  );
}

function SeccionGuiones() {
  const [selected, setSelected] = useState<any>(null);
  const [metodo, setMetodo] = useState<'paypal' | 'transferencia'>('paypal');
  const [email, setEmail] = useState('');
  const [confirmado, setConfirmado] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  return (
    <section id="guiones-de-clases" className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-center">📝 Guiones de Clases 2027 en Word Editable — Ciencia y Tecnología</h2>
      <p className="text-center text-slate-600 mt-2 text-sm">96 guiones por grado · $20.00 c/u · Pago PayPal o Transferencia a Cuenta de Ahorro</p>
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        {guiones.map((pkg) => (
          <article key={pkg.id} className="bg-white rounded-2xl shadow border p-6">
            <span className="text-xs font-bold text-indigo-700 uppercase">{pkg.grado}</span>
            <h3 className="font-bold mt-1">{pkg.titulo}</h3>
            <p className="text-sm text-slate-600 mt-1">{pkg.desc}</p>
            <p className="font-bold text-2xl mt-2">${pkg.precio}.00 USD</p>
            <div className="space-y-2 mt-4">
              <button onClick={() => setShowPreview(true)} className="w-full py-3 rounded-xl font-bold text-sm border-2 border-indigo-700 text-indigo-700">👁️ Ver Vista Previa - Guión 1.1 Electroquímica</button>
              <button onClick={() => { setSelected(pkg); setConfirmado(false); }} className="w-full py-3 rounded-xl font-bold text-sm bg-slate-900 text-white">Comprar Word {pkg.grado} (${pkg.precio}.00)</button>
            </div>
          </article>
        ))}
      </div>
      {selected && (
        <div className="bg-white rounded-2xl border p-6 mt-6 space-y-4">
          <h4 className="font-bold">Resumen: {selected.titulo} - ${selected.precio}.00</h4>
          <div className="grid md:grid-cols-2 gap-3">
            <button onClick={() => setMetodo('paypal')} className={`p-4 rounded-xl border text-left ${metodo === 'paypal' ? 'border-blue-600 bg-blue-50' : 'border-slate-200'}`}><b>Pagar con PayPal</b><p className="text-xs text-slate-600">Pago electrónico seguro.</p></button>
            <button onClick={() => setMetodo('transferencia')} className={`p-4 rounded-xl border text-left ${metodo === 'transferencia' ? 'border-emerald-600 bg-emerald-50' : 'border-slate-200'}`}><b>Transferencia a Cuenta de Ahorro</b><p className="text-xs text-slate-600">Banco Agrícola - Cuenta de Ahorro</p></button>
          </div>
          {metodo === 'paypal' ? (
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs"><b>PayPal:</b> pagos@ciencialab.com<br/>Monto: ${selected.precio}.00 USD<br/><a href="https://paypal.me/ciencialab/20" target="_blank" rel="noreferrer" className="inline-block mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-bold">Pagar en PayPal</a></div>
          ) : (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs"><b>Banco Agrícola - Cuenta de Ahorro</b><br/>Número: 0000-0000-0000<br/>Titular: Titular de la Cuenta<br/>Enviar comprobante a WhatsApp: +503 0000-0000</div>
          )}
          <div className="flex flex-col sm:flex-row gap-3">
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Tu correo para recibir el Word (.docx)" className="flex-1 px-3 py-2.5 rounded-xl border text-sm" />
            <button onClick={() => setConfirmado(true)} className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm">Confirmar Solicitud de Compra</button>
          </div>
          {confirmado && <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">✅ Solicitud registrada para <b>{selected.archivo}</b>. Al confirmar tu pago recibirás el archivo en {email || 'tu correo'}.</div>}
        </div>
      )}
      {showPreview && (
        <div onClick={() => setShowPreview(false)} className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-xl max-w-3xl w-full overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="p-3 flex justify-between font-bold border-b"><span>Vista Previa - GUIÓN 1.1 | Electroquímica</span><button onClick={() => setShowPreview(false)}>✕ Cerrar</button></div>
            <img src="/images/guion-1-preview.jpg" className="w-full" alt="Vista previa Guión 1.1" />
            <p className="p-4 text-center text-sm text-slate-600">Muestra. Al comprar recibe los 96 guiones completos en Word editables.</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default function App() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <header className="bg-indigo-900 text-white text-center py-10 px-4">
        <h1 className="text-3xl md:text-4xl font-bold">CienciaLab - Ciencia y Tecnología</h1>
        <p className="mt-2 text-indigo-200">Manuales, Guiones, Modelos y Gestión Académica 2027</p>
        <div className="flex flex-wrap justify-center gap-2 mt-5">
          <a href="#primaria" className="bg-white text-indigo-900 px-4 py-2 rounded-full font-bold text-sm">4to a 6to</a>
          <a href="#bachillerato" className="bg-emerald-500 px-4 py-2 rounded-full font-bold text-sm">Bachillerato</a>
          <a href="#guiones-de-clases" className="bg-amber-400 text-black px-4 py-2 rounded-full font-bold text-sm">Guiones</a>
          <a href="#modelos" className="bg-white/20 px-4 py-2 rounded-full font-bold text-sm">Modelos</a>
          <a href="#gestion" className="bg-white/20 px-4 py-2 rounded-full font-bold text-sm">ZIP Gestión</a>
        </div>
      </header>
      <section id="primaria" className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-center">📚 4to a 6to Grado - Manuales</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-6">{manualesPrimaria.map(p => <TarjetaSimple key={p.id} p={p} />)}</div>
      </section>
      <section id="bachillerato" className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-center">🎓 1er y 2do Año Bachillerato - Manuales</h2>
        <div className="grid md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">{manualesBachi.map(p => <TarjetaSimple key={p.id} p={p} />)}</div>
      </section>
      <SeccionGuiones />
      <section id="modelos" className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-center">📝 Modelos y Plantillas</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-6">{modelos.map(p => <TarjetaSimple key={p.id} p={p} />)}</div>
      </section>
      <section id="gestion" className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-center">📦 ZIP Gestión Académica 2027</h2>
        <p className="text-center text-slate-600 mt-2 text-sm">No se descarga gratis. Solo Vista Previa y Compra.</p>
        <div className="grid gap-6 mt-6 max-w-2xl mx-auto">{gestionAcademica.map(p => <TarjetaSimple key={p.id} p={p} />)}</div>
      </section>
      <section id="biblioteca" className="max-w-6xl mx-auto px-4 py-10 text-center">
        <h2 className="text-2xl font-bold">📖 Biblioteca</h2>
        <p className="text-slate-600 mt-2">Recursos y lecturas de apoyo.</p>
      </section>
      <footer className="bg-slate-900 text-white text-center py-6 text-sm">CienciaLab © 2027</footer>
    </div>
  );
}
