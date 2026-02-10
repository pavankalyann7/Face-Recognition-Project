    
from django.db import models
from django.contrib.auth.models import User
import json
import numpy

class face_offer(models.Model):
    manager = models.ForeignKey(User, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)

    # We store face encoding as JSON text
    images = models.TextField()

    def save_images(self, encoding_array):
        """
        Saves a NumPy encoding array as JSON.
        """
        self.images = json.dumps(encoding_array.tolist())

    def get_images(self):
        """
        Converts stored JSON back to NumPy array.
        """
        return numpy.array(json.loads(self.images))

    def __str__(self):
        return f"{self.manager.username} - {self.name}"
