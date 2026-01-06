from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from django.http import JsonResponse


def home(request):
    return JsonResponse({"message": "Welcome"})

urlpatterns = [
    path('', home),  
    path('admin/', admin.site.urls),
    path('api/auth/register/', include('users.urls')),
    path('api/auth/login/', TokenObtainPairView.as_view()),
    path('api/auth/refresh/', TokenRefreshView.as_view()),
    path('api/', include('products.urls')),

]
