import React, { useState } from 'react';

export default function GuionesClasesSection() {
  const [tab, setTab] = useState<'primero' | 'segundo'>('primero');
  const [preview, setPreview] = useState(false);
  const [agregado, setAgregado] = useState(false);

  const datos = {
    primero: {
      titulo: 'Plantillas Guiones Primer Año 2027',
      precio: 20,
      cantidad: '96 guiones completos',
      guion: 'GUIÓN 1.1 | Electroquímica',
      tema: 'Reacciones redox: agentes oxidantes y reductores',
      descripcion: '96 guiones de clases listos para usar. Incluye objetivo, indicadores de logro, secuencia didáctica, actividades y evaluación.',
      lista: ['96 guiones en Word editables', 'Secuencia didáctica completa', 'Actividades y evaluación incluida', 'Listo para imprimir y usar'],
    },
    segundo: {
      titulo: 'Plantillas Guiones de Clases Segundo Año 2027',
      precio: 20,
      cantidad: '96 guiones completos',
      guion: 'GUIÓN 1.1 | Electroquímica',
      tema: 'Reacciones redox: agentes oxidantes y reductores',
      descripcion: '96 guiones de clases listos para usar. Incluye objetivo, indicadores de logro, secuencia didáctica, actividades y evaluación.',
      lista: ['96 guiones en Word editables', 'Secuencia didáctica completa', 'Actividades y evaluación incluida', 'Listo para imprimir y usar'],
    },
  };

  const actual = datos[tab];

  return (
    <section id="guiones-de-clases" className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl md:text-3xl font-bold text-center">📝 Guiones de Clases 2027</h2>
      <p className="text-center text-slate-600 mt-2">Elige el año y mira la vista previa antes de comprar</p>

      {/* PESTAÑAS */}
      <div className="flex justify-center gap-2 mt-6">
        <button
          onClick={() => setTab('primero')}
          className={`px-5 py-2.5 rounded-full font-bold text-sm ${tab === 'primero' ? 'bg-indigo-700 text-white' : 'bg-white border'}`}
        >
          1er Año
        </button>
        <button
          onClick={() => setTab('segundo')}
          className={`px-5 py-2.5 rounded-full font-bold text-sm ${tab === 'segundo' ? 'bg-indigo-700 text-white' : 'bg-white border'}`}
        >
          2do Año
        </button>
      </div>

      {/* TARJETA */}
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow border overflow-hidden mt-6">
        <div className="bg-indigo-900 text-white p-5">
          <span className="bg-amber-400 text-black text-xs font-bold px-2 py-1 rounded-full">2027 • {actual.cantidad}</span>
          <h3 className="text-xl font-bold mt-2">{actual.titulo}</h3>
          <p className="text-indigo-200 text-sm mt-1">{actual.descripcion}</p>
        </div>

        <div className="p-5">
          <ul className="space-y-2 text-sm">
            {actual.lista.map((item) => (
              <li key={item}>✅ {item}</li>
            ))}
          </ul>

          <div className="flex items-center justify-between mt-5">
            <span className="text-2xl font-bold">${actual.precio}.00</span>
            <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-bold">Disponible</span>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4">
            <button
              onClick={() => setPreview(true)}
              className="border-2 border-indigo-700 text-indigo-700 rounded-lg py-3 font-bold text-sm"
            >
              👁️ Ver Vista Previa
            </button>
            <button
              onClick={() => setAgregado(true)}
              className="bg-emerald-600 text-white rounded-lg py-3 font-bold text-sm"
            >
              {agregado ? '✓ Agregado' : 'Agregar'}
            </button>
          </div>

          <p className="text-center text-xs text-slate-500 mt-3">
            {actual.guion} • {actual.tema}
          </p>
        </div>
      </div>

      {/* MODAL VISTA PREVIA */}
      {preview && (
        <div onClick={() => setPreview(false)} className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-xl max-w-3xl w-full overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="p-3 flex justify-between items-center font-bold border-b">
              <span>Vista Previa - {actual.guion}</span>
              <button onClick={() => setPreview(false)} className="bg-slate-100 px-3 py-1 rounded-full">✕ Cerrar</button>
            </div>
            <img src="/images/guion-1-preview.jpg" className="w-full" alt="Vista previa Guión 1.1 Electroquímica" />
            <p className="p-4 text-center text-sm text-slate-600">
              Esta es una muestra. Al comprar recibe los {actual.cantidad} completos en Word editables.
            </p>
            <div className="p-4 pt-0">
              <button onClick={() => { setPreview(false); setAgregado(true); }} className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold">
                Comprar - ${actual.precio}.00
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
  }
}
