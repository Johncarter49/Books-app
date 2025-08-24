# backend/app/seed.py
from sqlalchemy.orm import Session
from .models import Book

DEFAULT_DATA = [
    {"title": "Der Zauberberg", "author": "Thomas Mann", "created_by": "admin"},
    {"title": "Faust", "author": "Johann Wolfgang von Goethe", "created_by": "admin"},
    {"title": "Die Verwandlung", "author": "Franz Kafka", "created_by": "admin"},
    {"title": "Das Parfum", "author": "Patrick Süskind", "created_by": "admin"},
]

def seed_if_empty(db: Session):
    count = db.query(Book).count()
    if count == 0:
        for row in DEFAULT_DATA:
            db.add(Book(**row))
        db.commit()
