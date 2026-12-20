/**
 * Fondo blanco para las secciones posteriores al hero.
 * Mantiene la carga ligera: un único bloque de color sin animaciones,
 * degradados oscuros ni elementos gráficos adicionales.
 */
export default function BlueTechBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden bg-white"
    />
  )
}
