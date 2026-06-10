from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

import uuid

from schemas.workflow_schema import (
    WorkflowRequest,
    ApprovalRequest
)

from database.dependencies import get_db
from database.models import WorkflowRun

from services.workflow_service import WorkflowService


router = APIRouter(
    prefix="/workflow",
    tags=["Workflow"]
)


@router.post("/start")
def start_workflow(
    request: WorkflowRequest,
    db: Session = Depends(get_db)
):

    thread_id = str(uuid.uuid4())

    result = WorkflowService.start_workflow(
        request.requirement,
        thread_id
    )

    workflow = WorkflowRun(
    thread_id=thread_id,
    requirement=request.requirement,
    status="WAITING_FOR_BA_APPROVAL",
    current_stage="Business Analysis",
    business_analysis=result.get(
        "business_analysis"
    )

)

    db.add(workflow)
    db.commit()

    return {
        "thread_id": thread_id,
        "result": str(result)
    }


@router.post("/resume")
def resume_workflow(
    request: ApprovalRequest,
    db: Session = Depends(get_db)
):

    workflow = db.query(
        WorkflowRun
    ).filter(
        WorkflowRun.thread_id ==
        request.thread_id
    ).first()

    if not workflow:

        return {
            "error": "Workflow not found"
        }

    result = WorkflowService.resume_workflow(
        request.thread_id,
        request.approved,
        db
    )

    return result


@router.get("/status/{thread_id}")
def get_status(
    thread_id: str,
    db: Session = Depends(get_db)
):

    workflow = db.query(
        WorkflowRun
    ).filter(
        WorkflowRun.thread_id ==
        thread_id
    ).first()

    return workflow


@router.get("/result/{thread_id}")
def get_result(
    thread_id: str,
    db: Session = Depends(get_db)
):

    workflow = db.query(
        WorkflowRun
    ).filter(
        WorkflowRun.thread_id ==
        thread_id
    ).first()

    return workflow


@router.get("/runs")
def get_runs(
    db: Session = Depends(get_db)
):

    workflows = db.query(
        WorkflowRun
    ).order_by(
        WorkflowRun.created_at.desc()
    ).all()

    return workflows


@router.get("/stats")
def get_stats(
    db: Session = Depends(get_db)
):

    total = db.query(
        WorkflowRun
    ).count()

    completed = db.query(
        WorkflowRun
    ).filter(
        WorkflowRun.status ==
        "COMPLETED"
    ).count()

    pending = total - completed

    return {
        "total": total,
        "completed": completed,
        "pending": pending
    }