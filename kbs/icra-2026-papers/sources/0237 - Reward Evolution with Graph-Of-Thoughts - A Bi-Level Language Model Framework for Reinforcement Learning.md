---
doc_type: source
venue: ICRA 2026
paper_index: 237
---

# 0237. Reward Evolution with Graph-Of-Thoughts: A Bi-Level Language Model Framework for Reinforcement Learning

## Provenance

- arXiv: http://arxiv.org/abs/2509.16136v5
- PDF: https://arxiv.org/pdf/2509.16136v5
- Authors: Changwei Yao, Xinzi Liu, Chen Li, Marios Savvides
- Local PDF: not downloaded

## Linked summary

- [[summaries/0237 - Reward Evolution with Graph-Of-Thoughts - A Bi-Level Language Model Framework for Reinforcement Learning]]

## Concepts

- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/recent-advances|Recent Advances]]

## Abstract

Designing effective reward functions remains a major challenge in reinforcement learning (RL), often
requiring considerable human expertise and iterative refinement. Recent advances leverage Large
Language Models (LLMs) for automated reward design, but these approaches are limited by
hallucinations, reliance on human feedback, and challenges with handling complex, multi-step tasks.
In this work, we introduce Reward Evolution with Graph-of-Thoughts (RE-GoT), a novel bi-level
framework that enhances LLMs with structured graph-based reasoning and integrates Visual Language
Models (VLMs) for automated rollout evaluation. RE-GoT first decomposes tasks into text-attributed
graphs, enabling comprehensive analysis and reward function generation, and then iteratively refines
rewards using visual feedback from VLMs without human intervention. Extensive experiments on 10
RoboGen and 4 ManiSkill2 tasks demonstrate that RE-GoT consistently outperforms existing LLM-based
baselines. On RoboGen, our method improves average task success rates by 32.25%, with notable gains
on complex multi-step tasks. On ManiSkill2, RE-GoT achieves an average success rate of 93.73% across
four diverse manipulation tasks, significantly surpassing prior LLM-based approaches and even
exceeding expert-designed rewards. Our results indicate that combining LLMs and VLMs with
graph-of-thoughts reasoning provides a scalable and effective solution for autonomous reward
evolution in RL.

