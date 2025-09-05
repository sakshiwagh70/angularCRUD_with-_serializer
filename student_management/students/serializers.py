from rest_framework import serializers
from .models import Student

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = '__all__'

    birthDate = serializers.DateField(source='birth_date', required=False)
    isActive = serializers.BooleanField(source='is_active', required=False)