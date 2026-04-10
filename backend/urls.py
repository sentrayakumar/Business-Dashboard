from django.contrib import admin
from django.urls import path
from dashboard_app.views import SalesDataView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/sales-data/', SalesDataView.as_view()),
]