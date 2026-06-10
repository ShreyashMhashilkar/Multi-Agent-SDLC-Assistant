from langchain_ollama import ChatOllama

llm = ChatOllama(
    model="llama3",
    temperature=0,
    num_predict=150
)


def developer_agent(state):

    prompt = f"""
    You are a Senior Software Developer.

    Architecture:

    {state['architecture']}

   Generate ONLY:

1. 1 Backend Tasks
2. 1 Frontend Tasks
3. 1 Implementation Steps

Keep response under 80 words.
Return concise bullet points only.
    """

    response = llm.invoke(prompt)

    return {
        "development_plan": response.content
    }