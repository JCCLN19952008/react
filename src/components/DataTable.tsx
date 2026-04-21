import { useState } from "react";
 
// ── Column definition ─────────────────────────────────────────
 
export interface ColumnaTabla<T> {
  cabecera: string;
  clave: keyof T;
}
 
// ── Props ─────────────────────────────────────────────────────
 
interface DataTableProps<T extends { id: string | number }> {
  datos: T[];
  columnas: ColumnaTabla<T>[];
  onGuardar?: (filaActualizada: T) => void;
}
 
// ── Component ─────────────────────────────────────────────────
 
export function DataTable<T extends { id: string | number }>({
  datos,
  columnas,
  onGuardar,
}: DataTableProps<T>) {

  // Partial<T> — the edit state may not have all fields filled yet
  const [filaEditando, setFilaEditando] = useState<string | number | null>(null);
  const [edicionTemporal, setEdicionTemporal] = useState<Partial<T>>({});
 
  function iniciarEdicion(fila: T) {
    setFilaEditando(fila.id);
    setEdicionTemporal({ ...fila });
  }
 
  function cancelarEdicion() {
    setFilaEditando(null);
    setEdicionTemporal({});
  }
 
  function guardarEdicion(filaOriginal: T) {
    const filaActualizada: T = { ...filaOriginal, ...edicionTemporal };
    onGuardar?.(filaActualizada);
    setFilaEditando(null);
    setEdicionTemporal({});
  }
 
  function actualizarCampo(clave: keyof T, valor: string) {
    setEdicionTemporal((prev) => ({ ...prev, [clave]: valor }));
  }
 
  return (
       
    <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
      <table className="w-full text-sm">
        {/* ── Header ── */}
        <thead>
          <tr className="bg-slate-800 text-slate-100">
            {columnas.map((col) => (
              <th
                key={String(col.clave)}
                className="px-5 py-3 text-left font-semibold tracking-wide uppercase text-xs"
              >
                {col.cabecera}
              </th>
            ))}
            <th className="px-5 py-3 text-left font-semibold tracking-wide uppercase text-xs">
              Acciones
            </th>
          </tr>
        </thead>
 
        {/* ── Body ── */}
        <tbody>
          {datos.map((fila, index) => {
            const estaEditando = filaEditando === fila.id;
 
            return (
              <tr
                key={fila.id}
                className={`border-t border-slate-100 transition-colors duration-150 ${
                  index % 2 === 0 ? "bg-white" : "bg-slate-50"
                } ${estaEditando ? "!bg-amber-50" : "hover:bg-slate-100"}`}
              >
                {columnas.map((col) => (
                  <td key={String(col.clave)} className="px-5 py-3">
                    {estaEditando && col.clave !== "id" ? (
                      <input
                        className="w-full rounded-md border border-amber-300 bg-white px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-amber-400"
                        value={String(edicionTemporal[col.clave] ?? "")}
                        onChange={(e) => actualizarCampo(col.clave, e.target.value)}
                      />
                    ) : (
                      <span className="text-slate-700">
                        {String(fila[col.clave])}
                      </span>
                    )}
                  </td>
                ))}
 
                {/* ── Action buttons ── */}
                <td className="px-5 py-3">
                  {estaEditando ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => guardarEdicion(fila)}
                        className="rounded-md bg-emerald-500 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-600 transition-colors"
                      >
                        Guardar
                      </button>
                      <button
                        onClick={cancelarEdicion}
                        className="rounded-md bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-300 transition-colors"
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => iniciarEdicion(fila)}
                      className="rounded-md bg-slate-800 px-3 py-1 text-xs font-semibold text-white hover:bg-slate-600 transition-colors"
                    >
                      Editar
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
 
      {/* ── Empty state ── */}
      {datos.length === 0 && (
        <div className="py-12 text-center text-slate-400 text-sm">
          No hay datos disponibles.
        </div>
      )}
    </div>
  );
}