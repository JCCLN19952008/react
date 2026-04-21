import { differenceInDays, isValid } from "date-fns";
 
/**
 * Returns the difference in days between two dates.
 * Returns null if either date is invalid.
 */
export function diferenciaDias(fechaInicio: Date, fechaFin: Date): number | null {
  if (!isValid(fechaInicio) || !isValid(fechaFin)) return null;
  return differenceInDays(fechaFin, fechaInicio);
}