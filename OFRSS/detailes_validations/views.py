from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.status import HTTP_400_BAD_REQUEST,HTTP_200_OK
from PIL import Image
import numpy
import face_recognition
from inserting_detailes.models import face_offer
from rest_framework.decorators import api_view
from rest_framework.decorators import permission_classes,authentication_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.authentication import TokenAuthentication
# Create your views here.
@api_view(['POST'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def detailes_validation(request):
    # URL: /inserting_detailes/detailes_validation/
    if "photo" not in request.FILES:
        return Response({"error": "photo field is required"}, status=HTTP_400_BAD_REQUEST)

    a = request.FILES['photo']
    b = Image.open(a)
    c = numpy.array(b)
    d = face_recognition.face_encodings(c)

    # if no face
    if len(d) == 0:
        return Response(data='Face is not Recognition', status=HTTP_400_BAD_REQUEST)

    e = d[0]

    employees = face_offer.objects.filter(manager=request.user)

    for i in employees:
        j = i.get_images()
        matching = face_recognition.compare_faces([j], e)
        if matching[0]:
            return Response(data='W E L C O M E', status=HTTP_200_OK)

    return Response(data='your face is not matching to the office', status=HTTP_400_BAD_REQUEST)