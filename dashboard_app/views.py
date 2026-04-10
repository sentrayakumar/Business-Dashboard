from rest_framework.views import APIView
from rest_framework.response import Response

class SalesDataView(APIView):
    def get(self, request):
        data = {
            "labels": ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            "sales": [12000, 19000, 15000, 25000, 22000, 30000],
            "profit": [3000, 5000, 4000, 8000, 6500, 10000]
        }
        return Response(data)