
from django.urls import path
from . import views
urlpatterns = [
    path('', views.index),
    path('market', views.market),
    path('profile', views.profile),
    path('task', views.task),
]
