---
sources: [summaries/0001 - Task Tokens - A Flexible Approach to Adapting Behavior Foundation Models.md]
brief: Robotics control steered by high-level prompts or task tokens.
---

# Prompt-Conditioned Robotics

## Overview
Prompt-conditioned robotics is an approach to robot control where behavior is guided by high-level prompts, goals, or structured conditioning signals rather than only by end-to-end task-specific policy training. The prompt can represent desired motion, target state, user intent, or other task priors, allowing a general-purpose controller to produce context-sensitive behavior.

This concept is closely related to [[concepts/behavior-foundation-models]], where large transformer-based policies generate actions from rich conditioning inputs. In that setting, prompts provide a flexible interface for adapting behavior without rebuilding the model from scratch.

## Why it matters
Prompt conditioning is valuable because it can:
- reduce the need for full model fine-tuning,
- preserve broad generalization from a pretrained controller,
- make robot behavior easier to steer with human-readable goals,
- combine learned control with user-defined priors or reward structure.

In practice, prompt-conditioned robotics is often used when a single foundation model must support many tasks, environments, or styles of motion.

## Core characteristics
- **High-level conditioning:** Control is influenced by prompts, task descriptors, or goal embeddings.
- **Model reuse:** A pretrained robot policy can be adapted through inputs instead of retraining.
- **Task flexibility:** The same base controller can support multiple behaviors.
- **Human-guided steering:** Prompts can encode preferences or constraints.
- **Compatibility with learned adapters:** Prompting can be combined with lightweight task-specific modules.

## Connection to Task Tokens
The paper [[summaries/0001 - Task Tokens - A Flexible Approach to Adapting Behavior Foundation Models]] is a concrete example of prompt-conditioned robotics. It introduces **Task Tokens**, a reinforcement-trained task encoder that produces tokens for a frozen behavior foundation model.

Key takeaways from that paper include:
- the base [[concepts/behavior-foundation-models]] remains unchanged,
- task-specific information is injected through learned tokens,
- the approach preserves the flexibility of prompt-based conditioning,
- user-defined priors can be incorporated without heavy retraining.

This shows how prompt-conditioned robotics can move beyond manual prompt engineering toward learned, task-aware conditioning layers.

## Related concepts
- [[concepts/behavior-foundation-models]]
- [[concepts/task-adaptation]]
- [[concepts/task-conditioned-control]]
- [[concepts/hierarchical-reinforcement-learning]]
- [[concepts/robotics-prompting]]
- [[summaries/0001 - Task Tokens - A Flexible Approach to Adapting Behavior Foundation Models]]

## Typical use cases
- humanoid locomotion conditioned on target goals,
- manipulation policies guided by task descriptors,
- behavior steering with language or structured prompts,
- adapting foundation policies to new tasks with minimal retraining.

## Summary
Prompt-conditioned robotics combines the generalization of foundation models with the steering power of high-level prompts. It is a practical paradigm for scalable robot control, especially when paired with learned adapters like Task Tokens that make prompt-based adaptation more efficient and task-specific.