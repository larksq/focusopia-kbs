---
sources: [summaries/0001 - Task Tokens - A Flexible Approach to Adapting Behavior Foundation Models.md]
brief: Foundation models for generating robot behaviors from goals or prompts.
---

# Behavior Foundation Models

Behavior foundation models (BFMs) are transformer-based models for robot and agent control that learn broad, reusable behavior policies from large-scale imitation or demonstration data. Instead of training a separate controller for every task, a BFM aims to generate useful actions across many tasks when conditioned on high-level goals, prompts, or context.

## Core idea

A BFM serves as a general-purpose behavior generator. Given a prompt such as a goal state, target position, or task description, it produces a control sequence that should accomplish the behavior. In robotics, this can support human-like motion, multi-modal control, and zero-shot task execution.

BFMs are designed to preserve **generalization** across tasks and environments. Their value is that a single model can represent a wide range of behaviors, reducing the need for task-specific policy training from scratch.

## Key characteristics

- **Transformer-based control:** BFMs often use sequence models to generate actions or latent behavior tokens.
- **Conditioned behavior generation:** They respond to high-level prompts or task context rather than only low-level commands.
- **General-purpose policy backbone:** The same model can support many tasks with minimal additional training.
- **Robotics-oriented flexibility:** BFMs are especially useful in humanoid control and other settings where behaviors are complex and multi-modal.

## Why they matter

BFMs are important because they move robotic control toward foundation-model style reuse. A strong BFM can:

- support multiple tasks with one backbone,
- reduce the need for hand-designed controllers,
- enable zero-shot or few-shot behavior generation,
- and provide a flexible interface for adaptation methods.

## Relationship to Task Tokens

The paper [[summaries/0001 - Task Tokens - A Flexible Approach to Adapting Behavior Foundation Models]] shows how BFMs can be adapted without changing the base model. Its **Task Tokens** method trains a small task-specific encoder that produces tokens for the frozen BFM. This highlights a key property of BFMs: they are reusable backbones that can be extended through lightweight conditioning mechanisms rather than full fine-tuning.

That work also shows that BFMs can remain flexible while being adapted to specific tasks, including out-of-distribution settings, and that preserving the original model can help retain broad generalization.

## Related concepts

- [[concepts/task-adaptation]]
- [[concepts/task-conditioned-control]]
- [[concepts/robotics-prompting]]
- [[concepts/hierarchical-reinforcement-learning]]
- [[summaries/0001 - Task Tokens - A Flexible Approach to Adapting Behavior Foundation Models]]

## Concept summary

BFMs are reusable, prompt-conditioned control models that learn a broad behavior prior for robotics and agentic action. They provide a strong foundation for lightweight adaptation methods such as Task Tokens, which add task-specific conditioning while keeping the underlying model fixed.