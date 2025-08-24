# backend/app/main.py
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from datetime import datetime
from .database import Base, engine, get_db
from . import schemas, models, crud
from sqlalchemy.orm import Session
from .seed import seed_if_empty

app = FastAPI(title="Books API", version="1.0")

# Geliştirme sırasında CORS rahat olsun:
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_credentials=True,
    allow_methods=["*"], allow_headers=["*"],
)

# Tabloyu oluştur + seed
@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)
    with next(get_db()) as db:
        seed_if_empty(db)

@app.get("/api/health")
def health():
    return {"status": "ok"}

@app.get("/api/books", response_model=List[schemas.BookOut])
def api_list_books(
    search: Optional[str] = None,
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
    offset: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db),
):
    df = datetime.fromisoformat(date_from) if date_from else None
    dt = datetime.fromisoformat(date_to) if date_to else None
    items = crud.list_books(db, search=search, date_from=df, date_to=dt, offset=offset, limit=limit)
    return items

@app.get("/api/books/{book_id}", response_model=schemas.BookOut)
def api_get_book(book_id: int, db: Session = Depends(get_db)):
    book = crud.get_book(db, book_id)
    if not book:
        raise HTTPException(404, "Book not found")
    return book

@app.post("/api/books", response_model=schemas.BookOut, status_code=201)
def api_create_book(data: schemas.BookCreate, db: Session = Depends(get_db)):
    return crud.create_book(db, data)

@app.put("/api/books/{book_id}", response_model=schemas.BookOut)
def api_update_book(book_id: int, data: schemas.BookUpdate, db: Session = Depends(get_db)):
    book = crud.update_book(db, book_id, data)
    if not book:
        raise HTTPException(404, "Book not found")
    return book

@app.delete("/api/books/{book_id}", status_code=204)
def api_delete_book(book_id: int, db: Session = Depends(get_db)):
    ok = crud.delete_book(db, book_id)
    if not ok:
        raise HTTPException(404, "Book not found")
    return
