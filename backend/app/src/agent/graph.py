from dotenv import load_dotenv
from langchain.agents import create_agent
from langchain_core.tools import tool
from langchain_openai import ChatOpenAI

load_dotenv()

model = ChatOpenAI(
    model = "gpt-5.4",
    temperature=0.3,
)

@tool
def add(x: float, y: float) -> float:
    """Add two numbers together e.g., x + y"""
    return x + y

@tool
def subtract(x: float, y: float) -> float:
    """Subtract two numbers e.g., x - y"""
    return x - y

@tool
def multiply(x: float, y: float) -> float:
    """Multiply two numbers e.g., x * y"""
    return x * y

@tool
def divide(x: float, y: float) -> float:
    """Divide two numbers e.g., x / y"""
    if y == 0:
        raise ValueError("Cannot divide by zero")
    return x / y

calculator_agent = create_agent(
    model,
    tools=[add, subtract, multiply, divide],
    system_prompt="You are an Agent that can solve mathematical problems using basic arithmetic operations."
)

@tool("Calculator-Agent")
def calculate(request: str) -> str:
    """ Calculate mathematical problems using natural language

    Use this when the user wants to perform basic arithmetic operations.

    Input: A natural language request to perform arithmetic operations. (e.g., 'What is 2 plus 2?')
    """
    result = calculator_agent.invoke({
        "messages": [{"role": "user", "content": request}]
    })
    return result["messages"][-1].text

graph = create_agent(
    model,
    tools=[calculate],
    system_prompt="You are an helpful assistant."
)

