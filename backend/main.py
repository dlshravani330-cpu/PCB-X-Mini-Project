
import os
import time
import hmac
import hashlib
import secrets
import base64

from datetime import datetime, timezone

from pymongo import MongoClient
from fastapi import FastAPI, HTTPException, Request, Depends
from fastapi.responses import FileResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware

from report import generate_inspection_report
from virtual_camera import create_virtual_camera_frame


# -----------------------------------
# MongoDB
# -----------------------------------

client = MongoClient("mongodb://127.0.0.1:27017")
db = client["PCBX"]
inspections_collection = db["inspections"]


# -----------------------------------
# Application
# -----------------------------------

app = FastAPI(title="PCB-X")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# -----------------------------------
# Registered Users
# -----------------------------------

REGISTERED_USERS = {
    "Shravani D L": "Shravani D L",
    "Sindhu S": "Sindhu S",
    "Poorvi M": "Poorvi M",
    "Umme Hafsa": "Umme Hafsa",
}

PASSWORD_SALT = b"PCB-X-demo-auth-v1"

PASSWORD_HASH = (
    "d2a75697d7d864c02515772364a2935a"
    "8ac8add43b9ca664c2ab2f738a509629"
)

SESSION_SECRET = os.environ.get(
    "PCBX_SESSION_SECRET",
    secrets.token_urlsafe(48)
).encode("utf-8")

SESSION_COOKIE = "pcbx_session"
SESSION_DURATION = 8 * 60 * 60


# -----------------------------------
# Authentication Functions
# -----------------------------------

def verify_password(password):

    if not isinstance(password, str):
        return False

    supplied_hash = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        PASSWORD_SALT,
        200000
    ).hex()

    return hmac.compare_digest(
        supplied_hash,
        PASSWORD_HASH
    )


def create_session(username):

    expires = int(time.time()) + SESSION_DURATION
    nonce = secrets.token_urlsafe(16)

    payload = f"{username}|{expires}|{nonce}"

    signature = hmac.new(
        SESSION_SECRET,
        payload.encode("utf-8"),
        hashlib.sha256
    ).hexdigest()

    token = base64.urlsafe_b64encode(
        f"{payload}|{signature}".encode("utf-8")
    ).decode("utf-8")

    return token


def get_authenticated_user(request: Request):

    token = request.cookies.get(SESSION_COOKIE)

    if not token:
        raise HTTPException(
            status_code=401,
            detail="Please log in to access this page."
        )

    try:

        decoded = base64.urlsafe_b64decode(
            token
        ).decode("utf-8")

        username, expires, nonce, signature = decoded.split("|")

        payload = f"{username}|{expires}|{nonce}"

        expected_signature = hmac.new(
            SESSION_SECRET,
            payload.encode("utf-8"),
            hashlib.sha256
        ).hexdigest()

        if not hmac.compare_digest(
            signature,
            expected_signature
        ):
            raise ValueError("Invalid signature")

        if int(expires) < int(time.time()):
            raise ValueError("Session expired")

        if username not in REGISTERED_USERS:
            raise ValueError("Unknown user")

        return username

    except Exception:

        raise HTTPException(
            status_code=401,
            detail="Your session is invalid or expired. Please log in again."
        )


# -----------------------------------
# Login
# -----------------------------------

@app.post("/login")
def login(data: dict):

    username = data.get("username")
    password = data.get("password")

    if not isinstance(username, str) or not isinstance(password, str):

        raise HTTPException(
            status_code=400,
            detail="Username and password are required."
        )

    if username not in REGISTERED_USERS or not verify_password(password):

        raise HTTPException(
            status_code=401,
            detail="Invalid username or password."
        )

    token = create_session(username)

    response = JSONResponse({
        "status": "success",
        "message": "Login successful",
        "username": username
    })

    response.set_cookie(
        key=SESSION_COOKIE,
        value=token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=SESSION_DURATION,
        path="/"
    )

    return response


# -----------------------------------
# Current Session
# -----------------------------------

@app.get("/auth/me")
def current_session(
    username: str = Depends(get_authenticated_user)
):

    return {
        "authenticated": True,
        "username": username
    }


# -----------------------------------
# Logout
# -----------------------------------

@app.post("/logout")
def logout():

    response = JSONResponse({
        "status": "success",
        "message": "Logged out successfully"
    })

    response.delete_cookie(
        key=SESSION_COOKIE,
        path="/",
        httponly=True,
        samesite="lax"
    )

    return response


# -----------------------------------
# Public Health Checks
# -----------------------------------

@app.get("/")
def root():

    return {
        "message": "PCB-X backend is running"
    }


@app.get("/health")
def health():

    return {
        "status": "ok",
        "project": "PCB-X"
    }


# -----------------------------------
# Virtual Camera
# -----------------------------------

@app.get("/virtual-camera")
def virtual_camera(
    username: str = Depends(get_authenticated_user)
):

    frame_path = create_virtual_camera_frame()

    return FileResponse(
        frame_path,
        media_type="image/png"
    )


# -----------------------------------
# Save Inspection
# -----------------------------------

@app.post("/save-inspection")
def save_inspection(
    data: dict,
    username: str = Depends(get_authenticated_user)
):

    if not data.get("inspection_id") or data.get("status") not in [
        "PASS", "REVIEW", "FAIL"
    ]:

        raise HTTPException(
            status_code=400,
            detail="Valid inspection ID and status are required."
        )

    inspection_record = dict(data)

    inspection_record["saved_at"] = datetime.now(timezone.utc)
    inspection_record["created_by"] = username

    result = inspections_collection.insert_one(
        inspection_record
    )

    return {
        "status": "success",
        "message": "Inspection saved successfully",
        "id": str(result.inserted_id)
    }


# -----------------------------------
# Latest Inspection
# -----------------------------------

@app.get("/latest-inspection")
def get_latest_inspection(
    username: str = Depends(get_authenticated_user)
):

    record = inspections_collection.find_one(
        {},
        {"_id": 0},
        sort=[
            ("saved_at", -1),
            ("_id", -1)
        ]
    )

    return {
        "status": "success",
        "inspection": record
    }


# -----------------------------------
# Inspection Result
# -----------------------------------

@app.get("/inspection-result")
def inspection_result(
    username: str = Depends(get_authenticated_user)
):

    record = inspections_collection.find_one(
        {},
        {"_id": 0},
        sort=[
            ("saved_at", -1),
            ("_id", -1)
        ]
    )

    if not record:

        raise HTTPException(
            status_code=404,
            detail="No inspection records found."
        )

    return record


# -----------------------------------
# MongoDB Test
# -----------------------------------

@app.get("/mongo-test")
def mongo_test(
    username: str = Depends(get_authenticated_user)
):

    inspections_collection.insert_one({
        "test": "PCB-X MongoDB connection successful",
        "saved_at": datetime.now(timezone.utc),
        "created_by": username
    })

    return {
        "status": "success",
        "message": "Connected to PCBX database"
    }


# -----------------------------------
# Inspection History
# -----------------------------------

@app.get("/inspections")
def get_inspections(
    username: str = Depends(get_authenticated_user)
):

    records = list(
        inspections_collection.find(
            {},
            {"_id": 0}
        ).sort([
            ("saved_at", -1),
            ("_id", -1)
        ])
    )

    return {
        "status": "success",
        "total": len(records),
        "inspections": records
    }


# -----------------------------------
# Analytics
# -----------------------------------

@app.get("/analytics")
def get_analytics(
    username: str = Depends(get_authenticated_user)
):

    records = list(
        inspections_collection.find({})
    )

    valid_records = [
        record for record in records
        if record.get("status") in [
            "PASS", "REVIEW", "FAIL"
        ]
    ]

    total = len(valid_records)

    pass_count = sum(
        1 for record in valid_records
        if record.get("status") == "PASS"
    )

    review_count = sum(
        1 for record in valid_records
        if record.get("status") == "REVIEW"
    )

    fail_count = sum(
        1 for record in valid_records
        if record.get("status") == "FAIL"
    )

    actual_defects = []

    for record in valid_records:

        if record.get("status") not in ["FAIL", "REVIEW"]:
            continue

        details = record.get("defect_details", [])

        if details:

            for defect in details:

                actual_defects.append({
                    **defect,
                    "severity": defect.get(
                        "severity",
                        record.get("severity", "Low")
                    )
                })

        else:

            defect_type = record.get("defect_type", "None")

            if defect_type not in ["None", None, ""]:

                actual_defects.append({
                    "component": record.get("component", "Unknown"),
                    "defect_type": defect_type,
                    "deviation_mm": record.get("deviation_mm", 0),
                    "severity": record.get("severity", "Low")
                })

    severity_distribution = {
        "Low": 0,
        "Medium": 0,
        "High": 0
    }

    for defect in actual_defects:

        severity = defect.get("severity")

        if severity in severity_distribution:
            severity_distribution[severity] += 1

    deviations = [
        float(defect["deviation_mm"])
        for defect in actual_defects
        if isinstance(
            defect.get("deviation_mm"),
            (int, float)
        )
    ]

    average_deviation = (
        round(sum(deviations) / len(deviations), 2)
        if deviations else 0
    )

    component_counts = {}

    for defect in actual_defects:

        component = defect.get("component")

        if component:

            component_counts[component] = (
                component_counts.get(component, 0) + 1
            )

    most_defective_component = (
        max(component_counts, key=component_counts.get)
        if component_counts else "None"
    )

    correction_cycles = sum(
        1 for record in valid_records
        if record.get("inspection_type") == "Re-inspection"
    )

    return {
        "total_inspections": total,
        "pass_count": pass_count,
        "review_count": review_count,
        "fail_count": fail_count,
        "defect_count": len(actual_defects),
        "severity_distribution": severity_distribution,
        "average_deviation": average_deviation,
        "most_defective_component": most_defective_component,
        "correction_cycles": correction_cycles
    }


# -----------------------------------
# Engineering PDF Report
# -----------------------------------

@app.get("/generate-report/{inspection_id}")
def generate_report(
    inspection_id: str,
    username: str = Depends(get_authenticated_user)
):

    record = inspections_collection.find_one(
        {"inspection_id": inspection_id},
        {"_id": 0}
    )

    if not record:

        raise HTTPException(
            status_code=404,
            detail="Inspection record not found"
        )

    all_reinspections = list(
        inspections_collection.find(
            {"inspection_type": "Re-inspection"},
            {"_id": 0}
        )
    )

    def get_timestamp(record_id):

        try:
            return int(str(record_id).split("-")[-1])

        except (ValueError, IndexError):
            return 0

    original_timestamp = get_timestamp(
        inspection_id
    )

    related_records = [
        item for item in all_reinspections
        if get_timestamp(
            item.get("inspection_id", "")
        ) > original_timestamp
    ]

    file_path = generate_inspection_report(
        record,
        related_records
    )

    return FileResponse(
        file_path,
        media_type="application/pdf",
        filename="PCB-X_Inspection_Report.pdf"
    )
