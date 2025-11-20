from django.urls import path
from django.views.generic import RedirectView
from django.contrib.auth import views as auth_views
from . import views
from django.template.loader import render_to_string
from django.http import HttpResponse
from django.contrib.auth.decorators import login_required
from django.conf import settings
import tempfile
from weasyprint import HTML

urlpatterns = [
    ## User Authentication and Profile Management ##
    path('redirect-admin/', RedirectView.as_view(url="/admin"), name="redirect-admin"),
    path('login/', auth_views.LoginView.as_view(
        template_name="user_auth/login.html",
        redirect_authenticated_user=True
    ), name='login'),
    path('userlogin/', views.login_user, name="login-user"),
    path('user-register/', views.registerUser, name="register-user"),
    path('logout/', views.logoutuser, name='logout'),
    path('profile/', views.profile, name='profile'),
    path('update-profile/', views.update_profile, name='update-profile'),
    path('update-password/', views.update_password, name='update-password'),

    ## Application Views ##
    path('', views.home, name='home'),  # Home page
    path('studies-dashboard/', views.studies_dashboard, name='studies_dashboard'),
    path('dashboard/', views.dashboard, name='dashboard'),

    ## Document Management ##
    path('documents/', views.review_document, name='review_document'),
    path("documents/upload/", views.upload_document, name="upload_document"),
    path('documents/delete/<int:doc_id>/', views.delete_document, name='delete_document'),
    path("documents/review/<int:pk>/", views.review_document_submit, name="review_document_submit"),
    path("notifications/", views.get_notifications, name="get_notifications"),
    path("notifications/read/<int:pk>/", views.mark_notification_read, name="mark_notification_read"),
    path('reports/full/', views.full_report_pdf, name='full_report'),
]
