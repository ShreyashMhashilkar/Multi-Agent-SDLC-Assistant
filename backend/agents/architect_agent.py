from langchain_ollama import ChatOllama


llm = ChatOllama(
    model="llama3",
    temperature=0,
    num_predict=150
)


def architect_agent(state):

    prompt = f"""
    You are a Software Architect.

    Business Analysis:

    {state["business_analysis"]}

   Generate ONLY:

1. 1 Architecture Components
2. 1 Database Tables
3. 1 API Endpoints

Keep response under 80 words.
Return concise bullet points only.
    """

    response = llm.invoke(prompt)

    return {
        "architecture": response.content
    }