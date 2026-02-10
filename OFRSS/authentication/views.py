from django.shortcuts import render
from rest_framework.urls import views
from rest_framework.views import View
from .serilaizer import security
from rest_framework.authtoken.models import Token
from rest_framework.response import Response
from rest_framework.status import HTTP_200_OK,HTTP_400_BAD_REQUEST
from rest_framework.decorators import api_view
from django.views.decorators.csrf import csrf_exempt  #
# Create your views here.

@api_view(['GET', 'POST'])
def registration(request):
    if request.method == 'GET':
        return Response(data='hi')
    if request.method == 'POST':
        a = security(data = request.data)
        if a.is_valid():
                b = a.save()
                b.set_password(a.validated_data['password'])
                b.save() #done
                c = Token.objects.create(user = b)
                data = {
                    'username':b.username,
                    'password':c.key
                }
                return Response(data = data,status=HTTP_200_OK)
        else:return Response(data=a.errors,status=HTTP_400_BAD_REQUEST)