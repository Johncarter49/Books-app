# backend/app/crud.py
from sqlalchemy.orm import Session
from sqlalchemy import select, and_, func
from datetime import datetime
from typing import Optional, List
from . import models, schemas

def create_book(db: Session, data: schemas.BookCreate) -> models.Book:
    book = models.Book(**data.dict())
    db.add(book)
    db.commit()
    db.refresh(book)
    return book

def get_book(db: Session, book_id: int) -> Optional[models.Book]:
    return db.get(models.Book, book_id)

def update_book(db: Session, book_id: int, data: schemas.BookUpdate) -> Optional[models.Book]:
    book = db.get(models.Book, book_id)
    if not book:
        return None
    for k, v in data.dict(exclude_unset=True).items():
        setattr(book, k, v)
    db.commit()
    db.refresh(book)
    return book

def delete_book(db: Session, book_id: int) -> bool:
    book = db.get(models.Book, book_id)
    if not book:
        return False
    db.delete(book)
    db.commit()
    return True

def list_books(
    db: Session,
    search: Optional[str] = None,
    date_from: Optional[datetime] = None,
    date_to: Optional[datetime] = None,
    offset: int = 0,
    limit: int = 50,
) -> List[models.Book]:
    stmt = select(models.Book)
    conds = []
    if search:
        s = f"%{search.lower()}%"
        conds.append(
            or_(
                func.lower(models.Book.title).like(s),
                func.lower(models.Book.author).like(s),
                func.lower(models.Book.created_by).like(s),
            )
        )
    if date_from:
        conds.append(models.Book.created_at >= date_from)
    if date_to:
        conds.append(models.Book.created_at < date_to)
    if conds:
        from sqlalchemy import and_, or_
        stmt = stmt.where(and_(*conds))
    stmt = stmt.order_by(models.Book.created_at.desc()).offset(offset).limit(limit)
    return db.execute(stmt).scalars().all()
