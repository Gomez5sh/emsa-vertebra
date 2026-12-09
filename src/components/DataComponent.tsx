import { MeterRecord, ObservationEntry } from "../db/metersDb";

interface DataComponentProps {
  record: MeterRecord[];
}

function StatusPill({ value }: { value: string }) {
  const normalized = value.trim().toUpperCase();
  if (!normalized) return <span className="text-slate-400">—</span>;

  if (normalized === "SI" || normalized === "OPERATIVO") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
        {value}
      </span>
    );
  }

  if (normalized === "NO") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
        {value}
      </span>
    );
  }

  return <span className="text-sm font-medium text-slate-900">{value}</span>;
}

function InfoField({
  label,
  value,
  fullWidth = false,
}: {
  label: string;
  value: React.ReactNode;
  fullWidth?: boolean;
}) {
  return (
    <div className={fullWidth ? "sm:col-span-2" : ""}>
      <dt className="text-xs font-medium text-slate-500 m-0">{label}</dt>
      <dd className="text-sm font-medium text-slate-900 mt-0.5 mb-0 break-words">
        {value || <span className="text-slate-400">—</span>}
      </dd>
    </div>
  );
}

function ObservationsList({
  observations,
  prefix,
}: {
  observations: ObservationEntry[] | undefined;
  prefix: string;
}) {
  const nonEmpty = (observations ?? []).filter((item) => item?.coment?.trim());
  if (!nonEmpty.length) {
    return <p className="text-xs text-slate-400 m-0">Sin observaciones registradas.</p>;
  }
  return (
    <ul className="list-disc pl-4 space-y-1.5 m-0 text-sm text-slate-700">
      {nonEmpty.map((item, idx) => (
        <li key={`${prefix}-${idx}`}>{item.coment}</li>
      ))}
    </ul>
  );
}

const DataComponent = ({ record }: DataComponentProps) => {
  if (!record || !record.length) return null;

  return (
    <div className="space-y-5">
      {record.map((element, recordIdx) => {
        const telemetryChecks = [
          { label: "Equipos energizados", value: element.energization_equipment },
          {
            label: "Comunicación detector - receptor",
            value: element.communication_receiver_detector,
          },
          {
            label: "Transmisión señal - servidor",
            value: element.signal_transmission_server,
          },
          { label: "Detección de tensión", value: element.voltage_detection },
          {
            label: "Comunicación receptor - servidor",
            value: element.Repector_server_communication,
          },
          {
            label: "Generación de alarmas - servidor",
            value: element.Alarm_generation_server,
          },
        ];

        return (
          <div
            key={element.uid || `${element._id}-${recordIdx}`}
            className="space-y-5"
          >
            {/* Resumen general */}
            <section className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                <h3 className="text-sm font-semibold text-slate-900 m-0">
                  Hoja de vida del equipo
                </h3>
                <span className="text-xs font-medium text-slate-500">
                  Contrato {element.contrac_number || "—"}
                </span>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 m-0">
                <InfoField label="Proyecto" value={element.project} />
                <InfoField label="Realiza" value={element.makes} />
                <InfoField label="Nombre del equipo" value={element.name} fullWidth />
              </dl>
            </section>

            {/* 1. Datos del equipo */}
            <section className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
              <h3 className="text-sm font-semibold text-slate-900 mb-4 pb-3 border-b border-slate-100">
                1. Datos del equipo
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 m-0">
                <InfoField label="Circuito instalado" value={element.installed_circuit} />
                <InfoField
                  label="Estado del equipo"
                  value={<StatusPill value={element.equipment_status} />}
                />
                <InfoField label="Marca del detector" value={element.detector_brand} />
                <InfoField
                  label="Serial del detector"
                  value={
                    element.detector_serial ? (
                      <span className="font-mono">{element.detector_serial}</span>
                    ) : null
                  }
                />
                <InfoField label="Marca del receptor" value={element.receiver_brand} />
                <InfoField
                  label="Serial del receptor"
                  value={
                    element.receiver_serial ? (
                      <span className="font-mono">{element.receiver_serial}</span>
                    ) : null
                  }
                />
                <InfoField label="Número SIM card" value={element.sim_number} fullWidth />
              </dl>
            </section>

            {/* 2. Instalación y telemetría */}
            <section className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-5">
              <h3 className="text-sm font-semibold text-slate-900 m-0 pb-3 border-b border-slate-100">
                2. Instalación y telemetría
              </h3>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 m-0">
                <InfoField label="Fecha de instalación" value={element.instalation_date} />
                <InfoField
                  label="No. del transformador"
                  value={element.transformer_number ?? "—"}
                />
                <InfoField
                  label="Ubicación"
                  value={element.instalation_location}
                  fullWidth
                />
                <InfoField
                  label="Nivel de tensión"
                  value={
                    element.tension_levelOne !== null &&
                    element.tension_levelOne !== ""
                      ? `${element.tension_levelOne} kV`
                      : "—"
                  }
                />
                <InfoField
                  label="Desenergización realizada"
                  value={<StatusPill value={element.de_energization} />}
                />
                <InfoField
                  label="Entrada en operación"
                  value={<StatusPill value={element.tension_levelTwo} />}
                />
              </dl>

              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  Verificación de señal y alarmas
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {telemetryChecks.map((check) => (
                    <div
                      key={check.label}
                      className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 border border-slate-200/70 px-3 py-2"
                    >
                      <span className="text-xs font-medium text-slate-700">
                        {check.label}
                      </span>
                      <StatusPill value={check.value} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Observaciones de instalación
                </p>
                <div className="rounded-lg bg-slate-50 border border-slate-200/70 p-3.5">
                  <ObservationsList
                    observations={element.observationsOne}
                    prefix={`obs1-${element.uid}`}
                  />
                </div>
              </div>
            </section>

            {/* 3. Mantenimiento */}
            <section className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 m-0 pb-3 border-b border-slate-100">
                3. Mantenimiento del equipo
              </h3>

              {Boolean(element.maintenance?.length) ? (
                <div className="space-y-3">
                  {element.maintenance.map((maint, mIdx) => (
                    <div
                      key={`maint-${mIdx}`}
                      className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-slate-900">
                          {maint.reason || "Mantenimiento"}
                        </span>
                        <span className="text-xs font-mono font-medium text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded">
                          {maint.date || "Sin fecha"}
                        </span>
                      </div>

                      {maint.description && (
                        <p className="text-sm text-slate-600 m-0">
                          {maint.description}
                        </p>
                      )}

                      {Boolean(maint.managers?.length) && (
                        <div className="flex items-center gap-1.5 flex-wrap pt-1">
                          <span className="text-xs text-slate-500 mr-1">
                            Responsables:
                          </span>
                          {maint.managers!.map((item, idx) => (
                            <span
                              key={`mgr-${mIdx}-${idx}`}
                              className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-white text-slate-700 border border-slate-200"
                            >
                              {item.manager}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 m-0">
                  Sin mantenimientos registrados.
                </p>
              )}

              <div className="pt-3 border-t border-slate-100">
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Observaciones de mantenimiento
                </p>
                <div className="rounded-lg bg-slate-50 border border-slate-200/70 p-3.5">
                  <ObservationsList
                    observations={element.observationsTwo}
                    prefix={`obs2-${element.uid}`}
                  />
                </div>
              </div>
            </section>
          </div>
        );
      })}
    </div>
  );
};

export default DataComponent;
