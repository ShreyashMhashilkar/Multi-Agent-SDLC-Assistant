from langgraph.graph import StateGraph, END

from models.state import SDLCState

from agents.ba_agent import ba_agent
from agents.architect_agent import architect_agent
from agents.developer_agent import developer_agent
from agents.qa_agent import qa_agent
from agents.reviewer_agent import reviewer_agent

from graph.approval_node import (
    ba_approval_node,
    architect_approval_node
)

from graph.checkpointer import memory


builder = StateGraph(SDLCState)

# ======================
# Nodes
# ======================

builder.add_node(
    "ba_agent",
    ba_agent
)

builder.add_node(
    "ba_approval",
    ba_approval_node
)

builder.add_node(
    "architect_agent",
    architect_agent
)

builder.add_node(
    "architect_approval",
    architect_approval_node
)

builder.add_node(
    "developer_agent",
    developer_agent
)

builder.add_node(
    "qa_agent",
    qa_agent
)

builder.add_node(
    "reviewer_agent",
    reviewer_agent
)

# ======================
# Entry Point
# ======================

builder.set_entry_point(
    "ba_agent"
)

# ======================
# Workflow
# ======================

builder.add_edge(
    "ba_agent",
    "ba_approval"
)

builder.add_edge(
    "ba_approval",
    "architect_agent"
)

builder.add_edge(
    "architect_agent",
    "architect_approval"
)

builder.add_edge(
    "architect_approval",
    "developer_agent"
)

builder.add_edge(
    "developer_agent",
    "qa_agent"
)

builder.add_edge(
    "qa_agent",
    "reviewer_agent"
)

builder.add_edge(
    "reviewer_agent",
    END
)

# ======================
# Compile Graph
# ======================

graph = builder.compile(
    checkpointer=memory
)