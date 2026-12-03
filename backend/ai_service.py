
import json


def evaluate_answer(
    question: str,
    student_answer: str,
    concepts: list
):
    """
    Provider-independent AI assessment interface.

    A permitted AI provider will be connected here later.
    No scores are generated until a real AI evaluator is connected.
    """

    if not student_answer.strip():
        raise ValueError("Student answer cannot be empty")

    if not concepts:
        raise ValueError("At least one concept is required")

    return {
        "status": "pending_provider",
        "message": "AI provider connection is pending.",
        "question": question,
        "concepts": concepts
    }
