from langchain_ollama import ChatOllama

llm = ChatOllama(
    model="llama3",
    temperature=0,
    num_predict=150
)


def qa_agent(state):

    prompt = f"""
    You are a Senior QA Engineer.

    Development Plan:

    {state['development_plan']}

    Generate ONLY:

1. 1 Functional Test Cases
2. 1 Edge Cases
3. 1 UAT Scenarios

Keep response under 80 words.
Return concise bullet points only.
    """

    response = llm.invoke(prompt)

    return {
        "test_cases": response.content
    }