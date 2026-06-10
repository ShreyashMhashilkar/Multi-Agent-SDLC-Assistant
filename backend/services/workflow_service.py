from langgraph.types import Command

from graph.workflow import graph
from database.models import WorkflowRun


class WorkflowService:

    @staticmethod
    def start_workflow(
        requirement,
        thread_id
    ):

        config = {
            "configurable": {
                "thread_id": thread_id
            }
        }

        result = graph.invoke(
            {
                "requirement": requirement
            },
            config=config
        )

        print("START RESULT:")
        print(result)

        return result

    @staticmethod
    def resume_workflow(
        thread_id,
        approved,
        db
    ):

        config = {
            "configurable": {
                "thread_id": thread_id
            }
        }

        result = graph.invoke(
            Command(
                resume=approved
            ),
            config=config
        )

        print("GRAPH RESULT:")
        print(result)

        workflow = db.query(
            WorkflowRun
        ).filter(
            WorkflowRun.thread_id == thread_id
        ).first()

        if not workflow:
            return result

        # Waiting for Architect Approval
        if "__interrupt__" in result:

            workflow.architecture = result.get(
                "architecture"
            )
            

            workflow.status = (
                "WAITING_FOR_ARCHITECT_APPROVAL"
            )

            workflow.current_stage = (
                "Architecture"
            )

            db.commit()

            return result

        # Workflow Completed
        workflow.business_analysis = result.get(
            "business_analysis"
        )

        workflow.architecture = result.get(
            "architecture"
        )

        workflow.development_plan = result.get(
            "development_plan"
        )

        workflow.test_cases = result.get(
            "test_cases"
        )

        workflow.review_report = result.get(
            "review_report"
        )

        workflow.status = "COMPLETED"

        workflow.current_stage = (
            "COMPLETED"
        )

        db.commit()

        return result