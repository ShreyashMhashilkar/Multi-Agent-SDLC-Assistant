from langchain_ollama import ChatOllama


llm = ChatOllama(
    model="llama3",
    temperature=0,
    num_predict=150
)


def ba_agent(state):

    prompt = f"""
    You are a Senior Business Analyst.

    Requirement:
    {state["requirement"]}

    Generate ONLY:

1. 1 Functional Requirements
2. 1 User Stories
3. 1 Acceptance Criteria

Keep response under 80 words.
Return concise bullet points only.
    """

    response = llm.invoke(prompt)

    return {
        "business_analysis": response.content
    }