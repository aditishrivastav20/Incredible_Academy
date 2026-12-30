from django.shortcuts import render

SUBJECTS = [
    {"name": "Physics", "subtitle": "Understand the laws of nature", "icon": "⚛", "tag": "Primary"},
    {"name": "Chemistry", "subtitle": "Explore matter and reactions", "icon": "🧪", "tag": "Explore"},
    {"name": "Mathematics", "subtitle": "Build problem-solving skills", "icon": "∑", "tag": "Explore"},
    {"name": "Computer Science", "subtitle": "Learn technology and logic", "icon": "⌘", "tag": "Explore"},
]

FEATURES = [
    {"icon": "📚", "title": "Handwritten Notes", "desc": "Chapter-wise notes and study material."},
    {"icon": "∑", "title": "Formula Bank", "desc": "Important formulas for quick revision."},
    {"icon": "💡", "title": "Smart Tricks", "desc": "Shortcuts, concepts and exam tips."},
    {"icon": "✍️", "title": "Practice & Quizzes", "desc": "Test your understanding with practice."},
]

def home(request):
    return render(request, "home.html", {
        "subjects": SUBJECTS,
        "features": FEATURES,
    })
