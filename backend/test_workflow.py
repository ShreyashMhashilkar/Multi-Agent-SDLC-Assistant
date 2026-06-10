from graph.workflow import graph
from langgraph.types import Command


config = {
    "configurable": {
        "thread_id": "project-1"
    }
}

print("\n===== STARTING WORKFLOW =====\n")

result = graph.invoke(
    {
        "requirement": "Build an ecommerce platform"
    },
    config=config
)

print(result)

# ==========================
# BA Approval
# ==========================

approval = input(
    "\nApprove Business Analysis? (yes/no): "
)

result = graph.invoke(
    Command(
        resume=approval.lower() == "yes"
    ),
    config=config
)

print(result)

# ==========================
# Architecture Approval
# ==========================

approval = input(
    "\nApprove Architecture? (yes/no): "
)

result = graph.invoke(
    Command(
        resume=approval.lower() == "yes"
    ),
    config=config
)

print(result)

print("\n===== FINAL OUTPUT =====\n")

print("Business Analysis:")
print(result["business_analysis"])

print("\nArchitecture:")
print(result["architecture"])

print("\nDevelopment Plan:")
print(result["development_plan"])

print("\nTest Cases:")
print(result["test_cases"])

print("\nReview Report:")
print(result["review_report"])