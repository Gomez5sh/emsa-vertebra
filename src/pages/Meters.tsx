import { useEffect, useMemo, useState } from "react";
import { Drawer, Input, Segmented, Skeleton, Tabs, Tag } from "antd";
import { HiSearch, HiArrowRight } from "react-icons/hi";
import DataComponent from "../components/DataComponent";
import { getMetersByStage, MeterRecord, MeterStage } from "../db/metersDb";

const { TabPane } = Tabs;

const dateFormatter = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function formatMeterDate(isOnline: boolean): string {
  const date = new Date();
  if (!isOnline) {
    date.setDate(date.getDate() - 2);
  }
  return dateFormatter.format(date);
}

type StatusFilter = "all" | "online" | "offline";

interface MeterStageGridProps {
  meters: MeterRecord[];
  stage: MeterStage;
  onSelect: (meter: MeterRecord) => void;
}

const MeterStageGrid = ({ meters, stage, onSelect }: MeterStageGridProps) => {
  if (!meters.length) {
    return (
      <div className="py-12 text-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70">
        <p className="text-sm font-medium text-slate-700 m-0">
          No hay equipos que coincidan con el filtro actual.
        </p>
        <p className="text-xs text-slate-500 mt-1 mb-0">
          Probá limpiando la búsqueda o cambiando el estado.
        </p>
      </div>
    );
  }

  return (
    <div className="content-scroll">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-2">
        {meters.map((element, index) => {
          const isOnline = element.dummy;
          const displayDate = formatMeterDate(isOnline);

          return (
            <button
              type="button"
              key={element.uid || `stage-${stage}-${index}`}
              onClick={() => onSelect(element)}
              className="group text-left bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-slate-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-3 w-full">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    {element._id}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      isOnline
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-rose-50 text-rose-700 border border-rose-200"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isOnline ? "bg-emerald-500" : "bg-rose-500"
                      }`}
                    />
                    {isOnline ? "En línea" : "Sin conexión"}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-900 leading-snug m-0 line-clamp-2">
                    {element.punto}
                  </h3>
                  {element.installed_circuit && (
                    <p className="text-xs text-slate-500 mt-1 mb-0 truncate">
                      Circuito: {element.installed_circuit}
                    </p>
                  )}
                </div>
              </div>

              <div className="w-full pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>
                  {element.tension_levelOne ? `${element.tension_levelOne} kV · ` : ""}
                  {displayDate}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-emerald-700 group-hover:translate-x-0.5 transition-transform">
                  Ficha <HiArrowRight />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const Meters = () => {
  const [visible, setVisible] = useState(false);
  const [selectedMeter, setSelectedMeter] = useState<MeterRecord | null>(null);
  const [stageOneMeters, setStageOneMeters] = useState<MeterRecord[]>([]);
  const [stageTwoMeters, setStageTwoMeters] = useState<MeterRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [etapa1, etapa2] = await Promise.all([
          getMetersByStage(1),
          getMetersByStage(2),
        ]);
        if (active) {
          setStageOneMeters(etapa1);
          setStageTwoMeters(etapa2);
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const filterMeters = (list: MeterRecord[]) => {
    const normalized = query.trim().toLowerCase();
    return list.filter((item) => {
      if (statusFilter === "online" && !item.dummy) return false;
      if (statusFilter === "offline" && item.dummy) return false;
      if (!normalized) return true;
      return (
        item.punto.toLowerCase().includes(normalized) ||
        item._id.toLowerCase().includes(normalized) ||
        item.installed_circuit.toLowerCase().includes(normalized) ||
        item.instalation_location.toLowerCase().includes(normalized)
      );
    });
  };

  const filteredStage1 = useMemo(
    () => filterMeters(stageOneMeters),
    [stageOneMeters, query, statusFilter]
  );
  const filteredStage2 = useMemo(
    () => filterMeters(stageTwoMeters),
    [stageTwoMeters, query, statusFilter]
  );

  const handleSelect = (meter: MeterRecord) => {
    setSelectedMeter(meter);
    setVisible(true);
  };

  const onClose = () => {
    setSelectedMeter(null);
    setVisible(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 md:p-6 space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <Input
          allowClear
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          prefix={<HiSearch className="text-slate-400" />}
          placeholder="Buscar por punto, serial, circuito o ubicación..."
          className="md:max-w-sm rounded-lg"
        />

        <Segmented
          value={statusFilter}
          onChange={(val) => setStatusFilter(val as StatusFilter)}
          options={[
            { label: "Todos", value: "all" },
            { label: "En línea", value: "online" },
            { label: "Sin conexión", value: "offline" },
          ]}
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="rounded-xl border border-slate-200 p-5">
              <Skeleton active paragraph={{ rows: 2 }} />
            </div>
          ))}
        </div>
      ) : (
        <Tabs defaultActiveKey="1" className="w-full">
          <TabPane tab={`Etapa 1 (${filteredStage1.length})`} key="1">
            <MeterStageGrid
              meters={filteredStage1}
              stage={1}
              onSelect={handleSelect}
            />
          </TabPane>
          <TabPane tab={`Etapa 2 (${filteredStage2.length})`} key="2">
            <MeterStageGrid
              meters={filteredStage2}
              stage={2}
              onSelect={handleSelect}
            />
          </TabPane>
        </Tabs>
      )}

      <Drawer
        title={
          selectedMeter ? (
            <div className="flex items-start justify-between gap-3 pr-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-base font-semibold text-slate-900">
                    {selectedMeter.punto}
                  </span>
                  <Tag
                    color={selectedMeter.dummy ? "green" : "red"}
                    className="m-0 rounded-full"
                  >
                    {selectedMeter.dummy ? "En línea" : "Sin conexión"}
                  </Tag>
                </div>
                <p className="text-xs text-slate-500 mt-1 mb-0 font-normal">
                  <span className="font-mono">{selectedMeter._id}</span>
                  {selectedMeter.installed_circuit
                    ? ` · Circuito: ${selectedMeter.installed_circuit}`
                    : ""}
                </p>
              </div>
            </div>
          ) : (
            "Información del equipo"
          )
        }
        placement="right"
        width={780}
        onClose={onClose}
        visible={visible}
        headerStyle={{
          borderBottom: "1px solid #e2e8f0",
          padding: "16px 24px",
        }}
        bodyStyle={{
          padding: "24px",
          backgroundColor: "#f8fafc",
        }}
      >
        {selectedMeter && <DataComponent record={[selectedMeter]} />}
      </Drawer>
    </div>
  );
};

export default Meters;
