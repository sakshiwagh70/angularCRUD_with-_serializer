from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Student
from .serializers import StudentSerializer
import json

# @api_view(['GET', 'POST'])
# def student_list(request):
#     if request.method == 'GET':
#         students = Student.objects.all()
#         serializer = StudentSerializer(students, many=True)
#         return Response(serializer.data)

#     elif request.method == 'POST':
#         serializer = StudentSerializer(data=request.data)
#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data, status=status.HTTP_201_CREATED)
#         return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
@api_view(['GET', 'POST'])
def student_list(request):
    if request.method == 'GET':
        students = Student.objects.all()
        serializer = StudentSerializer(students, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        print("=" * 50)
        # print("POST request received")
        # print("Content-Type:", request.content_type)
        # print("Request data:", request.data)
        # print("Request body:", request.body)
        
        # Try to parse the raw body for more details
        try:
            if request.body:
                body_data = json.loads(request.body)
                print("Parsed JSON data:", body_data)
        except json.JSONDecodeError as e:
            print("JSON decode error:", e)
        
        serializer = StudentSerializer(data=request.data)
        
        if serializer.is_valid():
            print("Data is valid, saving...")
            serializer.save()
            print("Student saved successfully!")
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        else:
            print("VALIDATION ERRORS:")
            for field, errors in serializer.errors.items():
                print(f"  {field}: {errors}")
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def student_detail(request, pk):
    try:
        student = Student.objects.get(pk=pk)
    except Student.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        serializer = StudentSerializer(student)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = StudentSerializer(student, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        student.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

