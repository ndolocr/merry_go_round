from datetime import datetime

from django.shortcuts import render

# Create your views here.
def dashboard(request):
    
    context = {
        "year": datetime.now().year
    }

    return render(request,"dashboard/dashboard.html", context)