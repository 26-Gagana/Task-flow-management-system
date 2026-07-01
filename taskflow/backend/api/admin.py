from django.contrib import admin
from .models import User, Project, Task, Comment, ActivityLog, BehaviorRecord


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ("username", "email", "role", "is_staff", "is_active")
    list_filter = ("role", "is_staff")
    search_fields = ("username", "email")


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("name", "created_by", "created_at")
    filter_horizontal = ("members",)
    search_fields = ("name", "created_by__username")


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ("title", "project", "assignee", "status", "priority", "due_date", "created_at")
    list_filter = ("status", "priority", "due_date")
    search_fields = ("title", "description", "assignee__username", "project__name")


@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ("task", "author", "short_content", "created_at")
    search_fields = ("content", "author__username", "task__title")

    def short_content(self, obj):
        return obj.content[:50] + ("..." if len(obj.content) > 50 else "")
    short_content.short_description = "Content"


@admin.register(ActivityLog)
class ActivityLogAdmin(admin.ModelAdmin):
    list_display = ("user", "task", "action", "timestamp")
    list_filter = ("action", "timestamp")
    search_fields = ("action", "user__username", "task__title")


@admin.register(BehaviorRecord)
class BehaviorRecordAdmin(admin.ModelAdmin):
    list_display = ("user", "task", "event_type", "duration_seconds", "timestamp")
    list_filter = ("event_type", "timestamp")
    search_fields = ("event_type", "user__username", "task__title")
