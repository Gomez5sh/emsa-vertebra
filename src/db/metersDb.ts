import { items, items2 } from "../data/Meters";

export type MeterStage = 1 | 2;

export interface ObservationEntry {
  coment: string;
}

export interface MaintenanceEntry {
  date?: string | null;
  reason?: string | null;
  description?: string | null;
  managers?: Array<{ manager: string }>;
}

export interface MeterRecord {
  uid: string;
  stage: MeterStage;
  dummy: boolean;
  _id: string;
  punto: string;
  status: string;
  falla: boolean;
  last_connection: string;
  project: string;
  makes: string;
  name: string;
  contrac_number: string;
  installed_circuit: string;
  detector_brand: string;
  detector_serial: string;
  receiver_brand: string;
  receiver_serial: string;
  equipment_status: string;
  sim_number: string;
  instalation_date: string;
  instalation_location: string;
  transformer_number: string | number | null;
  tension_levelOne: string | number | null;
  de_energization: string;
  tension_levelTwo: string;
  energization_equipment: string;
  communication_receiver_detector: string;
  signal_transmission_server: string;
  voltage_detection: string;
  Repector_server_communication: string;
  Alarm_generation_server: string;
  observationsOne: ObservationEntry[];
  maintenance: MaintenanceEntry[];
  observationsTwo: ObservationEntry[];
}

const DB_NAME = "emsa_vertebra_db";
const DB_VERSION = 1;
const STORE_NAME = "meters";

type RawMeter = Record<string, any>;

function normalizeMeter(raw: RawMeter, stage: MeterStage, index: number): MeterRecord {
  const id = String(raw._id ?? `unknown-${index}`);
  return {
    uid: `${stage}:${id}:${index}`,
    stage,
    dummy: Boolean(raw.dummy),
    _id: id,
    punto: String(raw.punto ?? ""),
    status: String(raw.status ?? ""),
    falla: Boolean(raw.falla),
    last_connection: String(raw.last_connection ?? ""),
    project: String(raw.project ?? ""),
    makes: String(raw.makes ?? ""),
    name: String(raw.name ?? ""),
    contrac_number: String(raw.contrac_number ?? raw.contract_number ?? ""),
    installed_circuit: String(raw.installed_circuit ?? raw.instaled_circuit ?? ""),
    detector_brand: String(raw.detector_brand ?? ""),
    detector_serial: String(raw.detector_serial ?? ""),
    receiver_brand: String(raw.receiver_brand ?? ""),
    receiver_serial: String(raw.receiver_serial ?? ""),
    equipment_status: String(raw.equipment_status ?? ""),
    sim_number: String(raw.sim_number ?? ""),
    instalation_date: String(raw.instalation_date ?? raw.installation_date ?? ""),
    instalation_location: String(raw.instalation_location ?? raw.instaled_location ?? ""),
    transformer_number: raw.transformer_number ?? null,
    tension_levelOne: raw.tension_levelOne ?? null,
    de_energization: String(raw.de_energization ?? ""),
    tension_levelTwo: String(raw.tension_levelTwo ?? ""),
    energization_equipment: String(raw.energization_equipment ?? ""),
    communication_receiver_detector: String(raw.communication_receiver_detector ?? ""),
    signal_transmission_server: String(raw.signal_transmission_server ?? ""),
    voltage_detection: String(raw.voltage_detection ?? ""),
    Repector_server_communication: String(raw.Repector_server_communication ?? ""),
    Alarm_generation_server: String(raw.Alarm_generation_server ?? ""),
    observationsOne: Array.isArray(raw.observationsOne) ? raw.observationsOne : [],
    maintenance: Array.isArray(raw.maintenance) ? raw.maintenance : [],
    observationsTwo: Array.isArray(raw.observationsTwo) ? raw.observationsTwo : [],
  };
}

function getAllSeedRecords(): MeterRecord[] {
  const stage1 = (items as RawMeter[]).map((item, idx) => normalizeMeter(item, 1, idx));
  const stage2 = (items2 as RawMeter[]).map((item, idx) => normalizeMeter(item, 2, idx));
  return [...stage1, ...stage2];
}

function openMetersDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB is not available"));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "uid" });
        store.createIndex("by_stage", "stage", { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Failed to open IndexedDB"));
  });
}

async function seedIfEmpty(db: IDBDatabase): Promise<void> {
  const count = await new Promise<number>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.count();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });

  if (count > 0) return;

  const records = getAllSeedRecords();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    for (const record of records) {
      store.put(record);
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

let seedPromise: Promise<IDBDatabase> | null = null;

async function getSeededDb(): Promise<IDBDatabase> {
  if (!seedPromise) {
    seedPromise = (async () => {
      const db = await openMetersDatabase();
      await seedIfEmpty(db);
      return db;
    })();
  }
  return seedPromise;
}

export async function getMetersByStage(stage: MeterStage): Promise<MeterRecord[]> {
  try {
    const db = await getSeededDb();
    return await new Promise<MeterRecord[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const index = tx.objectStore(STORE_NAME).index("by_stage");
      const req = index.getAll(stage);
      req.onsuccess = () => resolve(req.result as MeterRecord[]);
      req.onerror = () => reject(req.error);
    });
  } catch {
    const source = stage === 1 ? (items as RawMeter[]) : (items2 as RawMeter[]);
    return source.map((item, idx) => normalizeMeter(item, stage, idx));
  }
}
