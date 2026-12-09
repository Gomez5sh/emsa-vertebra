import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HiChartBar, HiCalculator, HiArrowRight } from "react-icons/hi";
import { getMetersByStage, MeterRecord } from "../db/metersDb";

interface StageSummary {
  total: number;
  online: number;
  offline: number;
  stage1Count: number;
  stage2Count: number;
}

const Home = () => {
  const [summary, setSummary] = useState<StageSummary>({
    total: 0,
    online: 0,
    offline: 0,
    stage1Count: 0,
    stage2Count: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [s1, s2]: [MeterRecord[], MeterRecord[]] = await Promise.all([
          getMetersByStage(1),
          getMetersByStage(2),
        ]);
        if (!active) return;
        const all = [...s1, ...s2];
        const online = all.filter((m) => m.dummy).length;
        setSummary({
          total: all.length,
          online,
          offline: all.length - online,
          stage1Count: s1.length,
          stage2Count: s2.length,
        });
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <h2 className="text-2xl font-semibold text-slate-900 m-0">
              Centro de monitoreo EMSA SMART ECO
            </h2>
            <p className="text-sm text-slate-600 m-0">
              Accedé a las métricas en tiempo real de ausencia de tensión o
              consultá la hoja de vida completa de cada medidor por etapa.
            </p>
          </div>
          <Link
            to="/medidores"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#15803d] text-white text-sm font-medium hover:bg-[#166534] hover:text-white transition-colors shrink-0"
          >
            <span>Explorar medidores</span>
            <HiArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-100">
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
            <p className="text-xs font-medium text-slate-500 m-0">Equipos registrados</p>
            <p className="text-2xl font-semibold text-slate-900 mt-1 mb-0">
              {loading ? "—" : summary.total}
            </p>
          </div>
          <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/80 p-4">
            <p className="text-xs font-medium text-emerald-700 m-0">En línea</p>
            <p className="text-2xl font-semibold text-emerald-900 mt-1 mb-0">
              {loading ? "—" : summary.online}
            </p>
          </div>
          <div className="rounded-xl bg-rose-50/70 border border-rose-200/80 p-4">
            <p className="text-xs font-medium text-rose-700 m-0">Sin conexión / Alerta</p>
            <p className="text-2xl font-semibold text-rose-900 mt-1 mb-0">
              {loading ? "—" : summary.offline}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
            <p className="text-xs font-medium text-slate-500 m-0">Etapa 1 / Etapa 2</p>
            <p className="text-2xl font-semibold text-slate-900 mt-1 mb-0">
              {loading ? "—" : `${summary.stage1Count} / ${summary.stage2Count}`}
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Link
          to="/tension"
          className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between gap-6"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700 border border-sky-200 shrink-0">
              <HiChartBar className="text-2xl" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 m-0">
                Tablero de ausencia de tensión
              </h3>
              <p className="text-sm text-slate-600 mt-1 mb-0">
                Visualización de métricas e indicadores del reporte de tensión en
                Looker Studio.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm font-medium text-sky-700 pt-3 border-t border-slate-100">
            <span>Abrir tablero de tensión</span>
            <HiArrowRight className="transition-transform group-hover:translate-x-1" />
          </div>
        </Link>

        <Link
          to="/medidores"
          className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between gap-6"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
              <HiCalculator className="text-2xl" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 m-0">
                Tablero de estado de medidores
              </h3>
              <p className="text-sm text-slate-600 mt-1 mb-0">
                Validación de estado por etapa, búsqueda por circuito/serial y
                hoja de vida de cada equipo.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm font-medium text-emerald-700 pt-3 border-t border-slate-100">
            <span>Ver equipos por etapa</span>
            <HiArrowRight className="transition-transform group-hover:translate-x-1" />
          </div>
        </Link>
      </section>
    </div>
  );
};

export default Home;
