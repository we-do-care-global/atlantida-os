"""Real LLM-powered agent execution with tools and memory."""
import os
from typing import Any
from openai import OpenAI  # or anthropic, etc.
from dataclasses import dataclass

# Use your preferred provider (OpenAI shown; swap for Anthropic/Grok)
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

@dataclass
class AgentMemory:
    history: list[dict] = None

    def __post_init__(self):
        self.history = self.history or []

    def add(self, role: str, content: str):
        self.history.append({"role": role, "content": content})
        # Keep last 20 turns
        if len(self.history) > 20:
            self.history = self.history[-20:]

class RealWorker:
    def __init__(self, name: str, domain: str, system_prompt: str, tools: list = None):
        self.name = name
        self.domain = domain
        self.system_prompt = system_prompt
        self.tools = tools or []
        self.memory = AgentMemory()

    def execute(self, request: dict[str, Any]) -> str:
        user_msg = request.get("action", "")
        self.memory.add("user", user_msg)

        messages = [{"role": "system", "content": self.system_prompt}] + self.memory.history

        response = client.chat.completions.create(
            model="gpt-4o-mini",  # or gpt-4o / claude-3-5-sonnet
            messages=messages,
            tools=self.tools if self.tools else None,
            tool_choice="auto" if self.tools else None,
        )
        result = response.choices[0].message.content or ""
        self.memory.add("assistant", result)
        return result

# Example tool
def get_weather(location: str) -> str:
    # Stub — wire real API
    return f"Weather in {location}: sunny, 22°C"

WEATHER_TOOL = {
    "type": "function",
    "function": {
        "name": "get_weather",
        "description": "Get current weather",
        "parameters": {
            "type": "object",
            "properties": {"location": {"type": "string"}},
            "required": ["location"],
        },
    },
}
