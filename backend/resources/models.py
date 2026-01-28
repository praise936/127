from django.db import models
from django.conf import settings

class Resource(models.Model):
    class Type(models.TextChoices):
        PDF = 'pdf', 'PDF'
        VIDEO = 'video', 'Video'
        LINK = 'link', 'Link'
    
    title = models.CharField(max_length=200)
    type = models.CharField(
        max_length=10,
        choices=Type.choices
    )
    file = models.FileField(upload_to='resources/', null=True, blank=True)
    url = models.URLField(null=True, blank=True)
    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True
    )
    uploaded_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.title