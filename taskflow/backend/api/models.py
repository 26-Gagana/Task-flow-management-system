from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ROLE_CHOICES = (
        ('scrum_master','Scrum Master'),
        ('employee','Employee'),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='employee')

class Project(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    members = models.ManyToManyField('User', related_name='projects')
    created_by = models.ForeignKey('User', on_delete=models.SET_NULL, null=True, related_name='created_projects')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self): return self.name

class Task(models.Model):
    STATUS_CHOICES = [
        ('todo','To Do'),
        ('inprogress','In Progress'),
        ('review','Review'),
        ('done','Done'),
    ]
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='tasks')
    assignee = models.ForeignKey('User', on_delete=models.SET_NULL, null=True, related_name='tasks')
    priority = models.IntegerField(default=3)  # 1-high, 3-medium, 5-low
    due_date = models.DateField(null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='todo')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self): return self.title

class Comment(models.Model):
    task = models.ForeignKey(Task, on_delete=models.CASCADE, related_name='comments')
    author = models.ForeignKey('User', on_delete=models.SET_NULL, null=True)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

class ActivityLog(models.Model):
    # stores every action for audit
    user = models.ForeignKey('User', on_delete=models.SET_NULL, null=True)
    task = models.ForeignKey(Task, on_delete=models.CASCADE, related_name='activities', null=True)
    action = models.CharField(max_length=200)
    details = models.JSONField(null=True, blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)

class BehaviorRecord(models.Model):
    # store analytics events from frontend
    user = models.ForeignKey('User', on_delete=models.SET_NULL, null=True)
    task = models.ForeignKey(Task, on_delete=models.SET_NULL, null=True, blank=True)
    event_type = models.CharField(max_length=50)  # e.g., 'open_task','close_task','status_change'
    duration_seconds = models.FloatField(null=True, blank=True)  # optional
    metadata = models.JSONField(null=True, blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)
