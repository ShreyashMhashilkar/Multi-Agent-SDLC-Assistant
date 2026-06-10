from langgraph.types import interrupt


def ba_approval_node(state):

    approval = interrupt(
        {
            "stage": "Business Analysis",
            "message": "Approve Business Analysis Output?",
            "output": state["business_analysis"]
        }
    )

    return {
        "ba_approved": approval
    }


def architect_approval_node(state):

    approval = interrupt(
        {
            "stage": "Architecture",
            "message": "Approve Architecture Output?",
            "output": state["architecture"]
        }
    )

    return {
        "architect_approved": approval
    }