# frontend/cambiar_colores.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../frontend/cambiar_colores.py)

123 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import datetime ` | Importa ` datetime ` desde ` datetime `. |
| 3 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 4 | ` import re ` | Importa ` re `. |
| 6 | ` # Nueva paleta: azul marino, índigo y gris hielo. ` | Comentario que describe ` Nueva paleta: azul marino, índigo y gris hielo. `. |
| 7 | ` COLORES = { ` | Asigna ` {'#184C3D': '#19294F', '#39765B': '#344B88', '#C9E0D0': '#CAD9F7', '#C1E3C9': '#CBD9FF', '#D4E5D9': '#DCE6FA', '#F1CE81': '#A8D8FF', '… ` a ` COLORES `. |
| 8 | ` "#184C3D": "#19294F", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 9 | ` "#39765B": "#344B88", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 10 | ` "#C9E0D0": "#CAD9F7", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 11 | ` "#C1E3C9": "#CBD9FF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 12 | ` "#D4E5D9": "#DCE6FA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 13 | ` "#F1CE81": "#A8D8FF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 14 | ` "#254436": "#1D315C", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 15 | ` "#F7DBA1": "#D2E9FF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 16 | ` "#E7ECE5": "#E4EAF5", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 17 | ` "#243B30": "#1C2D50", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 18 | ` "#839189": "#8291AD", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 19 | ` "#EDF4EE": "#EAF0FF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 20 | ` "#327053": "#4867D8", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 21 | ` "#CADDD0": "#CCD9F3", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 22 | ` "#3D5145": "#40516E", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 23 | ` "#97A39A": "#96A4BC", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 24 | ` "#E9EEE8": "#E6ECF6", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 25 | ` "#FBFCFA": "#FAFBFF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 26 | ` "#C8DACD": "#CAD8F4", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 27 | ` "#F1F7F1": "#F1F5FF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 28 | ` "#8C9A90": "#8A99B4", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 29 | ` "#A7B8AA": "#AABAD7", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 30 | ` "#73927B": "#7990C4", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 31 | ` "#263F31": "#22365E", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 32 | ` "#687B6D": "#72809E", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 33 | ` "#A1B2A5": "#A4B2CF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 34 | ` "#E8F0E7": "#EAF0FE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 35 | ` "#346D51": "#4B65CA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 36 | ` "#E1F1E3": "#E5EDFF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 37 | ` "#31734F": "#3D61C3", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 38 | ` "#F5EBDD": "#F1ECFF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 39 | ` "#986C37": "#6C5BA6", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 40 | ` "#EBEEE8": "#E7ECF6", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 41 | ` "#EEF3EB": "#EDF2FF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 42 | ` "#347656": "#4968D1", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 43 | ` "#2D4737": "#2C3C61", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 44 | ` "#929D94": "#93A1BA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 45 | ` "#A6B2A8": "#A4B0C9", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 46 | ` "#27664E": "#344DA7", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 47 | ` "#73A187": "#8396D7", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 48 | ` "#EDF4ED": "#EDF1FF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 49 | ` "#286849": "#445FC3", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 50 | ` "#DDEDDD": "#E0E8FF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 51 | ` "#F5F7F2": "#F4F6FC", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 52 | ` "#7D8F80": "#8795AE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 53 | ` "#254636": "#263A68", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 54 | ` "#EEF0EB": "#E9EDF6", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 55 | ` "#89968D": "#8E9CB4", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 56 | ` "#28704D": "#4867D8", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 57 | ` "#F7F9F5": "#F5F7FD", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 58 | ` "#E8F0E9": "#E9EEFF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 59 | ` "#D5E6D9": "#D8E3FC", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 60 | ` "#398565": "#4867D8", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 61 | ` "#65726A": "#687694", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 62 | ` "#F1F3ED": "#F1F4FC", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 63 | ` "#8A9890": "#8D9AB5", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 64 | ` "#FBFCF9": "#FCFDFF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 65 | ` "#1F3027": "#233253", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 66 | ` "#E5E9E2": "#E6ECF6", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 67 | ` "#8D9A90": "#8E9CB5", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 68 | ` "#E8EDE5": "#E8EDF7", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 69 | ` "#F1F5EA": "#F0F3FC", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 70 | ` "#397456": "#4E65C7", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 71 | ` "#263A2F": "#263656", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 72 | ` "#92A095": "#93A2BD", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 73 | ` "#9BA79F": "#9CAAC3", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 74 | ` "#C9DBCC": "#CAD7F2", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 75 | ` "#EAF3EB": "#E8EFFF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 76 | ` "#246044": "#435DB9", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 77 | ` "#DEEDDF": "#DCE6FF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 78 | ` "#E9EEE7": "#E9EDF7", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 79 | ` "#A2AFA5": "#A0AEC8", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 80 | ` "#FFFF70": "#DDE7FF", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 81 | ` } ` | Delimita la estructura de la instrucción de la línea 7. |
| 83 | ` ARCHIVOS = [ ` | Asigna ` [Path('src/components/layout/Sidebar.tsx'), Path('src/pages/dashboard/Dashboard.tsx'), Path('src/components/dashboard/ResumenFinancier… ` a ` ARCHIVOS `. |
| 84 | ` Path("src/components/layout/Sidebar.tsx"), ` | Invoca ` Path ` con los argumentos indicados. |
| 85 | ` Path("src/pages/dashboard/Dashboard.tsx"), ` | Invoca ` Path ` con los argumentos indicados. |
| 86 | ` Path("src/components/dashboard/ResumenFinancieroDashboard.tsx"), ` | Invoca ` Path ` con los argumentos indicados. |
| 87 | ` ] ` | Delimita la estructura de la instrucción de la línea 83. |
| 89 | ` ARCHIVOS += list( ` | Actualiza ` ARCHIVOS ` usando su valor anterior y ` list(Path('src/pages/finanzas').rglob('*.tsx')) if Path('src/pages/finanzas').exists() else [] `. |
| 90 | ` Path("src/pages/finanzas").rglob("*.tsx") ` | Invoca ` Path ` con los argumentos indicados. |
| 91 | ` ) if Path("src/pages/finanzas").exists() else [] ` | Invoca ` Path ` con los argumentos indicados. |
| 93 | ` ARCHIVOS += list( ` | Actualiza ` ARCHIVOS ` usando su valor anterior y ` list(Path('src/components/finanzas').rglob('*.tsx')) if Path('src/components/finanzas').exists() else [] `. |
| 94 | ` Path("src/components/finanzas").rglob("*.tsx") ` | Invoca ` Path ` con los argumentos indicados. |
| 95 | ` ) if Path("src/components/finanzas").exists() else [] ` | Invoca ` Path ` con los argumentos indicados. |
| 97 | ` marca_tiempo = datetime.now().strftime("%Y%m%d_%H%M%S") ` | Asigna ` datetime.now().strftime('%Y%m%d_%H%M%S') ` a ` marca_tiempo `. |
| 98 | ` total_cambios = 0 ` | Asigna ` 0 ` a ` total_cambios `. |
| 100 | ` for archivo in dict.fromkeys(ARCHIVOS): ` | Recorre ` dict.fromkeys(ARCHIVOS) ` y asigna cada elemento a ` archivo `. |
| 101 | ` if not archivo.is_file(): ` | Ejecuta esta rama si se cumple ` not archivo.is_file() `. |
| 102 | ` continue ` | Salta a la siguiente iteración. |
| 104 | ` original = archivo.read_text(encoding="utf-8") ` | Asigna ` archivo.read_text(encoding='utf-8') ` a ` original `. |
| 105 | ` cambios = 0 ` | Asigna ` 0 ` a ` cambios `. |
| 107 | ` def sustituir(coincidencia): ` | Define la función ` sustituir ` con los parámetros ` coincidencia `. |
| 108 | ` global cambios ` | Completa la declaración o expresión en ` sustituir ` con el fragmento indicado. |
| 109 | ` color = coincidencia.group(0) ` | Asigna ` coincidencia.group(0) ` a ` color `. |
| 110 | ` nuevo = COLORES.get(color.upper()) ` | Asigna ` COLORES.get(color.upper()) ` a ` nuevo `. |
| 112 | ` if nuevo is not None: ` | Ejecuta esta rama si se cumple ` nuevo is not None `. |
| 113 | ` cambios += 1 ` | Actualiza ` cambios ` usando su valor anterior y ` 1 `. |
| 114 | ` return nuevo ` | Devuelve ` nuevo ` al llamador. |
| 116 | ` return color ` | Devuelve ` color ` al llamador. |
| 118 | ` nuevo_contenido = re.sub( ` | Asigna el resultado de ` re.sub ` a ` nuevo_contenido `. |
| 119 | ` r"#[0-9A-Fa-f]{6}\b", ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 120 | ` sustituir, ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 121 | ` original, ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 122 | ` ) ` | Delimita la estructura de la instrucción de la línea 118. |
| 124 | ` if cambios == 0: ` | Ejecuta esta rama si se cumple ` cambios == 0 `. |
| 125 | ` print(f"Sin cambios: {archivo}") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 126 | ` continue ` | Salta a la siguiente iteración. |
| 128 | ` respaldo = archivo.with_name( ` | Asigna el resultado de ` archivo.with_name ` a ` respaldo `. |
| 129 | ` f"{archivo.name}.{marca_tiempo}.bak" ` | Aporta un valor o parte de la instrucción iniciada en la línea 128. |
| 130 | ` ) ` | Delimita la estructura de la instrucción de la línea 128. |
| 132 | ` respaldo.write_text(original, encoding="utf-8") ` | Invoca ` respaldo.write_text ` con los argumentos indicados. |
| 133 | ` archivo.write_text(nuevo_contenido, encoding="utf-8") ` | Invoca ` archivo.write_text ` con los argumentos indicados. |
| 135 | ` total_cambios += cambios ` | Actualiza ` total_cambios ` usando su valor anterior y ` cambios `. |
| 136 | ` print(f"Actualizado: {archivo} ({cambios} colores)") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 138 | ` print() ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 139 | ` print(f"Total de cambios: {total_cambios}") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 140 | ` print("Se conservaron las copias originales.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
