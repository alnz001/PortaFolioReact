// Países, códigos y validación de teléfonos. Se descarga recién en el último paso del pedido.
import { AsYouType, getCountries, getCountryCallingCode, parsePhoneNumberFromString } from "libphonenumber-js";

const banderas = import.meta.glob("/node_modules/country-flag-icons/3x2/??.svg", { eager: true, query: "?url", import: "default" });
const nombres = new Intl.DisplayNames(["es"], { type: "region" });

export const paises = getCountries()
  .map((id) => ({ id, nombre: nombres.of(id), codigo: `+${getCountryCallingCode(id)}` }))
  .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

export const codigoDe = (pais) => `+${getCountryCallingCode(pais)}`;
export const banderaDe = (pais) => banderas[`/node_modules/country-flag-icons/3x2/${pais}.svg`];

// Adivina el país del visitante por su zona horaria e idioma, sin consultar a nadie
export function paisInicial() {
  const zona = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  if (/Argentina|Buenos_Aires/.test(zona)) return "AR";
  const ids = new Set(getCountries());
  for (const l of navigator.languages ?? []) {
    const region = l.split("-").find((x) => /^[A-Z]{2}$/.test(x));
    if (ids.has(region)) return region;
  }
  return "AR";
}

// Devuelve el país detectado y el número completo si es válido
export function leer(texto, pais) {
  const t = texto.trim().replace(/^00/, "+");
  if (t.startsWith("+")) {
    const lector = new AsYouType();
    lector.input(t);
    const n = lector.getNumber();
    const porCodigo = lector.getCallingCode();
    const detectado = lector.getCountry() ?? (porCodigo && codigoDe(pais) !== `+${porCodigo}` ? paises.find((p) => p.codigo === `+${porCodigo}`)?.id : null);
    return { pais: detectado ?? pais, numero: n?.isValid() ? n.formatInternational() : null };
  }
  const local = parsePhoneNumberFromString(t, pais);
  if (local?.isValid()) return { pais: local.country ?? pais, numero: local.formatInternational() };
  // Puso el código de país pero se olvidó el "+"
  const conMas = parsePhoneNumberFromString(`+${t.replace(/\D/g, "")}`);
  if (conMas?.isValid()) return { pais: conMas.country ?? pais, numero: conMas.formatInternational() };
  return { pais, numero: null };
}
