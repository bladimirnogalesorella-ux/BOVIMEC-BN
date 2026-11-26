
from django import forms
from django.core.exceptions import ValidationError

from .models import Ganado, Lote


class IngresoGanadoLoteForm(forms.Form):
    """
    Formulario para seleccionar un animal y el lote
    donde será ingresado.
    """

    ganado = forms.ModelChoiceField(
        queryset=Ganado.objects.none(),
        label="Animal",
        empty_label="Seleccione un animal"
    )

    lote_destino = forms.ModelChoiceField(
        queryset=Lote.objects.none(),
        label="Lote de destino",
        empty_label="Seleccione un lote"
    )

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        # Mostrar únicamente animales sin lote y no vendidos
        self.fields["ganado"].queryset = (
            Ganado.objects.filter(
                lote_actual__isnull=True
            )
            .exclude(estado="VENDIDO")
            .select_related("raza")
            .order_by("codigo")
        )

        # Mostrar únicamente lotes activos
        self.fields["lote_destino"].queryset = (
            Lote.objects.filter(
                estado="ACTIVO"
            ).order_by("codigo")
        )

    def clean(self):
        """
        Validar que el animal todavía esté disponible
        para ingresar a un lote.
        """
        cleaned_data = super().clean()

        ganado = cleaned_data.get("ganado")
        lote_destino = cleaned_data.get("lote_destino")

        if ganado and ganado.lote_actual_id is not None:
            raise ValidationError(
                "El animal ya pertenece a un lote."
            )

        if ganado and ganado.estado == "VENDIDO":
            raise ValidationError(
                "No se puede ingresar un animal vendido."
            )

        if lote_destino and lote_destino.estado != "ACTIVO":
            raise ValidationError(
                "El lote de destino debe estar activo."
            )

        return cleaned_data
    
# FORMULARIO PARA TRASLADAR GANADO ENTRE LOTES
class TrasladoGanadoLoteForm(forms.Form):
    """
    Permite seleccionar un animal que pertenece a un lote
    y elegir un lote activo como destino.
    """

    ganado = forms.ModelChoiceField(
        queryset=Ganado.objects.none(),
        label="Animal a trasladar",
        empty_label="Seleccione un animal"
    )

    lote_destino = forms.ModelChoiceField(
        queryset=Lote.objects.none(),
        label="Nuevo lote de destino",
        empty_label="Seleccione un lote"
    )

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        # Mostrar animales que pertenecen a un lote
        # y que no están vendidos.
        self.fields["ganado"].queryset = (
            Ganado.objects.filter(
                lote_actual__isnull=False
            )
            .exclude(estado="VENDIDO")
            .select_related("raza", "lote_actual")
            .order_by("codigo")
        )

        # Mostrar solamente lotes activos.
        self.fields["lote_destino"].queryset = (
            Lote.objects.filter(
                estado="ACTIVO"
            ).order_by("codigo")
        )

    def clean(self):
        """
        Comprueba que el traslado tenga un animal válido
        y que el lote de destino sea diferente del actual.
        """

        cleaned_data = super().clean()

        ganado = cleaned_data.get("ganado")
        lote_destino = cleaned_data.get("lote_destino")

        if ganado and ganado.lote_actual_id is None:
            raise ValidationError(
                "El animal no pertenece a ningún lote. "
                "Primero debe registrarse su ingreso."
            )

        if ganado and ganado.estado == "VENDIDO":
            raise ValidationError(
                "No se puede trasladar un animal vendido."
            )

        if lote_destino and lote_destino.estado != "ACTIVO":
            raise ValidationError(
                "El lote de destino debe estar activo."
            )

        if ganado and lote_destino:
            if ganado.lote_actual_id == lote_destino.pk:
                raise ValidationError(
                    "El animal ya pertenece al lote seleccionado. "
                    "Debe elegir un lote diferente."
                )

        return cleaned_data
    
# FORMULARIO PARA RETIRAR GANADO DE UN LOTE
class SalidaGanadoLoteForm(forms.Form):
    """
    Permite seleccionar un animal que pertenece
    a un lote y registrar el motivo de su salida.
    """

    ganado = forms.ModelChoiceField(
        queryset=Ganado.objects.none(),
        label="Animal a retirar",
        empty_label="Seleccione un animal"
    )

    motivo = forms.CharField(
        label="Motivo de salida",
        max_length=255,
        widget=forms.Textarea(
            attrs={
                "rows": 3,
                "placeholder": "Indique el motivo de salida"
            }
        )
    )

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        # Mostrar animales que pertenecen a un lote
        self.fields["ganado"].queryset = (
            Ganado.objects.filter(
                lote_actual__isnull=False
            )
            .select_related("raza", "lote_actual")
            .order_by("codigo")
        )

    def clean(self):
        """
        Validar que el animal pertenezca a un lote
        y que el motivo de salida sea válido.
        """

        cleaned_data = super().clean()

        ganado = cleaned_data.get("ganado")
        motivo = cleaned_data.get("motivo")

        if ganado and ganado.lote_actual_id is None:
            raise ValidationError(
                "El animal no pertenece a ningún lote."
            )

        if motivo is not None:
            motivo = motivo.strip()

            if not motivo:
                raise ValidationError(
                    "Debe indicar el motivo de salida."
                )

            cleaned_data["motivo"] = motivo

        return cleaned_data


