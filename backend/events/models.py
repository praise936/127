from django.db import models

class Event(models.Model):
    class Mode(models.TextChoices):
        ONLINE = 'online', 'Online'
        PHYSICAL = 'physical', 'Physical'
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    date = models.DateTimeField()
    mode = models.CharField(
        max_length=10,
        choices=Mode.choices
    )
    registration_deadline = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.title