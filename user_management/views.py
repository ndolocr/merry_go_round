from django.shortcuts import render

# Create your views here.

def view_all(request):
    return render(request, 'user_management/view_all.html')

def create_user(request):
    return render(request, 'user_management/create_user.html')

def view_user_details(request):
    return render(request, 'user_management/view_user_details.html')