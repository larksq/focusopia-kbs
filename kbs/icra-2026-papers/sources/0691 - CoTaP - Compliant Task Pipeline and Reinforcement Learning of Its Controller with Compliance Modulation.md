---
doc_type: source
venue: ICRA 2026
paper_index: 691
---

# 0691. CoTaP: Compliant Task Pipeline and Reinforcement Learning of Its Controller with Compliance Modulation

## Provenance

- arXiv: http://arxiv.org/abs/2509.25443v2
- PDF: https://arxiv.org/pdf/2509.25443v2
- Authors: Zewen He, Chenyuan Chen, Dilshod Azizov, Yoshihiko Nakamura
- Local PDF: not downloaded

## Linked summary

- [[summaries/0691 - CoTaP - Compliant Task Pipeline and Reinforcement Learning of Its Controller with Compliance Modulation]]

## Concepts

- [[concepts/environments-remains|Environments Remains]]
- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]

## Abstract

Humanoid whole-body locomotion control is a critical approach for humanoid robots to leverage their
inherent advantages. Learning-based control methods derived from retargeted human motion data
provide an effective means of addressing this issue. However, because most current human datasets
lack measured force data, and learning-based robot control is largely position-based, achieving
appropriate compliance during interaction with real environments remains challenging. This paper
presents Compliant Task Pipeline (CoTaP): a pipeline that leverages compliance information in the
learning-based structure of humanoid robots. A two-stage dual-agent reinforcement learning framework
combined with model-based compliance control for humanoid robots is proposed. In the training
process, first a base policy with a position-based controller is trained; then in the distillation,
the upper-body policy is combined with model-based compliance control, and the lower-body agent is
guided by the base policy. In the upper-body control, adjustable task-space compliance can be
specified and integrated with other controllers through compliance modulation on the symmetric
positive definite (SPD) manifold, ensuring system stability. We validated the feasibility of the
proposed strategy in simulation, primarily comparing the responses to external disturbances under
different compliance settings.

