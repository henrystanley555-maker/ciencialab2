import { useState, type FormEvent } from 'react';
import { CheckCircle2, Download, ShieldCheck, Trash2, Wallet, X } from 'lucide-react';
import { CATEGORY_LABELS, GRADE_PACK_PRICE_USD, formatUsd } from '../constants.ts';
import type { GradeLevel, GradePackCartItem, OrderRecord, PaymentGatewayConfig } from '../types.ts';

interface CheckoutDrawerProps {
  open: boolean;
  cart: GradePackCartItem[];
  paymentConfig: PaymentGatewayConfig | null;
  onClose: () => void;
  onRemoveGrade: (grade: GradeLevel) => void;
  onOrderCompleted: (order: OrderRecord) => void;
}

export function CheckoutDrawer({
  open,
  cart,
  paymentConfig,
  onClose,
  onRemoveGrade,
  onOrderCompleted
}: CheckoutDrawerProps) {
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'paypal' | 'transfer'>('transfer');

  const [pendingPaypal, setPendingPaypal] = useState<{
    paypalOrderId: string;
    approvalUrl: string | null;
    mode: 'live' | 'sandbox';
    pendingToken?: string;
  } | null>(null);

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  if (!open) return null;

  const totalAmount = Number(cart.reduce((sum, pack) => sum + pack.price, 0).toFixed(2));
  const paypalEnabled = Boolean(paymentConfig?.paypalConfigured);

  async function handlePaypalInitiate(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setProcessing(true);

    try {
      const res = await fetch('/api/checkout/paypal/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gradePacks: cart.map((pack) => pack.grade),
          buyerName,
          buyerEmail
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'No se pudo iniciar el pago con PayPal.');
      }

      setPendingPaypal({
        paypalOrderId: data.paypalOrderId,
        approvalUrl: data.approvalUrl,
        mode: data.mode,
        pendingToken: data.pendingToken
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error iniciando PayPal.');
    } finally {
      setProcessing(false);
    }
  }

  async function handlePaypalCapture() {
    if (!pendingPaypal) return;
    setError(null);
    setProcessing(true);

    try {
      const res = await fetch('/api/checkout/paypal/capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paypalOrderId: pendingPaypal.paypalOrderId,
          pendingToken: pendingPaypal.pendingToken
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'No se pudo confirmar el pago en PayPal.');
      }
      setPendingPaypal(null);
      setCompletedOrder(data.order);
      onOrderCompleted(data.order);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error confirmando PayPal.');
    } finally {
      setProcessing(false);
    }
  }

  function resetAndClose() {
    setCompletedOrder(null);
    setPendingPaypal(null);
    setError(null);
    onClose();
  }

  const whatsappMessage = encodeURIComponent(
    `Hola, realicé la transferencia a Cuenta de Ahorro (Banco Cuscatlan) por ${formatUsd(totalAmount)} USD.${buyerName ? ` Nombre: ${buyerName}.` : ''}${buyerEmail ? ` Correo: ${buyerEmail}.` : ''} Adjunto mi comprobante.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito y pago por grado"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-lg bg-white h-full overflow-y-auto border-l border-slate-200 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 sticky top-0 bg-white z-10">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {completedOrder ? 'Descarga habilitada' : `Carrito por grado (${formatUsd(GRADE_PACK_PRICE_USD)})`}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {completedOrder
                ? `Comprobante ${completedOrder.orderCode}`
                : 'Desbloquea todos los materiales de la pestaña seleccionada'}
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Cerrar carrito"
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex-1 space-y-6">
          {completedOrder ? (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-teal-50/70 border border-teal-200">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Pago verificado correctamente</h3>
                    <p className="text-sm text-slate-700 mt-1">
                      Gracias, {completedOrder.buyerName}. Todos los archivos de los grados adquiridos ya están
                      habilitados para descarga.
                    </p>
                    <p className="text-xs font-mono text-slate-600 mt-2">
                      Orden: {completedOrder.orderCode} · Método:{' '}
                      {completedOrder.paymentMethod === 'paypal' ? 'PayPal' : 'Cuenta de Ahorro'} (
                      {completedOrder.paymentMode === 'live' ? 'Producción' : 'Sandbox'})
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-slate-900">Archivos desbloqueados para descargar</h4>
                  <span className="text-xs font-mono text-slate-500">{completedOrder.items.length} archivos</span>
                </div>
                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {completedOrder.items.map((item) => (
                    <div
                      key={item.materialId}
                      className="flex items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] text-slate-500">
                          {item.grade ? `${item.grade} · ` : ''}
                          {CATEGORY_LABELS[item.category]} · {item.format}
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">{item.title}</p>
                      </div>
                      <a
                        href={`/api/download/${encodeURIComponent(item.materialId)}?token=${encodeURIComponent(
                          completedOrder.receiptToken
                        )}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800 transition-colors shrink-0 whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Descargar
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                Guarda tu código <strong className="font-mono text-slate-800">{completedOrder.orderCode}</strong> junto
                con tu correo <strong className="text-slate-800">{completedOrder.buyerEmail}</strong> para volver a
                descargar en cualquier momento desde Mis Descargas.
              </p>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-3 px-4 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Seguir explorando grados
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-base font-semibold text-slate-900">Tu carrito está vacío</p>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                Selecciona cualquier pestaña de grado o Gestión Académica y adquiere el paquete completo por{' '}
                {formatUsd(GRADE_PACK_PRICE_USD)}.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {cart.map((pack) => (
                  <div
                    key={pack.grade}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-teal-800">Paquete Completo · {pack.grade}</p>
                        <p className="text-sm font-bold text-slate-900 mt-0.5">{pack.title}</p>
                        <p className="text-xs font-mono tabular-nums text-slate-700 mt-1">{formatUsd(pack.price)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveGrade(pack.grade)}
                        aria-label={`Quitar paquete de ${pack.grade}`}
                        className="p-2 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="pt-2 border-t border-slate-200/70 space-y-1.5">
                      <p className="text-[11px] font-semibold text-slate-700">
                        {pack.materials.length} recursos incluidos (manual, planificación y guiones de 1 pág.):
                      </p>
                      <ul className="text-xs text-slate-600 space-y-1 max-h-40 overflow-y-auto pr-1">
                        {pack.materials.map((m) => (
                          <li key={m.id} className="truncate">
                            • {m.title} ({m.format})
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}

                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm font-medium text-slate-600">
                    Total a pagar ({formatUsd(GRADE_PACK_PRICE_USD)} por grado)
                  </span>
                  <span className="text-xl font-bold font-mono tabular-nums text-slate-900">
                    {formatUsd(totalAmount)}
                  </span>
                </div>
              </div>

              <div className="space-y-4 pt-2 border-t border-slate-200">
                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <label htmlFor="buyer-name" className="block text-xs font-medium text-slate-700 mb-1">
                      Nombre completo
                    </label>
                    <input
                      id="buyer-name"
                      type="text"
                      required
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Ej. María Fernanda López"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="buyer-email" className="block text-xs font-medium text-slate-700 mb-1">
                      Correo electrónico (para recibo y recuperación)
                    </label>
                    <input
                      id="buyer-email"
                      type="email"
                      required
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="docente@institucion.edu"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-slate-700 mb-2">Método de pago</span>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                    <button
                      type="button"
                      onClick={() => {
                        setPaymentMethod('paypal');
                        setError(null);
                      }}
                      className={`flex items-center justify-center gap-2 py-2 px-3 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        paymentMethod === 'paypal'
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Wallet className="w-4 h-4 text-sky-700" />
                      PayPal (USD)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPaymentMethod('transfer');
                        setError(null);
                      }}
                      className={`flex items-center justify-center gap-2 py-2 px-3 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        paymentMethod === 'transfer'
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Cuenta de Ahorro
                    </button>
                  </div>
                </div>

                {error && (
                  <div role="alert" className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                    {error}
                  </div>
                )}

                {paymentMethod === 'paypal' ? (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2 leading-relaxed">
                      <p className="font-semibold text-slate-900">
                        {paypalEnabled
                          ? `PayPal activo (${paymentConfig?.paypalMode === 'live' ? 'Producción' : 'Sandbox'}) · Moneda: USD`
                          : 'Pago con PayPal · Moneda: USD'}
                      </p>
                      <p>Serás redirigido a PayPal para completar tu pago de forma segura en USD.</p>
                      <div className="pt-2 border-t border-slate-200 space-y-1">
                        <p>
                          Correo PayPal: <strong className="text-slate-900">henrystanley555@gmail.com</strong>
                        </p>
                        <p>
                          Monto total: <strong className="font-mono text-slate-900">{formatUsd(totalAmount)} USD</strong>
                        </p>
                      </div>
                    </div>

                    <a
                      href="https://www.paypal.com/myaccount/summary?intl=0"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center py-2.5 px-4 rounded-lg border border-[#0070BA] text-[#003087] hover:bg-sky-50 text-xs font-semibold transition-colors"
                    >
                      Ir a PayPal (henrystanley555@gmail.com)
                    </a>

                    {!pendingPaypal ? (
                      <form onSubmit={handlePaypalInitiate}>
                        <button
                          type="submit"
                          disabled={processing}
                          className="w-full py-3 px-5 rounded-lg bg-[#003087] hover:bg-[#002366] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
                        >
                          {processing ? 'Conectando con PayPal...' : `Continuar con PayPal (${formatUsd(totalAmount)} USD)`}
                        </button>
                      </form>
                    ) : (
                      <div className="p-4 rounded-lg border border-sky-200 bg-sky-50/70 space-y-3">
                        <p className="text-xs font-semibold text-slate-900">
                          Orden PayPal generada: <span className="font-mono">{pendingPaypal.paypalOrderId}</span>
                        </p>
                        {pendingPaypal.approvalUrl ? (
                          <div className="space-y-2.5">
                            <p className="text-xs text-slate-600">
                              Autoriza el pago en PayPal y luego presiona confirmar para liberar tus archivos:
                            </p>
                            <div className="flex flex-col gap-2">
                              <a
                                href={pendingPaypal.approvalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full text-center py-2.5 px-4 rounded-lg bg-[#0070BA] text-white text-xs font-semibold hover:bg-[#005ea6] transition-colors"
                              >
                                Abrir autorización PayPal
                              </a>
                              <button
                                type="button"
                                onClick={handlePaypalCapture}
                                disabled={processing}
                                className="w-full py-2.5 px-4 rounded-lg bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800 transition-colors cursor-pointer"
                              >
                                {processing ? 'Verificando captura...' : 'Confirmar pago y desbloquear descarga'}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2.5">
                            <p className="text-xs text-slate-600">
                              Orden lista en modo Sandbox. Confirma la aprobación para liberar las descargas del grado:
                            </p>
                            <button
                              type="button"
                              onClick={handlePaypalCapture}
                              disabled={processing}
                              className="w-full py-2.5 px-4 rounded-lg bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800 transition-colors cursor-pointer"
                            >
                              {processing ? 'Procesando captura...' : 'Aprobar pago PayPal y descargar'}
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4 p-4 border border-sky-200 rounded-xl bg-sky-50/60 text-sm text-slate-700">
                    <div>
                      <h3 className="font-bold text-base text-slate-900">Transferencia a Cuenta de Ahorro</h3>
                      <p className="text-xs text-slate-600 mt-1">
                        Realiza la transferencia a nuestra cuenta de ahorro y envía el comprobante con tu número de pedido para confirmar el despacho.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-white border border-slate-200 space-y-1.5 text-xs">
                      <p>
                        Banco: <strong className="text-slate-900">Banco Cuscatlan</strong>
                      </p>
                      <p>
                        Tipo de cuenta: <strong className="text-slate-900">Cuenta de Ahorro</strong>
                      </p>
                      <p>
                        Número de cuenta: <strong className="font-mono text-slate-900">401495000344990</strong>
                      </p>
                      <p>
                        Titular: <strong className="text-slate-900">Henry Stanley Perez Alvarado</strong>
                      </p>
                      <p>
                        Documento/DUI: <strong className="font-mono text-slate-900">04512078-0</strong>
                      </p>
                      <p>
                        Contacto para comprobante: <strong className="text-slate-900">+503 7561-7766 (WhatsApp)</strong>
                      </p>
                      <p>
                        Total a transferir: <strong className="font-mono text-slate-900">{formatUsd(totalAmount)} USD</strong>
                      </p>
                    </div>

                    <a
                      href={`https://wa.me/50375617766?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-xl text-sm font-bold transition-colors"
                    >
                      Enviar comprobante por WhatsApp (+503 7561-7766)
                    </a>
                  </div>
                )}

                <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-2">
                  <ShieldCheck className="w-4 h-4 text-teal-700" />
                  <span>Tarifa verificada en servidor: {formatUsd(GRADE_PACK_PRICE_USD)} por grado o pestaña</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
