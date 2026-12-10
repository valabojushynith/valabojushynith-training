from fastapi import FastAPI
app = FastAPI(title = "My FastAPI Application",
              description="This is a sample FastAPI Application",
              version="1.0.0")
@app.get("/test")
def home():
    return {
        'message' : "Welcome to my FastAPI Application"
    }
@app.get("/addition")
def add(x : int, y : int):
    addition = x + y
    return {
        f"The sum of X + Y is = {addition}"
    }