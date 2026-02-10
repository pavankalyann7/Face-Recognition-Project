from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.status import HTTP_400_BAD_REQUEST,HTTP_201_CREATED,HTTP_200_OK
from PIL import Image
import numpy
import face_recognition
from .models import face_offer
from rest_framework.decorators import api_view
from rest_framework.decorators import permission_classes,authentication_classes
from rest_framework.authentication import TokenAuthentication
from rest_framework.permissions import IsAuthenticated
# Create your views here.
@api_view(['POST'])
@authentication_classes([TokenAuthentication]) #
@permission_classes([IsAuthenticated]) #IS
def detailes_inserting(request):
    # URL: /inserting_detailes/inserting/
    name = request.POST.get("name")
    if not name:
        return Response({"error": "name is required"}, status=HTTP_400_BAD_REQUEST)

    if "images" not in request.FILES:
        return Response({"error": "images field is required"}, status=HTTP_400_BAD_REQUEST)

    img_file = request.FILES["images"]

    img_pil = Image.open(img_file)
    img_np = numpy.array(img_pil)

    encodings = face_recognition.face_encodings(img_np)
    if len(encodings) == 0:
        return Response({"error": "face is not recognition"}, status=HTTP_400_BAD_REQUEST)

    encoding = encodings[0]

    obj = face_offer(manager=request.user, name=name)
    obj.save_images(encoding)
    obj.save()

    return Response({"message": "Face encoding saved successfully"}, status=HTTP_200_OK)