from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from models import UserRegister, UserLogin, TodoCreate, TodoUpdate
from database import users_collection, todos_collection
from auth import hash_password, verify_password, create_token, get_current_user
from datetime import datetime
from bson import ObjectId

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/register")
def register(user: UserRegister):
    if users_collection.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already exists")
    
    hashed_pwd = hash_password(user.password)
    users_collection.insert_one({
        "email": user.email,
        "password": hashed_pwd,
        "created_at": datetime.utcnow()
    })
    return {"message": "User registered successfully"}

@app.post("/login")
def login(user: UserLogin):
    db_user = users_collection.find_one({"email": user.email})
    if not db_user or not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_token({"sub": user.email})
    return {"token": token, "email": user.email}

@app.post("/todos")
def create_todo(todo: TodoCreate, email: str = Depends(get_current_user)):
    new_todo = {
        "title": todo.title,
        "description": todo.description,
        "status": "pending",
        "user_email": email,
        "created_at": datetime.utcnow()
    }
    result = todos_collection.insert_one(new_todo)
    new_todo["_id"] = str(result.inserted_id)
    return new_todo

@app.get("/todos")
def get_todos(email: str = Depends(get_current_user)):
    todos = list(todos_collection.find({"user_email": email}))
    for todo in todos:
        todo["_id"] = str(todo["_id"])
    return todos

@app.put("/todos/{todo_id}")
def update_todo(todo_id: str, todo: TodoUpdate, email: str = Depends(get_current_user)):
    existing_todo = todos_collection.find_one({"_id": ObjectId(todo_id)})
    if not existing_todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    if existing_todo["user_email"] != email:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    update_data = {}
    if todo.title:
        update_data["title"] = todo.title
    if todo.description:
        update_data["description"] = todo.description
    if todo.status:
        update_data["status"] = todo.status
    
    todos_collection.update_one({"_id": ObjectId(todo_id)}, {"$set": update_data})
    return {"message": "Todo updated"}

@app.delete("/todos/{todo_id}")
def delete_todo(todo_id: str, email: str = Depends(get_current_user)):
    existing_todo = todos_collection.find_one({"_id": ObjectId(todo_id)})
    if not existing_todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    if existing_todo["user_email"] != email:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    todos_collection.delete_one({"_id": ObjectId(todo_id)})
    return {"message": "Todo deleted"}

@app.get("/")
def root():
    return {"message": "Todo API Running"}
