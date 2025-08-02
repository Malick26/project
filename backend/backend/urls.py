
from django.contrib import admin
from django.urls import path, include
from api_gestionstock import urls as gest_urls
from drf_spectacular.views import SpectacularAPIView, SpectacularRedocView, SpectacularSwaggerView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('djoser.urls')),
    path('api/auth/', include('djoser.urls.jwt')),
    path('api/', include(gest_urls)),
    
  
   path('api/schema/', SpectacularAPIView.as_view(), name='schema'),

    # Swagger UI (interface web interactive)
    path('api/schema/swagger-ui/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),

    # Redoc UI (alternative à Swagger)
    path('api/schema/redoc/', SpectacularRedocView.as_view(url_name='schema'), name='redoc'),

]
