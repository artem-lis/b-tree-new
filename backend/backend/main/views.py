from django.shortcuts import render

# Create your views here.
def index(request):
    pass
    return render(request, 'main/templates/index.html')
def market(request):
    pass
    return render(request, 'main/templates/market.html')
def profile(request):
    pass
    return render(request, 'main/templates/profile.html')
def task(request):
    pass
    return render(request, 'main/templates/task.html')
