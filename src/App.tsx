import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  FileText,
  Download,
  Landmark,
  ShoppingBag,
  Wallet,
} from 'lucide-react';

export interface PaqueteGuionClase {
  id: string;
  tabLabel: string;
  grado: '1.º Año de Bachillerato' | '2.º Año de Bachillerato';
  archivoWord: string;
  rutaDescargaPublic: string;
  titulo: string;
  descripcion: string;
  precioUsd: number;
  semanas: number;
  guionesTotal: number;
  unidades: number;
  trimestres: string;
  incluye: string[];
}

const DATOS_COBRO = {
  paypalCorreo: 'pagos@ciencialab.com',
  paypalMeUrl: 'https://paypal.me/ciencialab',
  moneda: 'USD',
  banco: 'Banco Cuscatlán',
  tipoCuenta: 'Cuenta de Ahorro',
  numeroCuenta: '401495000344990',
  titular: 'Henry Stanley Perez',
  contactoComprobante: 'WhatsApp - Enviar comprobante',
};

export const PAQUETES_GUIONES_CLASES_2027: PaqueteGuionClase[] = [
  {
    id: 'guiones-1-bachillerato-2027',
    tabLabel: 'Plantillas Guiones Primer Año 2027',
    grado: '1.º Año de Bachillerato',
    archivoWord: 'Guiones_Clases_1er_Anio_Anio_Completo_2027.docx',
    rutaDescargaPublic: '/descargas/Guiones_Clases_1er_Anio_Anio_Completo_2027.docx',
    titulo: 'Plantillas Guiones Primer Año 2027 (Archivo Word .docx · 96 Guiones)',
    descripcion:
      'Archivo Word 100% editable para todo el año lectivo 2027 (5 h clase/semana · 3 guiones/semana): 96 guiones de 1 página exacta con teoría clave de comprensión del tema en las 8 unidades oficiales.',
    precioUsd: 20,
    semanas: 32,
    guionesTotal: 96,
    unidades: 8,
    trimestres: 'Trimestre I (30 guiones) · Trimestre II (39 guiones) · Trimestre III (27 guiones)',
    incluye: [
      'Archivo Word editable (.docx): Guiones_Clases_1er_Anio_Anio_Completo_2027.docx (96 guiones de 1 página c/u, sin logos)',
      'Cada guión incluye Tema, Objetivo, Indicador de Logro, Inicio, Desarrollo con información clave, Culminación y Actividad Final',
      'Cobertura completa del programa de Ciencia y Tecnología 2027 (Unidades 1 a 8: Electroquímica hasta Fisiología Humana)',
    ],
  },
  {
    id: 'guiones-2-bachillerato-2027',
    tabLabel: 'Plantillas Guiones de Clases Segundo Año 2027',
    grado: '2.º Año de Bachillerato',
    archivoWord: 'Guiones_Clases_2do_Anio_Anio_Completo_2027.docx',
    rutaDescargaPublic: '/descargas/Guiones_Clases_2do_Anio_Anio_Completo_2027.docx',
    titulo: 'Plantillas Guiones de Clases Segundo Año 2027 (Archivo Word .docx · 96 Guiones)',
    descripcion:
      'Archivo Word 100% editable para todo el año lectivo 2027 (5 h clase/semana · 3 guiones/semana): 96 guiones de 1 página exacta con teoría clave de comprensión del tema en las 8 unidades oficiales.',
    precioUsd: 20,
    semanas: 32,
    guionesTotal: 96,
    unidades: 8,
    trimestres: 'Trimestre I (33 guiones) · Trimestre II (42 guiones) · Trimestre III (21 guiones)',
    incluye: [
      'Archivo Word editable (.docx): Guiones_Clases_2do_Anio_Anio_Completo_2027.docx (96 guiones de 1 página c/u, sin logos)',
      'Cada guión incluye Tema, Objetivo, Indicador de Logro, Inicio, Desarrollo con información clave, Culminación y Actividad Final',
      'Cobertura completa del programa de Ciencia y Tecnología 2027 (Unidades 1 a 8: Ciencias del Espacio hasta Ecología y Ambiente)',
    ],
  },
];

type MetodoPago = 'paypal' | 'transferencia';

export const GuionesClasesSection: React.FC<{
  onAddToCart?: (item: { id: string; title: string; price: number }) => void;
}> = ({ onAddToCart }) => {
  const [activeTabId, setActiveTabId] = useState<string>(PAQUETES_GUIONES_CLASES_2027[0].id);
  const [paymentMethod, setPaymentMethod] = useState<MetodoPago>('transferencia');
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [buyerEmail, setBuyerEmail] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const activeProduct =
    PAQUETES_GUIONES_CLASES_2027.find((pkg) => pkg.id === activeTabId) ||
    PAQUETES_GUIONES_CLASES_2027[0];

  const handleSelectTab = (pkg: PaqueteGuionClase) => {
    setActiveTabId(pkg.id);
    setOrderConfirmed(false);
  };

  const handleSelectPurchase = (pkg: PaqueteGuionClase) => {
    setOrderConfirmed(false);
    onAddToCart?.({ id: pkg.id, title: pkg.titulo, price: pkg.precioUsd });
  };

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(DATOS_COBRO.numeroCuenta);
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2000);
    } catch {}
  };

  return (
    <section id="guiones-de-clases" className="py-12 px-4 sm:px-6 max-w-5xl mx-auto space-y-6">
      <div className="space-y-2 border-b border-slate-200 pb-5">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
          <BookOpen className="w-4 h-4" />
          <span>Archivos Word Editables 2027 · 5 Horas Clase/Semana (96 Guiones/Año)</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Plantillas y Guiones de Clases 2027 en Word (.docx)
        </h2>
        <p className="text-sm text-slate-600 max-w-3xl">
          Selecciona la pestaña del grado que necesitas ($20.00 {DATOS_COBRO.moneda} cada archivo Word). Pago exclusivo vía PayPal o Transferencia a Cuenta de Ahorro.
        </p>
      </div>

      <div role="tablist" aria-label="Plantillas de Guiones de Clases 2027" className="flex flex-wrap gap-2.5">
        {PAQUETES_GUIONES_CLASES_2027.map((pkg) => {
          const isActive = activeProduct.id === pkg.id;
          return (
            <button
              key={pkg.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectTab(pkg)}
              className={`px-4 py-3 rounded-xl font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-all cursor-pointer ${
                isActive ? 'bg-indigo-700 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>{pkg.tabLabel}</span>
              <span className={`px-2 py-0.5 rounded-md text-xs font-black tabular-nums ${isActive ? 'bg-white/20 text-white' : 'bg-white text-slate-900'}`}>
                ${pkg.precioUsd.toFixed(2)}
              </span>
            </button>
          );
        })}
      </div>

      <article className="rounded-2xl border border-indigo-200 bg-white p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              {activeProduct.grado} · Archivo Word (.docx)
            </span>
            <h3 className="text-xl font-extrabold text-slate-900">{activeProduct.titulo}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{activeProduct.descripcion}</p>
          </div>
          <div className="sm:text-right shrink-0">
            <span className="text-xs font-semibold text-slate-500 block">Precio Archivo Word</span>
            <span className="text-3xl font-black text-slate-900 tabular-nums">
              ${activeProduct.precioUsd.toFixed(2)} {DATOS_COBRO.moneda}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-700 space-y-1.5">
            <div className="font-bold text-slate-900">Archivo: {activeProduct.archivoWord}</div>
            <div>
              {activeProduct.guionesTotal} guiones en Word (1 página c/u) · {activeProduct.semanas} semanas · {activeProduct.unidades} unidades
            </div>
            <div>{activeProduct.trimestres}</div>
          </div>
          <ul className="space-y-2">
            {activeProduct.incluye.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => handleSelectPurchase(activeProduct)}
            className="flex-1 px-6 py-3 rounded-xl bg-slate-900 hover:bg-indigo-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Agregar {activeProduct.tabLabel} (${activeProduct.precioUsd.toFixed(2)})</span>
          </button>
          <a
            href={activeProduct.rutaDescargaPublic}
            download={activeProduct.archivoWord}
            className="flex-1 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Descargar Plantilla {activeProduct.grado}</span>
          </a>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <button type="button" onClick={() => setPaymentMethod('paypal')} className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${paymentMethod === 'paypal' ? 'border-blue-600 bg-blue-50/70' : 'border-slate-200 hover:bg-slate-50'}`}>
              <div className="flex items-center gap-2 font-bold text-sm text-slate-900"><Wallet className="w-4 h-4 text-blue-600" /><span>Pagar con PayPal</span></div>
              <p className="text-xs text-slate-600 mt-1">Pago electrónico seguro sin tarjeta.</p>
            </button>
            <button type="button" onClick={() => setPaymentMethod('transferencia')} className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${paymentMethod === 'transferencia' ? 'border-emerald-600 bg-emerald-50/70' : 'border-slate-200 hover:bg-slate-50'}`}>
              <div className="flex items-center gap-2 font-bold text-sm text-slate-900"><Landmark className="w-4 h-4 text-emerald-600" /><span>Transferencia a Cuenta de Ahorro</span></div>
              <p className="text-xs text-slate-600 mt-1">Depósito o transferencia bancaria directa.</p>
            </button>
          </div>

          {paymentMethod === 'paypal' ? (
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-3 text-xs text-blue-950">
              <div className="font-bold text-sm">Instrucciones PayPal</div>
              <div><span className="font-semibold">Correo PayPal:</span> {DATOS_COBRO.paypalCorreo}</div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span>Monto exacto: ${activeProduct.precioUsd.toFixed(2)} {DATOS_COBRO.moneda}</span>
                <a href={`${DATOS_COBRO.paypalMeUrl}/${activeProduct.precioUsd.toFixed(2)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold">
                  <span>Pagar en PayPal</span><ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2 text-xs text-emerald-950">
              <div className="font-bold text-sm">Datos para Transferencia a {DATOS_COBRO.tipoCuenta}</div>
              <div className="bg-white rounded-lg border border-emerald-200 p-3 space-y-1">
                <div><span className="font-semibold">Banco:</span> {DATOS_COBRO.banco}</div>
                <div><span className="font-semibold">Tipo:</span> {DATOS_COBRO.tipoCuenta}</div>
                <div className="flex items-center justify-between gap-2">
                  <span><span className="font-semibold">Número de cuenta:</span> {DATOS_COBRO.numeroCuenta}</span>
                  <button type="button" onClick={handleCopyAccount} className="inline-flex items-center gap-1 text-emerald-700 font-bold hover:underline cursor-pointer">
                    {copiedAccount ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedAccount ? 'Copiado' : 'Copiar'}</span>
                  </button>
                </div>
                <div><span className="font-semibold">Titular:</span> {DATOS_COBRO.titular}</div>
                <div><span className="font-semibold">Enviar comprobante a:</span> {DATOS_COBRO.contactoComprobante}</div>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <input type="email" value={buyerEmail} onChange={(e) => setBuyerEmail(e.target.value)} placeholder="Tu correo electrónico para recibir el archivo Word (.docx)" className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <button type="button" onClick={() => setOrderConfirmed(true)} className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer">Confirmar Solicitud de Compra</button>
          </div>

          {orderConfirmed && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1.5">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Solicitud registrada para <strong>{activeProduct.tabLabel}</strong> (${activeProduct.precioUsd.toFixed(2)} {DATOS_COBRO.moneda}).</span>
              </div>
              <p>Al confirmar tu pago vía {paymentMethod === 'paypal' ? 'PayPal' : 'transferencia bancaria'}, recibirás el archivo Word <strong>{activeProduct.archivoWord}</strong> ({activeProduct.guionesTotal} guiones){buyerEmail ? ` en ${buyerEmail}` : ''}.</p>
            </div>
          )}
        </div>
      </article>
    </section>
  );
};
export default GuionesClasesSection;
export default GuionesClasesSection;
