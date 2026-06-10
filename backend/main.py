from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database.db import engine
from database.db import Base

from routes.workflow_routes import router

Base.metadata.create_all(
    bind=engine
)

app = FastAPI(
    title="Multi-Agent SDLC Assistant"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)