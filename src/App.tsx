import React, { useState } from 'react';
import GuionesClasesSection from './components/GuionesClasesSection';

// --- 4TO A 6TO - MANUALES ---
const manualesPrimaria = [
  { id: 'manual-4to', grado: '4to Grado', titulo: 'Manual Ciencia y Tecnología 4to Grado 2027', precio: 15, img: '/images/4to.jpg', desc: 'Manual completo + actividades + evaluaciones.' },
  { id: 'manual-5to', grado: '5to Grado', titulo: 'Manual Ciencia y Tecnología 5to Grado 2027', precio: 15, img: '/images/5to.jpg', desc: 'Manual completo + actividades + evaluaciones.' },
  { id: 'manual-6to', grado: '6to Grado', titulo: 'Manual Ciencia y Tecnología 6to Grado 2027', precio: 15, img: '/images/6to.jpg', desc: 'Manual completo + actividades + evaluaciones.' },
];

// --- 1ER Y 2DO BACHILLERATO - MANUALES ---
const manualesBachi = [
  { id: 'manual-1-bachi', grado: '1er Año Bachillerato', titulo: 'Manual Ciencia y Tecnología 1er Año Bachillerato 2027', precio: 20, img: '/images/1er-bachi.jpg', desc: 'Manual + guiones + evaluaciones.' },
  { id: 'manual-2-bachi', grado: '2do Año Bachillerato', titulo: 'Manual Ciencia y Tecnología 2do Año Bachillerato 2027', precio: 20, img: '/images/2do-bachi.jpg', desc: 'Manual + guiones + evaluaciones.' },
];

// --- MODELOS / PLANTILLAS ---
const modelos = [
  { id: 'modelo-examen', titulo: 'Modelo de Examen - Ciencia y Tecnología', precio: 5, desc: 'Plantilla Word editable de examen con clave.' },
  { id: 'modelo-planificacion', titulo: 'Modelo de Planificación Trimestral 2027', precio: 5, desc: 'Planificación lista para adaptar.' },
  { id: 'modelo-lista-cotejo', titulo: 'Modelo Lista de Cotejo y Rúbrica', precio: 5, desc: 'Rúbricas y listas de cotejo editables.' },
];

// --- ZIP GESTION ACADEMICA ---
const gestionAcademica = [
  { id: 'zip-gestion', titulo: 'ZIP Gestión Académica 2027 - Paquete Completo', precio: 30, desc: 'ZIP con: Control de notas, asistencia, planificación, actas, informes y modelos. Todo en Word y Excel editable.' },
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

      {/* 4TO A 6TO */}
      <section id="primaria" className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-center">📚 4to a 6to Grado - Manuales</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-6">{manualesPrimaria.map(p => <TarjetaSimple key={p.id} p={p} />)}</div>
      </section>

      {/* 1ER Y 2DO BACHILLERATO - MANUALES */}
      <section id="bachillerato" className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-center">🎓 1er y 2do Año Bachillerato - Manuales</h2>
        <div className="grid md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">{manualesBachi.map(p => <TarjetaSimple key={p.id} p={p} />)}</div>
      </section>

      {/* GUIONES - VIENE DEL OTRO ARCHIVO, CON VISTA PREVIA DE LA FOTO */}
      <GuionesClasesSection />

      {/* MODELOS */}
      <section id="modelos" className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-center">📝 Modelos y Plantillas</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-6">{modelos.map(p => <TarjetaSimple key={p.id} p={p} />)}</div>
      </section>

      {/* ZIP GESTION ACADEMICA */}
      <section id="gestion" className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-center">📦 ZIP Gestión Académica 2027</h2>
        <p className="text-center text-slate-600 mt-2">No se descarga gratis. Solo Vista Previa y Compra.</p>
        <div className="grid md:grid-cols-1 gap-6 mt-6 max-w-2xl mx-auto">{gestionAcademica.map(p => <TarjetaSimple key={p.id} p={p} />)}</div>
      </section>

      {/* BIBLIOTECA */}
      <section id="biblioteca" className="max-w-6xl mx-auto px-4 py-10 text-center">
        <h2 className="text-2xl font-bold">📖 Biblioteca</h2>
        <p className="text-slate-600 mt-2">Recursos y lecturas de apoyo.</p>
      </section>

      <footer className="bg-slate-900 text-white text-center py-6 text-sm">CienciaLab © 2027</footer>
    </div>
  );
}
