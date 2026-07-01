from rest_framework import serializers
from .models import User, Project, Task, Comment, ActivityLog, BehaviorRecord
from django.contrib.auth.password_validation import validate_password

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id','username','email','first_name','last_name','role']

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    class Meta:
        model = User
        fields = ['username','email','password','role']
    def create(self, validated_data):
        user = User(username=validated_data['username'], email=validated_data.get('email',''), role=validated_data.get('role','employee'))
        user.set_password(validated_data['password'])
        user.save()
        return user

class ProjectSerializer(serializers.ModelSerializer):
    members = UserSerializer(many=True, read_only=True)
    class Meta:
        model = Project
        fields = '__all__'

class TaskSerializer(serializers.ModelSerializer):
    assignee = UserSerializer(read_only=True)
    class Meta:
        model = Task
        fields = '__all__'

class TaskCreateUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = '__all__'

class CommentSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    class Meta:
        model = Comment
        fields = '__all__'

class ActivityLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = ActivityLog
        fields = '__all__'

class BehaviorSerializer(serializers.ModelSerializer):
    class Meta:
        model = BehaviorRecord
        fields = '__all__'
