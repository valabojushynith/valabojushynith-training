from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session

from database import Base,engine, create_engine,sessionmaker,get_db
from schemas import studentin, studentout
import models
import crud
from fastapi.middleware.cors import CORSMiddleware 
# Create Database Tables
models.Base.metadata.create_all(bind=engine)

# Create FastAPI Application
app = FastAPI(
    title="Student CRUD Applocation",
    version="1.0.0"
)

@app.get("/test")
def home():
    return {
        "message": "Welcome To Student CRUD Application"
    }
@app.post("/save",response_model=studentout)
def savestudent(student:studentin,db:Session=Depends(get_db)):
    return crud.insertstudent(student,db)

@app.get("/getOne/{id}",response_model=studentout)
def getOnestudent(id:int,db:Session=Depends(get_db)):
    return crud.getOnestudent(id,db)

@app.get("/getAll",response_model=list[studentout])
def getAll(db:Session=Depends(get_db)):
    return crud.getAll(db)

@app.put("/update/{id}",response_model=studentout)
def updatestudent(id:int,student:studentin,db:Session=Depends(get_db)):
    updatestudent=crud.updatestudent(id,student,db)
    if not updatestudent:

        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )
    return updatestudent

@app.delete("/delete/{id}")
def deletestudent(id:int,db:Session=Depends(get_db)):
    delete=crud.deletestudent(id,db)
    if not delete:
        raise HTTPException(
            status_code=404,
            detail="Student Not Found"
        )
    return{
        "message":"Student Record Deleted Successfully...."
    }


