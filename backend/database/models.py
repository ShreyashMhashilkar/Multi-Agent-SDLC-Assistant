from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy import DateTime

from datetime import datetime

from database.db import Base


class WorkflowRun(Base):

    __tablename__ = "workflow_runs"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    thread_id = Column(
        String,
        unique=True,
        nullable=False
    )

    requirement = Column(
        Text
    )

    status = Column(
        String
    )

    current_stage = Column(
        String
    )

    business_analysis = Column(
        Text,
        nullable=True
    )

    architecture = Column(
        Text,
        nullable=True
    )

    development_plan = Column(
        Text,
        nullable=True
    )

    test_cases = Column(
        Text,
        nullable=True
    )

    review_report = Column(
        Text,
        nullable=True
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )