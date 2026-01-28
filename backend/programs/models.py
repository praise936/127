from django.db import models

class Program(models.Model):
    class Category(models.TextChoices):
        SOFTWARE = 'software', 'Software'
        WORKSHOP = 'workshop', 'Workshop'
        PROJECT = 'project', 'Project'
    
    class Level(models.TextChoices):
        BEGINNER = 'beginner', 'Beginner'
        INTERMEDIATE = 'intermediate', 'Intermediate'
        ADVANCED = 'advanced', 'Advanced'
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(
        max_length=20,
        choices=Category.choices
    )
    level = models.CharField(
        max_length=20,
        choices=Level.choices
    )
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.title