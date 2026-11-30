import React, { useState } from 'react';
import {
  Search,
  Package,
  MapPin,
  Calendar,
  User,
  Truck,
  CheckCircle2,
  Warehouse,
  AlertCircle,
  Loader2,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
import { Language } from '../types';

const SHEETDB_API_URL = 'https://sheetdb.io/api/v1/pqqe0iq402k3k';

interface OrderTrackingSectionProps {
  language: Language;
}

interface ShipmentRecord {
  tracking_code: string;
  client: string;
  origin: string;
  destination: string;
  status: string;
  location: string;
  eta: string;
}

interface RawShipmentRecord {
  tracking_code?: string;
  Tracking_code?: string;
  client?: string;
  Client?: string;
  origin?: string;
  Origin?: string;
  destination?: string;
  Destination?: string;
  status?: string;
  Status?: string;
  location?: string;
  Location?: string;
  eta?: string;
  ETA?: string;
}

interface StatusProgressInfo {
  percent: number;
  isDelivered: boolean;
  stepIndex: number;
}

const TRACKING_COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    subtitle: string;
    placeholder: string;
    ariaLabel: string;
    searchBtn: string;
    searchingBtn: string;
    demoCodesLabel: string;
    loadingText: string;
    notFoundTitle: string;
    notFoundDesc: string;
    serverError: string;
    trackingCodeLabel: string;
    progressLabel: string;
    stepWarehouse: string;
    stepTransit: string;
    stepDelivered: string;
    originLabel: string;
    destinationLabel: string;
    clientLabel: string;
    statusLabel: string;
    locationLabel: string;
    etaLabel: string;
    academicNotice: string;
  }
> = {
  ca: {
    kicker: 'Seguiment de comandes',
    title: 'Localitza el teu enviament',
    subtitle: 'Descobreix on és la teva comanda en cada moment',
    placeholder: 'Introdueix el teu codi de seguiment (ex. TRK-001)',
    ariaLabel: 'Codi de seguiment',
    searchBtn: 'Cercar enviament',
    searchingBtn: 'Cercant...',
    demoCodesLabel: 'Codis de prova:',
    loadingText: 'Consultant l’estat del teu enviament...',
    notFoundTitle: 'No hem trobat cap enviament amb aquest codi',
    notFoundDesc:
      'Verifica que el codi estigui escrit correctament (per exemple, TRK-001, TRK-002 o TRK-003).',
    serverError: 'Error connectant amb el servidor. Torna-ho a intentar',
    trackingCodeLabel: 'Codi de seguiment',
    progressLabel: 'Progrés de l’enviament',
    stepWarehouse: 'Al magatzem (10%)',
    stepTransit: 'En trànsit (50%)',
    stepDelivered: 'Lliurat (100%)',
    originLabel: 'Origen',
    destinationLabel: 'Destinació',
    clientLabel: 'Client',
    statusLabel: 'Estat actual',
    locationLabel: 'Ubicació actual',
    etaLabel: 'Data prevista d’arribada',
    academicNotice:
      'Nota acadèmica: els registres mostrats en aquest cercador de seguiment corresponen a dades de demostració connectades a Google Sheets amb finalitats educatives. No es processen comandes ni pagaments reals.',
  },
  es: {
    kicker: 'Seguimiento de pedidos',
    title: 'Localiza tu envío',
    subtitle: 'Descubre dónde está tu pedido en cada momento',
    placeholder: 'Introduce tu código de seguimiento (ej. TRK-001)',
    ariaLabel: 'Código de seguimiento',
    searchBtn: 'Buscar envío',
    searchingBtn: 'Buscando...',
    demoCodesLabel: 'Códigos de prueba:',
    loadingText: 'Consultando el estado de tu envío...',
    notFoundTitle: 'No hemos encontrado ningún envío con este código',
    notFoundDesc:
      'Verifica que el código esté escrito correctamente (por ejemplo, TRK-001, TRK-002 o TRK-003).',
    serverError: 'Error conectando con el servidor. Inténtalo de nuevo',
    trackingCodeLabel: 'Código de seguimiento',
    progressLabel: 'Progreso del envío',
    stepWarehouse: 'En almacén (10%)',
    stepTransit: 'En tránsito (50%)',
    stepDelivered: 'Lliurat (100%)',
    originLabel: 'Origen',
    destinationLabel: 'Destino',
    clientLabel: 'Cliente',
    statusLabel: 'Estado actual',
    locationLabel: 'Ubicación actual',
    etaLabel: 'Fecha prevista de llegada',
    academicNotice:
      'Nota académica: los registros mostrados en este buscador de seguimiento corresponden a datos de demostración conectados a Google Sheets con fines educativos. No se procesan pedidos ni pagos reales.',
  },
  en: {
    kicker: 'Order tracking',
    title: 'Track your shipment',
    subtitle: 'Find out where your order is at any moment',
    placeholder: 'Enter your tracking code (e.g. TRK-001)',
    ariaLabel: 'Tracking code',
    searchBtn: 'Search shipment',
    searchingBtn: 'Searching...',
    demoCodesLabel: 'Demo codes:',
    loadingText: 'Checking your shipment status...',
    notFoundTitle: 'No shipment found with this code',
    notFoundDesc:
      'Please check that the code is entered correctly (for example, TRK-001, TRK-002 or TRK-003).',
    serverError: 'Error connecting to the server. Please try again',
    trackingCodeLabel: 'Tracking code',
    progressLabel: 'Shipment progress',
    stepWarehouse: 'In warehouse (10%)',
    stepTransit: 'In transit (50%)',
    stepDelivered: 'Delivered (100%)',
    originLabel: 'Origin',
    destinationLabel: 'Destination',
    clientLabel: 'Client',
    statusLabel: 'Current status',
    locationLabel: 'Current location',
    etaLabel: 'Estimated arrival date',
    academicNotice:
      'Academic note: the records displayed in this tracking finder correspond to demonstration data connected to Google Sheets for educational purposes. No real orders or payments are processed.',
  },
};

function getStatusProgress(status: string): StatusProgressInfo {
  const normalized = status
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (normalized === 'lliurat' || normalized === 'entregado' || normalized === 'delivered') {
    return { percent: 100, isDelivered: true, stepIndex: 2 };
  }
  if (normalized === 'en transito' || normalized === 'en transit' || normalized === 'in transit') {
    return { percent: 50, isDelivered: false, stepIndex: 1 };
  }
  if (normalized === 'en almacen' || normalized === 'en magatzem' || normalized === 'warehouse') {
    return { percent: 10, isDelivered: false, stepIndex: 0 };
  }
  return { percent: 25, isDelivered: false, stepIndex: 0 };
}

const DEMO_CODES = ['TRK-001', 'TRK-002', 'TRK-003'];

export const OrderTrackingSection: React.FC<OrderTrackingSectionProps> = ({ language }) => {
  const copy = TRACKING_COPY[language];
  const [trackingInput, setTrackingInput] = useState('');
  const [shipment, setShipment] = useState<ShipmentRecord | null>(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [hasError, setHasError] = useState(false);

  const searchShipment = async (rawCode: string) => {
    const codigo = rawCode.trim();
    if (!codigo) {
      setShipment(null);
      setNotFound(false);
      setHasError(false);
      return;
    }

    setLoading(true);
    setShipment(null);
    setNotFound(false);
    setHasError(false);

    console.log('Buscando código:', codigo);

    try {
      const url = `${SHEETDB_API_URL}/search?tracking_code=${encodeURIComponent(codigo)}`;
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data: unknown = await response.json();
      console.log('Datos recibidos:', data);

      if (Array.isArray(data) && data.length > 0) {
        const record = data[0] as RawShipmentRecord;
        setShipment({
          tracking_code: record.tracking_code ?? record.Tracking_code ?? codigo,
          client: record.client ?? record.Client ?? '-',
          origin: record.origin ?? record.Origin ?? '-',
          destination: record.destination ?? record.Destination ?? '-',
          status: record.status ?? record.Status ?? '-',
          location: record.location ?? record.Location ?? '-',
          eta: record.eta ?? record.ETA ?? '-',
        });
      } else {
        setNotFound(true);
      }
    } catch {
      setHasError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void searchShipment(trackingInput);
  };

  const handleQuickCode = (code: string) => {
    setTrackingInput(code);
    void searchShipment(code);
  };

  const progress = shipment ? getStatusProgress(shipment.status) : null;

  return (
    <section
      id="seguimiento"
      className="py-10 md:py-14 lg:py-20 bg-[#E2CEB1]/35 border-y border-[#70502E]/20 scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6 md:mb-8 lg:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E86F68] mb-1.5 sm:mb-2">
            {copy.kicker}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#70502E] tracking-tight">
            {copy.title}
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base text-[#70502E]/80">
            {copy.subtitle}
          </p>
        </div>

        {/* Search Card */}
        <div className="bg-white rounded-2xl border border-[#70502E]/25 shadow-sm p-4 sm:p-6 lg:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#70502E]/50 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder={copy.placeholder}
                aria-label={copy.ariaLabel}
                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-[#70502E]/35 bg-[#E2CEB1]/30 text-sm text-[#70502E] placeholder:text-[#70502E]/50 focus:outline-none focus:border-[#70502E] focus:bg-white transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !trackingInput.trim()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#70502E] text-white text-sm font-semibold hover:bg-[#87633C] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{copy.searchingBtn}</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>{copy.searchBtn}</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Codes */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#70502E]/65">
            <span>{copy.demoCodesLabel}</span>
            {DEMO_CODES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleQuickCode(code)}
                className="px-2.5 py-1 rounded-lg bg-[#E2CEB1] border border-[#70502E]/15 text-[#70502E] font-mono font-semibold hover:bg-[#70502E] hover:text-white transition-colors cursor-pointer"
              >
                {code}
              </button>
            ))}
          </div>

          {/* Loading State */}
          {loading && (
            <div className="mt-8 py-10 flex flex-col items-center justify-center text-center border-t border-[#70502E]/10">
              <Loader2 className="w-8 h-8 text-[#70502E] animate-spin mb-3" />
              <p className="text-sm font-medium text-[#70502E]">{copy.loadingText}</p>
            </div>
          )}

          {/* Not Found Message */}
          {!loading && notFound && (
            <div className="mt-6 rounded-xl bg-[#E2CEB1] border border-[#70502E]/15 p-5 flex items-start gap-3">
              <Package className="w-5 h-5 text-[#70502E] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#70502E]">{copy.notFoundTitle}</p>
                <p className="text-xs text-[#70502E]/70 mt-1">{copy.notFoundDesc}</p>
              </div>
            </div>
          )}

          {/* Network / Server Error Message */}
          {!loading && hasError && (
            <div className="mt-6 rounded-xl bg-red-50 border border-red-200 p-5 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-red-800">{copy.serverError}</p>
            </div>
          )}

          {/* Shipment Result */}
          {!loading && shipment && progress && (
            <div className="mt-8 pt-8 border-t border-[#70502E]/10 space-y-6">
              {/* Top Summary Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#E2CEB1] rounded-xl p-5 border border-[#70502E]/10">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#70502E]/60">
                    {copy.trackingCodeLabel}
                  </span>
                  <p className="font-mono text-xl font-bold text-[#70502E] mt-0.5">
                    {shipment.tracking_code}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                      progress.isDelivered
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : 'bg-[#70502E] text-white'
                    }`}
                  >
                    {progress.isDelivered ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : progress.stepIndex === 1 ? (
                      <Truck className="w-4 h-4" />
                    ) : (
                      <Warehouse className="w-4 h-4" />
                    )}
                    <span>{shipment.status}</span>
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-[#70502E]">
                  <span>{copy.progressLabel}</span>
                  <span className={progress.isDelivered ? 'text-emerald-700' : 'text-[#70502E]'}>
                    {progress.percent}%
                  </span>
                </div>

                <div className="w-full h-3 rounded-full bg-[#E2CEB1] border border-[#70502E]/12 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${
                      progress.isDelivered ? 'bg-emerald-600' : 'bg-[#70502E]'
                    }`}
                    style={{ width: `${progress.percent}%` }}
                  />
                </div>

                <div className="grid grid-cols-3 gap-1 text-[10px] sm:text-xs pt-1 leading-tight">
                  <div
                    className={`flex items-center gap-1 sm:gap-1.5 ${
                      progress.stepIndex >= 0
                        ? progress.isDelivered
                          ? 'text-emerald-700 font-semibold'
                          : 'text-[#70502E] font-semibold'
                        : 'text-[#70502E]/45'
                    }`}
                  >
                    <Warehouse className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                    <span>{copy.stepWarehouse}</span>
                  </div>
                  <div
                    className={`flex items-center justify-center gap-1 sm:gap-1.5 text-center ${
                      progress.stepIndex >= 1
                        ? progress.isDelivered
                          ? 'text-emerald-700 font-semibold'
                          : 'text-[#70502E] font-semibold'
                        : 'text-[#70502E]/45'
                    }`}
                  >
                    <Truck className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                    <span>{copy.stepTransit}</span>
                  </div>
                  <div
                    className={`flex items-center justify-end gap-1 sm:gap-1.5 text-right ${
                      progress.isDelivered
                        ? 'text-emerald-700 font-semibold'
                        : 'text-[#70502E]/45'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                    <span>{copy.stepDelivered}</span>
                  </div>
                </div>
              </div>

              {/* Route Banner */}
              <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3 rounded-xl border border-[#70502E]/12 bg-white p-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#70502E]/55 font-semibold">
                    {copy.originLabel}
                  </span>
                  <p className="text-sm sm:text-base font-bold text-[#70502E] mt-0.5">
                    {shipment.origin}
                  </p>
                </div>
                <div className="hidden sm:flex items-center justify-center text-[#70502E]/40">
                  <div className="h-px flex-1 bg-[#70502E]/20" />
                  <ArrowRight className="w-4 h-4 mx-2 text-[#70502E]" />
                  <div className="h-px flex-1 bg-[#70502E]/20" />
                </div>
                <div className="sm:text-right">
                  <span className="text-[11px] uppercase tracking-wider text-[#70502E]/55 font-semibold">
                    {copy.destinationLabel}
                  </span>
                  <p className="text-sm sm:text-base font-bold text-[#70502E] mt-0.5">
                    {shipment.destination}
                  </p>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl bg-[#E2CEB1] border border-[#70502E]/10 p-4">
                  <div className="flex items-center gap-2 text-[#70502E]/65 text-xs font-semibold mb-1">
                    <User className="w-3.5 h-3.5" />
                    <span>{copy.clientLabel}</span>
                  </div>
                  <p className="text-sm font-bold text-[#70502E]">{shipment.client}</p>
                </div>

                <div className="rounded-xl bg-[#E2CEB1] border border-[#70502E]/10 p-4">
                  <div className="flex items-center gap-2 text-[#70502E]/65 text-xs font-semibold mb-1">
                    <Package className="w-3.5 h-3.5" />
                    <span>{copy.statusLabel}</span>
                  </div>
                  <p
                    className={`text-sm font-bold ${
                      progress.isDelivered ? 'text-emerald-700' : 'text-[#70502E]'
                    }`}
                  >
                    {shipment.status}
                  </p>
                </div>

                <div className="rounded-xl bg-[#E2CEB1] border border-[#70502E]/10 p-4">
                  <div className="flex items-center gap-2 text-[#70502E]/65 text-xs font-semibold mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{copy.locationLabel}</span>
                  </div>
                  <p className="text-sm font-bold text-[#70502E]">{shipment.location}</p>
                </div>

                <div className="rounded-xl bg-[#E2CEB1] border border-[#70502E]/10 p-4">
                  <div className="flex items-center gap-2 text-[#70502E]/65 text-xs font-semibold mb-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{copy.etaLabel}</span>
                  </div>
                  <p className="text-sm font-bold text-[#70502E]">{shipment.eta}</p>
                </div>
              </div>
            </div>
          )}

          {/* Academic Demo Notice */}
          <div className="mt-6 pt-4 border-t border-[#70502E]/10 flex items-start gap-2.5 text-xs text-[#70502E]/65">
            <GraduationCap className="w-4 h-4 text-[#70502E] shrink-0 mt-0.5" />
            <p>{copy.academicNotice}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
