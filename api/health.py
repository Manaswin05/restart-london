"""
Health check endpoint for Vercel deployment
"""

import json
import cv2


def handler(request):
    """Health check handler."""
    return {
        'statusCode': 200,
        'headers': {
            'Access-Control-Allow-Origin': '*',
            'Content-Type': 'application/json',
        },
        'body': json.dumps({
            "status": "ok",
            "service": "RESTART Fashion Analyzer",
            "opencv_version": cv2.__version__,
            "mode": "dictionary-based (placeholder for trained model)",
            "platform": "Vercel Serverless"
        })
    }
