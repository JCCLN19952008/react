# Resumen de la Arquitectura de la app de Gestiond e Matriculas

## Sumario

Este documento expone brevemente cómo las cualidades propias  avanzadas de TypeScript aplicadas en este proyecto reducen considerablemente  la carga de errores en tiempo de ejecución (runtime) en comparación con"vanilla" Javascript . El principal atractivo del uso de Typescript es que cuantos más errores detecta el compilador, menos errores llegan al usuario final.

## Comparacion entre lo que se implementa y lo qeu evita frente a Javascript

### El uso de genericos en Typescript

El componente DataTable<T> y el método obtenerRecurso<T> del ApiClient utilizan parámetros de tipo genérico para operar sobre cualquier entidad sin perder la seguridad de tipos:

```ts
export interface ColumnaTabla<T> {
  clave: keyof T;
}

// TypeScript propaga el tipo T a través de toda la promesa
obtenerRecurso<Estudiante>("/estudiantes/1"); // → Promise<RespuestaAPI<Estudiante>>
```
En Javascript  pasar una clave incorrecta a una columna sería un error silencioso — la celda simplemente renderizaría undefined sin ningún aviso. En TypeScript, intentar escribir clave: "nombreIncorrecto" produce un error de compilación inmediato. El compilador actúa como una red de seguridad antes de que el código llegue al navegador.

### Las uniones discriminadas 

EstadoMatricula modela tres estados mutuamente excluyentes, cada uno con su propiedad tipo como discriminante y dentro del switch, TypeScript estrecha (narrows) el tipo automáticamente:

```ts
type EstadoMatricula = MatriculaActiva | MatriculaSuspendida | MatriculaFinalizada;

case "ACTIVA":
  // TypeScript sabe con certeza que `estado` es MatriculaActiva aquí
  estado.asignaturas; 
  estado.motivoSuspension; 
```
En Javascript acceder a una propiedad que no existe en el estado actual simplemente devuelve undefined, lo que puede propagarse silenciosamente por toda la aplicación y producir errores difíciles de trazar. Con la unión discriminada, cualquier acceso incorrecto a una propiedad es un error de compilación, no un bug en producción.

### El uso del tipo never

Se ha implementado el patrón de análisis exhaustivo en generarReporte, que garantiza que todos los estados de la unión sean siempre manejados, como se ve en :

```ts
function agotado(valor: never): never {
  throw new Error(`Estado no manejado: ${JSON.stringify(valor)}`);
}

switch (estado.tipo) {
  case "ACTIVA":     return "...";
  case "SUSPENDIDA": return "...";
  case "FINALIZADA": return "...";
  default:           return agotado(estado); 
}
```
Si en el futuro se añadiera un MatriculaPendiente a la unión. En JavaScript, el switch simplemente no entraría en ningún case y la función devolvería undefined silenciosamente — un bug que podría no detectarse hasta que un usuario real lo encontrase. Sin embargo en TypeScript, el compilador rechaza el código en el mismo momento en que se añade el nuevo estado sin actualizar el switch, haciendo imposible olvidar un caso.

### Tipos de utlidad de uso comun en Typescript

-Partial<T> se utiliza para el estado temporal de edición en DataTable<T>.
-readonly se aplica a los IDs de las entidades del dominio.

La inclusion de ambos se puede ver en :

```ts
const [edicionTemporal, setEdicionTemporal] = useState<Partial<T>>({});
```
```ts
interface Estudiante {
  readonly id: string; 
  nombre: string;
  ...
}
```
En comparacion con Javascript , el uso de estos "tipos de utilidad permiten , por un lado en el caso de Partial<T> comunica rexplícitamente que durante una edición los datos están incompletos — cualquier función que reciba este estado sabe que debe tratar sus campos como opcionales; en el caso de readonly convertir  una convención ("no toques el ID") en una restricción del compilador. En JavaScript, nada impide que un error accidental reasigne un ID y corrompa el estado de la aplicación.


---

# Conclusion 

Se puede deslizar de la inclusion de estos atributos en la sintaxis de Typescript que su fin ultimo es convertir bugs de runtime en errores de compilación, lo cual es lo opuesto en Javascript. El coste en tiempo es simplemente es escribir tipos y anotaciones pero el  beneficio es claro, ya que una categoría entera de errores  queda eliminada por diseño antes de que el código llegue a ejecutarse.
