# Incredible Academy

A bilingual (Hindi + English) educational platform starter for Incredible Academy.

## Stack
- Python 3.10+
- Django 5.2
- SQLite for local development
- HTML, CSS, JavaScript

## Setup (Windows PowerShell)
```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
Open http://127.0.0.1:8000/

## Notes
- The homepage uses sample/demo content only.
- Upload only resources the academy has permission to publish.
- SQLite is used for the first local milestone; PostgreSQL and production storage are planned for deployment.
