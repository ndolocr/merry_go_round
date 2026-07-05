from django.urls import path

from user_management import views

app_name = "users"

urlpatterns = [
    path("", views.view_all, name="view_all"),
    path("create", views.create_user, name="create_user"),
    path("deatisl/view", views.view_user_details, name="view_user_details"),
]