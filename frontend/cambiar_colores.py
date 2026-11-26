
from datetime import datetime
from pathlib import Path
import re

# Nueva paleta: azul marino, índigo y gris hielo.
COLORES = {
    "#184C3D": "#19294F",
    "#39765B": "#344B88",
    "#C9E0D0": "#CAD9F7",
    "#C1E3C9": "#CBD9FF",
    "#D4E5D9": "#DCE6FA",
    "#F1CE81": "#A8D8FF",
    "#254436": "#1D315C",
    "#F7DBA1": "#D2E9FF",
    "#E7ECE5": "#E4EAF5",
    "#243B30": "#1C2D50",
    "#839189": "#8291AD",
    "#EDF4EE": "#EAF0FF",
    "#327053": "#4867D8",
    "#CADDD0": "#CCD9F3",
    "#3D5145": "#40516E",
    "#97A39A": "#96A4BC",
    "#E9EEE8": "#E6ECF6",
    "#FBFCFA": "#FAFBFF",
    "#C8DACD": "#CAD8F4",
    "#F1F7F1": "#F1F5FF",
    "#8C9A90": "#8A99B4",
    "#A7B8AA": "#AABAD7",
    "#73927B": "#7990C4",
    "#263F31": "#22365E",
    "#687B6D": "#72809E",
    "#A1B2A5": "#A4B2CF",
    "#E8F0E7": "#EAF0FE",
    "#346D51": "#4B65CA",
    "#E1F1E3": "#E5EDFF",
    "#31734F": "#3D61C3",
    "#F5EBDD": "#F1ECFF",
    "#986C37": "#6C5BA6",
    "#EBEEE8": "#E7ECF6",
    "#EEF3EB": "#EDF2FF",
    "#347656": "#4968D1",
    "#2D4737": "#2C3C61",
    "#929D94": "#93A1BA",
    "#A6B2A8": "#A4B0C9",
    "#27664E": "#344DA7",
    "#73A187": "#8396D7",
    "#EDF4ED": "#EDF1FF",
    "#286849": "#445FC3",
    "#DDEDDD": "#E0E8FF",
    "#F5F7F2": "#F4F6FC",
    "#7D8F80": "#8795AE",
    "#254636": "#263A68",
    "#EEF0EB": "#E9EDF6",
    "#89968D": "#8E9CB4",
    "#28704D": "#4867D8",
    "#F7F9F5": "#F5F7FD",
    "#E8F0E9": "#E9EEFF",
    "#D5E6D9": "#D8E3FC",
    "#398565": "#4867D8",
    "#65726A": "#687694",
    "#F1F3ED": "#F1F4FC",
    "#8A9890": "#8D9AB5",
    "#FBFCF9": "#FCFDFF",
    "#1F3027": "#233253",
    "#E5E9E2": "#E6ECF6",
    "#8D9A90": "#8E9CB5",
    "#E8EDE5": "#E8EDF7",
    "#F1F5EA": "#F0F3FC",
    "#397456": "#4E65C7",
    "#263A2F": "#263656",
    "#92A095": "#93A2BD",
    "#9BA79F": "#9CAAC3",
    "#C9DBCC": "#CAD7F2",
    "#EAF3EB": "#E8EFFF",
    "#246044": "#435DB9",
    "#DEEDDF": "#DCE6FF",
    "#E9EEE7": "#E9EDF7",
    "#A2AFA5": "#A0AEC8",
    "#FFFF70": "#DDE7FF",
}

ARCHIVOS = [
    Path("src/components/layout/Sidebar.tsx"),
    Path("src/pages/dashboard/Dashboard.tsx"),
    Path("src/components/dashboard/ResumenFinancieroDashboard.tsx"),
]

ARCHIVOS += list(
    Path("src/pages/finanzas").rglob("*.tsx")
) if Path("src/pages/finanzas").exists() else []

ARCHIVOS += list(
    Path("src/components/finanzas").rglob("*.tsx")
) if Path("src/components/finanzas").exists() else []

marca_tiempo = datetime.now().strftime("%Y%m%d_%H%M%S")
total_cambios = 0

for archivo in dict.fromkeys(ARCHIVOS):
    if not archivo.is_file():
        continue

    original = archivo.read_text(encoding="utf-8")
    cambios = 0

    def sustituir(coincidencia):
        global cambios
        color = coincidencia.group(0)
        nuevo = COLORES.get(color.upper())

        if nuevo is not None:
            cambios += 1
            return nuevo

        return color

    nuevo_contenido = re.sub(
        r"#[0-9A-Fa-f]{6}\b",
        sustituir,
        original,
    )

    if cambios == 0:
        print(f"Sin cambios: {archivo}")
        continue

    respaldo = archivo.with_name(
        f"{archivo.name}.{marca_tiempo}.bak"
    )

    respaldo.write_text(original, encoding="utf-8")
    archivo.write_text(nuevo_contenido, encoding="utf-8")

    total_cambios += cambios
    print(f"Actualizado: {archivo} ({cambios} colores)")

print()
print(f"Total de cambios: {total_cambios}")
print("Se conservaron las copias originales.")
