from sqlalchemy import Column,Integer,String,Float
from database import Base

class Student(Base):
    __tablename__="Studentnew"

    id = Column(Integer,primary_key=True,index=True)
    sid=Column(Integer,unique=True,index=True)
    name=Column(String(40),nullable=True)
    coursename=Column(String(40))
    html=Column(Integer)
    css=Column(Integer)
    jaavascript=Column(Integer)
    python=Column(Integer)
    react=Column(Integer)
    total=Column(Float(40,2))
    avg=Column(Float(40,2))
    grade=Column(String(40))
    result=Column(String(30))

