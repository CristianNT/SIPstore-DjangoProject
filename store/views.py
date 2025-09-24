from django.shortcuts import render
from .models import PanelSIP, KitConstruccion
# !Integrar de aqui
from django.http import JsonResponse
from django.db.models import Q

def buscar_producto(request):
    query = request.GET.get('q','')
    data = []

    if query:
        # !Busqueda de paneles
        paneles = PanelSIP.objects.filter(
            Q(nombre__incontains = query) | Q(descripcion__incontains = query) 
        )[:5] #!limite de resultados
        
        kits = KitConstruccion.objects.filter(
            Q(nombre__incontains = query) | Q(descripcion__incontains = query) 
        )[:5] #!limite de resultados

        for panel in paneles:
            imagen_url = panel.imagenes.first().imagen.urls if panel.imagenes.first() else ''
            data.append({
                'id': panel.id,
                'nombre': panel.nombre,
                'precio': str(panel.precio_actual),
                'imagen': imagen_url,
                'tipo': 'panel',
                'largo': str(panel.largo),
                'ancho': str(panel.ancho),
                'espesor': str(panel.espesor),
            })

        for kit in kits:
            imagen_url = kit.imagenes.first().imagen.url if kit.imagenes.first() else ''
            data.append({
                'id': kit.id,
                'nombre': kit.nombre,
                'precio': str(kit.precio_actual),
                'imagen': imagen_url,
                'tipo': 'kit',
                'm2': str(kit.m2),
                'dormitorios': kit.dormitorios,
                'banos': kit.banos,
            })
    return JsonResponse({'productos': data})







# ----------------------------------------------

#! Aqui se agregan las views (templates).

def paneles(request):
    paneles = PanelSIP.objects.all()
    context = {
        'paneles': paneles,
        
    }
    return render(request, 'paneles.html',context)

def kits(request):
    kits = KitConstruccion.objects.all()
    context = {
        
        'kits': kits
    }
    return render(request, "kits.html",context)





