from . import views
from django.urls import path

from rest_framework.authtoken.views import ObtainAuthToken
urlpatterns = [
    path('registration/',views.registration),
    path('fortakon/',ObtainAuthToken.as_view())
]
