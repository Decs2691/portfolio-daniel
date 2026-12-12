#!/usr/bin/env bash
# Verificacion por linea de comandos del rediseno. NO levanta servidores.
# Uso (desde cualquier carpeta): bash tools/verificar.sh
# Sale con el numero de bloques que fallaron (0 = todo bien).
set -u
cd "$(dirname "$0")/.."
fallos=0
SITIO=(index.html)
[ -d css ] && SITIO+=(css)
[ -d js ] && SITIO+=(js)

echo "== 1. HTML bien formado =="
python3 tools/check_html.py index.html || fallos=$((fallos+1))

echo "== 2. Contenido de v1-original presente =="
python3 tools/check_contenido.py || fallos=$((fallos+1))

echo "== 3. Datos que no deben estar (clinicas, rifa, Supabase, claves) =="
if grep -rniwE "supabase|clinica|clínica|clinic|clinics|rifa" "${SITIO[@]}" \
   || grep -rnE "sk_live|pk_live|eyJhbGci|SUPABASE_|service_role" "${SITIO[@]}"; then
  echo "FALLO: hay coincidencias prohibidas (arriba)"; fallos=$((fallos+1))
else
  echo "OK: cero coincidencias"
fi

echo "== 4. Paleta: sin terracota, sin morado, sin Playfair =="
if grep -rniE "c0623a|192, ?98, ?58|224, ?112, ?72|200, ?130, ?180|200, ?140, ?160|6b21a8|d946ef|2e1065|playfair" "${SITIO[@]}"; then
  echo "FALLO: quedan colores o fuentes prohibidos (arriba)"; fallos=$((fallos+1))
else
  echo "OK: cero coincidencias"
fi

echo "== 5. Peso de archivos =="
peso_mal=0
for f in index.html css/*.css js/*.js fonts/*.woff2; do
  [ -f "$f" ] || continue
  kb=$(( $(wc -c < "$f") / 1024 ))
  limite=60
  case "$f" in
    index.html) limite=80 ;;
    fonts/*) limite=250 ;;
  esac
  estado="ok"
  if [ "$kb" -gt "$limite" ]; then estado="SUPERA ${limite} KB"; peso_mal=1; fi
  printf "  %-34s %5s KB  %s\n" "$f" "$kb" "$estado"
done
if [ "$peso_mal" -eq 1 ]; then echo "FALLO: hay archivos demasiado pesados"; fallos=$((fallos+1)); else echo "OK: pesos dentro del limite"; fi

echo "== 6. Grid de trabajos: 12 items, ids unicos, textos ES/EN, claves i18n, imagenes de ejemplo =="
if command -v node >/dev/null 2>&1; then
  node tools/check_trabajos.js || fallos=$((fallos+1))
else
  echo "FALLO: hace falta node para revisar js/trabajos-datos.js"; fallos=$((fallos+1))
fi
for f in js/*.js; do
  if ! node --check "$f" >/dev/null 2>&1; then echo "FALLO: error de sintaxis en $f"; fallos=$((fallos+1)); fi
done

echo "== 7. Demos (trabajos/): sin claves, sin datos personales, sin URLs externas =="
if [ -d trabajos ]; then
  mal7=0
  # a) palabras y prefijos de claves o servicios que no deben aparecer
  if grep -rIniE "supabase|eyJ|sk_live|sk_test|pk_live|service_role|api_key|anthropic" trabajos; then mal7=1; fi
  # b) correos: solo @example.com
  if grep -rIhoE "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}" trabajos --include=*.html --include=*.css --include=*.js --include=*.json --include=*.txt | grep -viE "@example\.com$"; then
    echo "  (correos distintos de @example.com, arriba)"; mal7=1; fi
  # c) telefonos: solo (407) 555-01xx
  if grep -rIhoE "\(?[0-9]{3}\)?[ .-]?[0-9]{3}[ .-][0-9]{4}" trabajos --include=*.html --include=*.css --include=*.js --include=*.json | grep -vE "^\(407\) 555-01[0-9]{2}$"; then
    echo "  (telefonos distintos de (407) 555-01xx, arriba)"; mal7=1; fi
  # d) URLs externas en html/css/js (solo se admite www.w3.org en xmlns SVG)
  if grep -rInoE "https?://[^\"' )>]+" trabajos --include=*.html --include=*.css --include=*.js | grep -vE "https?://www\.w3\.org/"; then
    echo "  (URLs externas, arriba)"; mal7=1; fi
  if [ "$mal7" -eq 1 ]; then echo "FALLO: las demos tienen coincidencias prohibidas (arriba)"; fallos=$((fallos+1)); else echo "OK: cero coincidencias en trabajos/"; fi
  for f in $(find trabajos -name '*.js'); do
    if ! node --check "$f" >/dev/null 2>&1; then echo "FALLO: error de sintaxis en $f"; fallos=$((fallos+1)); fi
  done
else
  echo "OK: no hay carpeta trabajos/"
fi

echo "== Resultado: $fallos bloque(s) con fallos =="
exit "$fallos"
