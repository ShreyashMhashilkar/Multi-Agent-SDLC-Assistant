from langchain_ollama import ChatOllama

llm = ChatOllama(
    model="llama3",
    temperature=0,
    num_predict=150
)


def reviewer_agent(state):

    prompt = f"""
    You are a Technical Reviewer.

    Review:

    Business Analysis:
    {state['business_analysis']}

    Architecture:
    {state['architecture']}

    Development Plan:
    {state['development_plan']}

    Test Cases:
    {state['test_cases']}

    Generate ONLY:

1. 1 Risks
2. 1 Missing Requirements
3. 1 Improvement Suggestions

Keep response under 80 words.
Return concise bullet points only.
    """

    response = llm.invoke(prompt)

    return {
        "review_report": response.content
    }