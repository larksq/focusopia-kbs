---
doc_type: short
full_text: sources/0795 - Parallel Heuristic Search As Inference for Actor-Critic Reinforcement Learning Models.md
---

# 0795. Parallel Heuristic Search As Inference for Actor-Critic Reinforcement Learning Models

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Parallel Heuristic Search As Inference for Actor-Critic Reinforcement Learning Models
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.25402v1
- PDF: https://arxiv.org/pdf/2509.25402v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/collision-free|Collision Free]]
- [[concepts/contact-rich|Contact Rich]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/have-demonstrated|Have Demonstrated]]

## Source note

- [[sources/0795 - Parallel Heuristic Search As Inference for Actor-Critic Reinforcement Learning Models]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hanlan Yang, Itamar Mishani, Luca Pivetti, Zachary Kingston, Maxim Likhachev

