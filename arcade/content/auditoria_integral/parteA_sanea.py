#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""PARTE A — Saneamiento de datos de packs ('El Puerto de las Integrales').

Misión: detectar y REPARAR toda clave de plantilla cuyo valor viene como
Object / Array no plano (generaba '[object Object]' y metadata cruda en pantalla).

Uso:
    python3 parteA_sanea.py audit  --out auditoria_anomalias.csv        # PRE  (debe ser > 0)
    python3 parteA_sanea.py reparar                                     # reescribe packs
    python3 parteA_sanea.py audit  --out auditoria_anomalias_post.csv   # POST (debe ser 0)

REGLA DE APLANADO (la MISMA que G.limpio en engine_core.js):
  - null/undefined -> ''
  - string        -> texto con metadata 'clase/tiempo/archivo' eliminada
  - número/bool   -> String(v)
  - array         -> ' · ' (o ' / ' entre hizo/porque) con recursión simple
  - objeto        -> se eliminan claves metadata {clase,tiempo,archivo};
                     si hay hizo+porque -> "hizo …por qué: porque";
                     si hay claves priorizadas {texto,valor,hizo,porque,enunciado}
                     -> join ' · ' de las presentes;
                     si no -> join ' · ' de los valores restantes recursivos.
Campos que las plantillas ITERAN (pistas, pasos, resp_alt, trampas, recuperacion,
errores, solucion, corregido, F1, F2) conservan el array pero con CADA elemento
aplanado a string (array plano). Campos escalares quedan en un string.
"""
import csv
import json
import os
import re
import subprocess
import sys

BASE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))  # .../arcade
SRC = os.path.join(BASE, 'src')
OUTDIR = os.path.dirname(os.path.abspath(__file__))

PACKS = [
    ('pack_data.js', 'PACK'),
    ('pack.js', 'PACK'),
    ('pack_addon_derivadas.js', 'PACK_ADDON'),
    ('pack_banco_extra.js', 'PACK_BANCO'),
    ('pack_pasos_patch.js', 'PACK_PASOS'),
    ('pack_pistas_patch.js', 'PACK_PISTAS'),
    ('pack_pistas_v2.js', 'PACK_PISTAS_V2'),
    ('pack_aula.js', 'PACK_AULA'),
]

# Campos cuyo valor "esperado-en-plantilla" es string plano.
CAMPOS_SCALAR = {
    'enunciado', 'resp', 'leccion', 'patron', 'motivo', 'idea', 'formal',
    'ejemplo', 'senal', 'fuente', 'estrategia_para_la_prueba', 'briefing',
    'concepto', 'recuadro', 'cierre', 'rango', 'titulo', 'title', 'pista',
    'solucion_corta', 'frente', 'dorso', 'accion', 'seccion', 'porque',
    'hizo', 'texto', 'valor', 'explicacion_corta', 'integral', 'clasif',
    'formula', 'nota', 'F3', 'elige',
}
# Campos que las plantillas recorren (esperan LISTA de strings planos).
CAMPOS_LISTA = {
    'resp_alt', 'pistas', 'pasos', 'errores', 'trampas', 'recuperacion',
    'solucion', 'corregido', 'F1', 'F2',
}
CAMPOS = CAMPOS_SCALAR | CAMPOS_LISTA

META_KEYS = {'clase', 'tiempo', 'archivo'}
PRIO = ['texto', 'valor', 'hizo', 'porque', 'enunciado']

# etiquetas de metadata embebidas en texto: "(clase 11, 06:16–06:29)", "(07:18–07:25)",
# "(...nombre.pdf...)" etc. — NO deben verse en pantalla.
RE_TAG = re.compile(
    r'\s*\((?:[^()]*(?:\bclase\s+\d+|\.pdf\b|\.docx?\b|archivo\b|secci[oó]n\s+\w+)[^()]*'
    r'|\d{1,2}:\d{2}\s*[–—-]\s*\d{1,2}:\d{2}[^()]*)\)', re.I)
RE_RELOJ = re.compile(r'\s*\b\d{1,2}:\d{2}\s*[–—-]\s*\d{1,2}:\d{2}\b')


def limpia_meta(t):
    """Elimina marcas de metadata clase/tiempo/archivo embebidas en el texto."""
    prev = None
    while prev != t:
        prev = t
        t = RE_TAG.sub('', t)
        t = RE_RELOJ.sub('', t)
    return t.strip()


def limpio(v):
    """APLANADOR EXCLUSIVO — misma regla que G.limpio (engine_core.js)."""
    if v is None:
        return ''
    if isinstance(v, str):
        return limpia_meta(v)
    if isinstance(v, bool):
        return 'true' if v else 'false'      # paridad con String(v) en JS
    if isinstance(v, (int, float)):
        return str(v)
    if isinstance(v, list):
        return ' · '.join(x for x in (limpio(i) for i in v) if x)
    if isinstance(v, dict):
        d = {k: val for k, val in v.items() if k not in META_KEYS and val is not None}
        if 'hizo' in d and 'porque' in d:
            return (limpio(d['hizo']) + ' …por qué: ' + limpio(d['porque'])).strip()
        presentes = [k for k in PRIO if k in d and limpio(d[k])]
        if presentes:
            return ' · '.join(limpio(d[k]) for k in presentes)
        return ' · '.join(x for x in (limpio(val) for val in d.values()) if x)
    return str(v)


def es_anomalo(v):
    """True si el valor de un campo de plantilla NO es plano (Object / Array no plano)."""
    if isinstance(v, dict):
        return True
    if isinstance(v, list):
        return any(isinstance(x, (dict, list)) for x in v)
    return False    # str/int/float/bool/None: plano


def cargar_literal(path):
    """Extrae (prefijo_comentario, objeto, sufijo) del 'window.PACK* = {...};' del archivo."""
    with open(path, encoding='utf-8') as fh:
        txt = fh.read()
    m = re.search(r'window\.PACK\w*\s*=\s*\{', txt)
    if not m:
        raise RuntimeError('no se encontró window.PACK* en ' + path)
    obj_ini = m.end() - 1                       # posición de '{'
    nivel = 0
    fin = None
    for i in range(obj_ini, len(txt)):
        c = txt[i]
        if c == '{':
            nivel += 1
        elif c == '}':
            nivel -= 1
            if nivel == 0:
                fin = i
                break
    if fin is None:
        raise RuntimeError('literal sin cerrar en ' + path)
    bloque = re.sub(r'^\s*', '', txt[obj_ini:fin + 1])
    obj = json.loads(bloque)                    # valida: el literal debe ser JSON puro
    return txt[:obj_ini], obj, txt[fin + 1:]


# ----------------------------------------------------------------------
# AUDITORÍA: recorre TODOS los objetos de TODOS los packs y registra
# (id, campo, tipo, muestra) por cada clave de plantilla no-plana.
# ----------------------------------------------------------------------

def caminar(nodo, camino, id_ctx, filas, archivo):
    if isinstance(nodo, dict):
        este_id = nodo.get('id', id_ctx)
        if este_id and not isinstance(este_id, str):
            este_id = id_ctx
        for k, v in nodo.items():
            sub = camino + '.' + k if camino else k
            if k in CAMPOS and es_anomalo(v):
                tipo = 'object' if isinstance(v, dict) else 'array-no-plano'
                filas.append({
                    'id': '%s#%s' % (archivo, este_id or sub),
                    'campo': k,
                    'tipo': tipo,
                    'muestra': limpio(v)[:90],
                })
            caminar(v, sub, este_id, filas, archivo)
    elif isinstance(nodo, list):
        for i, it in enumerate(nodo):
            caminar(it, '%s[%d]' % (camino, i), id_ctx, filas, archivo)


def audit_pack(path, var):
    _, obj, _ = cargar_literal(path)
    filas = []
    caminar(obj, var, '', filas, os.path.basename(path))
    return obj, filas


def cmd_audit(out_name):
    total = []
    cargados = []
    for fname, var in PACKS:
        path = os.path.join(SRC, fname)
        _, filas = audit_pack(path, var)
        cargados.append((fname, var, len(filas)))
        total.extend(filas)
    out_path = os.path.join(OUTDIR, out_name)
    with open(out_path, 'w', encoding='utf-8', newline='') as fh:
        w = csv.DictWriter(fh, fieldnames=['id', 'campo', 'tipo', 'muestra'])
        w.writeheader()
        w.writerows(total)
    for fname, var, n in cargados:
        print('%-26s %-15s anomalias=%d' % (fname, var, n))
    print('TOTAL anomalias: %d -> %s' % (len(total), out_path))
    return len(total)


# ----------------------------------------------------------------------
# REPARACIÓN: convierte cada anómalo a string plano legible.
# ----------------------------------------------------------------------

def reparar_valor(campo, v):
    if campo in CAMPOS_LISTA:
        if isinstance(v, list):
            return [limpio(x) for x in v]
        return [limpio(v)]
    return limpio(v)


def reparar_nodo(nodo):
    """Sustituye in-place los valores anómlos de campos de plantilla. Devuelve nº de reparos."""
    n = 0
    if isinstance(nodo, dict):
        for k in list(nodo.keys()):
            v = nodo[k]
            if k in CAMPOS and es_anomalo(v):
                nodo[k] = reparar_valor(k, v)
                n += 1
            else:
                n += reparar_nodo(v)
    elif isinstance(nodo, list):
        for it in nodo:
            n += reparar_nodo(it)
    return n


def reescribir_pack(path, var, obj):
    prefijo, _, sufijo = cargar_literal(path)     # relee comentario/cabecera actual
    sin_nl = '\n' not in prefijo.split('window.')[0]
    if '\n' in open(path, encoding='utf-8').read():
        dump = json.dumps(obj, ensure_ascii=False, indent=1)
        dump = re.sub(r'^(\s*)(")', r'\1\2', dump)  # sin-op (mantiene forma)
    else:
        dump = json.dumps(obj, ensure_ascii=False)
    with open(path, 'w', encoding='utf-8') as fh:
        fh.write(prefijo + dump + (sufijo if sufijo.strip() else ';\n'))


def node_check(path):
    r = subprocess.run(['node', '--check', path], capture_output=True, text=True)
    return r.returncode == 0, (r.stderr or '').strip()


def cmd_reparar():
    tocados = []
    for fname, var in PACKS:
        path = os.path.join(SRC, fname)
        prefijo, obj, _ = cargar_literal(path)
        n = reparar_nodo(obj)
        if not n:
            print('%-26s SIN anomalías -> intacto' % fname)
            continue
        reescribir_pack(path, var, obj)
        ok, err = node_check(path)
        # re-verificación JSON literal + paridad de datos
        _, obj2, _ = cargar_literal(path)
        reparse_ok = (obj2 == obj)
        print('%-26s reparos=%-4d node --check=%s  json.loads=%s'
              % (fname, n, 'OK' if ok else 'FAIL: ' + err[:80], 'OK' if reparse_ok else 'FAIL'))
        if not (ok and reparse_ok):
            sys.exit(1)
        tocados.append((fname, n))
    print('Archivos reparados: %d' % len(tocados))
    return tocados


def cmd_verificar():
    """Extra: node --check + json.loads de TODOS los packs (touched o no)."""
    todo_ok = True
    for fname, var in PACKS:
        path = os.path.join(SRC, fname)
        ok_js, err = node_check(path)
        try:
            cargar_literal(path)
            ok_json = True
        except Exception as e:
            ok_json = False
            err = str(e)
        estado = 'OK' if (ok_js and ok_json) else 'FAIL: ' + err[:80]
        print('%-26s node --check=%s json.loads=%s -> %s'
              % (fname, 'OK' if ok_js else 'FAIL', 'OK' if ok_json else 'FAIL', estado))
        todo_ok = todo_ok and ok_js and ok_json
    return todo_ok


if __name__ == '__main__':
    accion = sys.argv[1] if len(sys.argv) > 1 else 'audit'
    if accion == 'audit':
        out = 'auditoria_anomalias.csv'
        if '--out' in sys.argv:
            out = sys.argv[sys.argv.index('--out') + 1]
        total = cmd_audit(out)
        sys.exit(0)
    elif accion == 'reparar':
        cmd_reparar()
    elif accion == 'verificar':
        sys.exit(0 if cmd_verificar() else 1)
    else:
        print('uso: parteA_sanea.py audit [--out f.csv] | reparar | verificar')
        sys.exit(2)
