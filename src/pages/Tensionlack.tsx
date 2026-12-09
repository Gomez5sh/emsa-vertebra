import { HiExternalLink } from "react-icons/hi";

const LOOKER_REPORT_URL =
  "https://lookerstudio.google.com/embed/reporting/67052bd9-a612-4f23-b9fd-91f789090c93/page/epZGD";

const Tensionlack = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 md:p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <h2 className="text-base font-semibold text-slate-900 m-0">
            Reporte de ausencia de tensión
          </h2>
          <p className="text-xs text-slate-500 m-0">
            Tablero embebido de Looker Studio
          </p>
        </div>

        <a
          href={LOOKER_REPORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 hover:text-sky-900"
        >
          <span>Abrir en nueva pestaña</span>
          <HiExternalLink className="text-sm" />
        </a>
      </div>

      <div
        className="w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-50"
        style={{ height: "calc(100vh - 15rem)", minHeight: "520px" }}
      >
        <iframe
          title="Tablero de ausencia de tensión"
          src={LOOKER_REPORT_URL}
          className="w-full h-full border-0"
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default Tensionlack;
