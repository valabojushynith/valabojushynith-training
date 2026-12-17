from pydantic import BaseModel

class studentin(BaseModel):

    sid:int
    name:str
    coursename:str
    html:int
    css:int
    jaavascript:int
    python:int
    react:int

class studentout(BaseModel):

    id:int
    sid:int
    name:str
    coursename:str
    html:int
    css:int
    jaavascript:int
    python:int
    react:int
    total:float
    avg:float
    grade:str
    result:str

class Config:
        from_attributes = True

        
    