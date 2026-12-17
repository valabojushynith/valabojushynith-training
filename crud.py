from database import create_engine
from models import Student
from schemas import studentin,studentout
from sqlalchemy.orm import Session

def insertstudent(student:studentin,db:Session):
    total=student.html+student.css+student.jaavascript+student.python+student.react
    avg=total/5
    if avg>=70:
        grade="A"
    elif avg>=60:
        grade="B"
    elif avg>=50:
        grade="C"
    elif avg>=40:
        grade="D"

    if student.html>=35 and student.css>=35 and student.jaavascript>=35 and student.python>=35 and student.react>=35:
        result="PASS"
    else:
        result="FAIL"

    new_student=Student(
    
        sid=student.sid,
        name=student.name,
        coursename=student.coursename,
        html=student.html,
        css=student.css,
        jaavascript=student.jaavascript,
        python=student.python,
        react=student.react,
        total=total,
        avg=avg,
        grade=grade,
        result=result
    )
    db.add(new_student)
    db.commit()
    db.refresh(new_student)
    return new_student

def getOnestudent(id:int,db:Session):
    return db.query(Student).filter(Student.id == id).first()

def getAll(db:Session):
    return db.query(Student).all() 

def updatestudent(id:int,student:studentin,db:Session):
    db_student=db.query(Student).filter(Student.id == id).first()
    if db_student:
        total=student.html+student.css+student.jaavascript+student.python+student.react
        avg=total/5
        if avg>=70:
            grade="A"
        elif avg>=60:
            grade="B"
        elif avg>=50:
            grade="C"
        elif avg>=40:
            grade="D"
        
        if student.html>=35 and student.css>=35 and student.jaavascript>=35 and student.python>=35 and student.react>=35:
            result="PASS"
        else:
            result="FAIL"
        db_student.sid=student.sid
        db_student.name=student.name
        db_student.coursename=student.coursename
        db_student.html=student.html
        db_student.css=student.css
        db_student.jaavascript-student.jaavascript
        db_student.python=student.python
        db_student.react=student.react
        db_student.total=total
        db_student.avg=avg
        db_student.grade=grade
        db_student.result=result

        db.commit()
        db.refresh(db_student)
    return db_student

def deletestudent(id:int,db:Session):
    del_student=db.query(Student).filter(Student.id == id).first()
    if del_student:
        db.delete(del_student)
        db.commit()
        return True
    return False
    
        
