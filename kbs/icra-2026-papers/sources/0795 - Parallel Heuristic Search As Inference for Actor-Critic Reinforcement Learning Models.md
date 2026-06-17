---
doc_type: source
venue: ICRA 2026
paper_index: 795
---

# 0795. Parallel Heuristic Search As Inference for Actor-Critic Reinforcement Learning Models

## Provenance

- arXiv: http://arxiv.org/abs/2509.25402v1
- PDF: https://arxiv.org/pdf/2509.25402v1
- Authors: Hanlan Yang, Itamar Mishani, Luca Pivetti, Zachary Kingston, Maxim Likhachev
- Local PDF: not downloaded

## Linked summary

- [[summaries/0795 - Parallel Heuristic Search As Inference for Actor-Critic Reinforcement Learning Models]]

## Concepts

- [[concepts/collision-free|Collision Free]]
- [[concepts/contact-rich|Contact Rich]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/have-demonstrated|Have Demonstrated]]

## Abstract

Actor-Critic models are a class of model-free deep reinforcement learning (RL) algorithms that have
demonstrated effectiveness across various robot learning tasks. While considerable research has
focused on improving training stability and data sampling efficiency, most deployment strategies
have remained relatively simplistic, typically relying on direct actor policy rollouts. In contrast,
we propose \pachs{} (\textit{P}arallel \textit{A}ctor-\textit{C}ritic \textit{H}euristic
\textit{S}earch), an efficient parallel best-first search algorithm for inference that leverages
both components of the actor-critic architecture: the actor network generates actions, while the
critic network provides cost-to-go estimates to guide the search. Two levels of parallelism are
employed within the search -- actions and cost-to-go estimates are generated in batches by the actor
and critic networks respectively, and graph expansion is distributed across multiple threads. We
demonstrate the effectiveness of our approach in robotic manipulation tasks, including
collision-free motion planning and contact-rich interactions such as non-prehensile pushing. Visit
p-achs.github.io for demonstrations and examples.

