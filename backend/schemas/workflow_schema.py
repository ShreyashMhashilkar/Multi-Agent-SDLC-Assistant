from pydantic import BaseModel


class WorkflowRequest(BaseModel):

    requirement: str


class ApprovalRequest(BaseModel):

    thread_id: str

    approved: bool