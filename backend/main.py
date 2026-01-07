from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

class Item(BaseModel):
    id: int
    name: str

db = [{"id": 1, "name": "Learn Docker"}, {"id": 2, "name": "Build React App"}]

@app.get("/items", response_model=List[Item])
def get_items():
    return db

@app.post("/items")
def create_item(item: Item):
    db.append(item.dict())
    return item

@app.delete("/items/{item_id}")
def delete_item(item_id: int):
    global db
    db = [item for item in db if item["id"] != item_id]
    return {"message": "Deleted"}