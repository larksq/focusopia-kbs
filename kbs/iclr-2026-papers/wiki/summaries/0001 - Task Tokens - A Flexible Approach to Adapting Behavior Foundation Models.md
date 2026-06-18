---
doc_type: short
full_text: sources/0001 - Task Tokens - A Flexible Approach to Adapting Behavior Foundation Models.md
---

# Task Tokens: A Flexible Approach to Adapting Behavior Foundation Models

## Source
- **Paper title:** Task Tokens: A Flexible Approach to Adapting Behavior Foundation Models
- **OpenReview:** https://openreview.net/forum?id=6T3wJQhvc3
- **PDF:** https://openreview.net/pdf/b60b5ad799c0ee8bb4d10ab2e738490a3ced12c4.pdf
- **Venue:** ICLR 2026 Poster
- **Area:** Reinforcement Learning
- **Authors:** Ron Vainshtein, Zohar Rimon, Shie Mannor, Chen Tessler

## TL;DR
Task Tokens adapt [[concepts/behavior-foundation-models]] to specific control tasks by learning a task-specific reinforcement-trained encoder while leaving the base model unchanged.

## Summary
This paper proposes **Task Tokens**, a lightweight method for adapting [[concepts/behavior-foundation-models]] (BFMs) to new tasks in humanoid and robotic control. Instead of fine-tuning the full transformer-based policy, the method learns a **task-specific encoder/tokenizer** that produces tokens used by the existing BFM. The base model stays frozen, which preserves its generalization and makes task adaptation more modular.

The key idea is to separate **task adaptation** from the core behavior model. The learned tokenizer can encode user-defined priors, reward structure, or task-specific objectives into the model's prompting space. This makes the approach compatible with existing prompting modalities and reduces the need for fragile prompt engineering.

## Key ideas
- **Task-specific encoder:** A reinforcement-trained tokenizer maps task information into task tokens.
- **Frozen foundation model:** The original BFM is not modified during adaptation.
- **Modularity:** New tasks can be added by training small task encoders rather than retraining the full policy.
- **Prompt compatibility:** The method works alongside existing goal or prompt conditioning.
- **User priors:** Domain knowledge can be injected through the task encoder instead of only through reward design.

## Findings
- The method reduces trainable parameters per task by up to **125×** compared with standard baselines.
- It converges up to **6× faster** than baseline adaptation approaches.
- It performs well across a range of tasks, including **out-of-distribution** scenarios.
- It retains the flexibility of the underlying BFM while improving task-specific control.

## Why it matters
Task Tokens offer a practical way to adapt large robotic control models without sacrificing their broad behavioral capabilities. The approach is especially useful when task-specific training data or prompt engineering alone is insufficient, and when preserving the base model's generalization is important.

## Related concepts
- [[concepts/behavior-foundation-models]]
- [[concepts/hierarchical-reinforcement-learning]]
- [[concepts/task-conditioned-control]]
- [[concepts/robotics-prompting]]
- [[concepts/task-adaptation]]

## Notes
- The paper focuses on humanoid control and reinforcement-learning-based adaptation.
- The adaptation mechanism is intentionally lightweight, making it suitable for scaling to many tasks.
- The approach can be viewed as a bridge between reward-driven control and prompt-driven conditioning.


## Related Concepts
- [[concepts/prompt-conditioned-robotics]]
