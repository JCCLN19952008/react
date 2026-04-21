import { useState } from "react";
import { DataTable, ColumnaTabla } from "./components/DataTable";
import { diferenciaDias } from "./utils/date-utils";
 
// ── Types ─────────────────────────────────────────────────────
 
interface Estudiante {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  curso: number;
}
 
interface Asignatura {
  id: string;
  nombre: string;
  creditos: number;
  curso: number;
}
 
// ── Sample data ───────────────────────────────────────────────
 
const estudiantesIniciales: Estudiante[] = [
  { id: "EST-001", nombre: "Carlos",  apellido: "García",    email: "carlos@uni.es",  curso: 1 },
  { id: "EST-002", nombre: "María",   apellido: "López",     email: "maria@uni.es",   curso: 2 },
  { id: "EST-003", nombre: "Andrés",  apellido: "Martínez",  email: "andres@uni.es",  curso: 3 },
  { id: "EST-004", nombre: "Lucía",   apellido: "Fernández", email: "lucia@uni.es",   curso: 1 },
];
 
const asignaturasIniciales: Asignatura[] = [
  { id: "ASG-001", nombre: "Matemáticas",    creditos: 6, curso: 1 },
  { id: "ASG-002", nombre: "Programación",   creditos: 6, curso: 1 },
  { id: "ASG-003", nombre: "Bases de Datos", creditos: 4, curso: 2 },
  { id: "ASG-004", nombre: "Redes",          creditos: 4, curso: 3 },
];
 
// ── Column definitions ────────────────────────────────────────
 
const columnasEstudiantes: ColumnaTabla<Estudiante>[] = [
  { cabecera: "ID",       clave: "id"       },
  { cabecera: "Nombre",   clave: "nombre"   },
  { cabecera: "Apellido", clave: "apellido" },
  { cabecera: "Email",    clave: "email"    },
  { cabecera: "Curso",    clave: "curso"    },
];
 
const columnasAsignaturas: ColumnaTabla<Asignatura>[] = [
  { cabecera: "ID",       clave: "id"       },
  { cabecera: "Nombre",   clave: "nombre"   },
  { cabecera: "Créditos", clave: "creditos" },
  { cabecera: "Curso",    clave: "curso"    },
];
 
// ── App ───────────────────────────────────────────────────────
 
type TabActiva = "estudiantes" | "asignaturas";
 
export default function App() {
  const [tabActiva, setTabActiva] = useState<TabActiva>("estudiantes");
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>(estudiantesIniciales);
  const [asignaturas, setAsignaturas] = useState<Asignatura[]>(asignaturasIniciales);
 
  // ── Date calculator state ─────────────────────────────────
  const [fechaInicio, setFechaInicio] = useState<string>("");
  const [fechaFin, setFechaFin] = useState<string>("");
  const diferencia: number | null =
    fechaInicio && fechaFin
      ? diferenciaDias(new Date(fechaInicio), new Date(fechaFin))
      : null;
 
  function actualizarEstudiante(actualizado: Estudiante) {
    setEstudiantes((prev) =>
      prev.map((e) => (e.id === actualizado.id ? actualizado : e))
    );
  }
 
  function actualizarAsignatura(actualizada: Asignatura) {
    setAsignaturas((prev) =>
      prev.map((a) => (a.id === actualizada.id ? actualizada : a))
    );
  }
 
  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      {/* ── Header ── */}
      <header className="bg-slate-800 px-8 py-6 shadow-md">
        <h1 className="text-2xl font-bold text-white tracking-tight">
          🎓 Sistema de Gestión Universitaria
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          DataTable&lt;T&gt; — Componente genérico con Partial&lt;T&gt;
        </p>
      </header>
 
      <main className="px-8 py-8 max-w-6xl mx-auto space-y-10">
        {/* ── Tables ── */}
        <section>
          <div className="flex gap-2 mb-6">
            {(["estudiantes", "asignaturas"] as TabActiva[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setTabActiva(tab)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold capitalize transition-colors ${
                  tabActiva === tab
                    ? "bg-slate-800 text-white"
                    : "bg-white text-slate-600 hover:bg-slate-200 border border-slate-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
 
          {tabActiva === "estudiantes" && (
            <DataTable<Estudiante>
              datos={estudiantes}
              columnas={columnasEstudiantes}
              onGuardar={actualizarEstudiante}
            />
          )}
          {tabActiva === "asignaturas" && (
            <DataTable<Asignatura>
              datos={asignaturas}
              columnas={columnasAsignaturas}
              onGuardar={actualizarAsignatura}
            />
          )}
        </section>
 
        {/* ── Date calculator ── */}
        <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-base font-semibold text-slate-800 mb-4">
            📅 Calculadora de días — <code className="text-amber-600 text-sm">date-fns</code>
          </h2>
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                Fecha inicio
              </label>
              <input
                type="date"
                value={fechaInicio}
                onChange={(e) => setFechaInicio(e.target.value)}
                className="rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-400"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                Fecha fin
              </label>
              <input
                type="date"
                value={fechaFin}
                onChange={(e) => setFechaFin(e.target.value)}
                className="rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-400"
              />
            </div>
            <div className="rounded-lg bg-slate-800 px-5 py-2 text-white text-sm font-semibold">
              {diferencia === null
                ? "Selecciona dos fechas"
                : `${diferencia} día${diferencia !== 1 ? "s" : ""} de diferencia`}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
