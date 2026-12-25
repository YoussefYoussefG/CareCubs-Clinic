import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.openapi.utils import get_openapi
from starlette.responses import RedirectResponse
import uvicorn

from database import engine, Base
from routes import auth, user, doctor, patient, appointment, medical_record, reviews, notification
import scheduler

# Create database tables automatically only if using local SQLite (prevents Vercel Supabase crashes)
from database import SQLALCHEMY_DATABASE_URL
if "sqlite" in str(SQLALCHEMY_DATABASE_URL):
    Base.metadata.create_all(bind=engine)

# Initialize FastAPI app with customized Swagger UI parameters
app = FastAPI(
    swagger_ui_parameters={
        "theme": "flattop",
        "dom_id": "#swagger-ui",
        "layout": "BaseLayout",
        "deepLinking": True,
        "showExtensions": True,
        "showCommonExtensions": True,
        "syntaxHighlight": {
            "theme": "obsidian"
        },
    }
)

# Include routers
app.include_router(auth.router)
app.include_router(user.router)
app.include_router(doctor.router)
app.include_router(patient.router)
app.include_router(appointment.router)
app.include_router(medical_record.router)
app.include_router(reviews.router)
app.include_router(notification.router)

# Add CORS middleware
raw_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000")
allowed_origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Custom OpenAPI schema
def custom_openapi():
    if app.openapi_schema:
        return app.openapi_schema
    openapi_schema = get_openapi(
        title="CareCubs Clinic",
        version="1.0.0",
        description="This is the up-to-date documentation for the CareCubs Clinic API.",
        routes=app.routes,
    )
    app.openapi_schema = openapi_schema
    return app.openapi_schema


app.openapi = custom_openapi


# Redirect root to Swagger UI
@app.get("/", include_in_schema=False)
async def root():
    return RedirectResponse(url="/docs")


# Start the scheduler (Disabled for Vercel Serverless environment)
# scheduler.start_scheduler()


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port)
