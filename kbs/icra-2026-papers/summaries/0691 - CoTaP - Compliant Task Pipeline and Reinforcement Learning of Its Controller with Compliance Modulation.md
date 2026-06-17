---
doc_type: short
full_text: sources/0691 - CoTaP - Compliant Task Pipeline and Reinforcement Learning of Its Controller with Compliance Modulation.md
---

# 0691. CoTaP: Compliant Task Pipeline and Reinforcement Learning of Its Controller with Compliance Modulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** CoTaP: Compliant Task Pipeline and Reinforcement Learning of Its Controller with Compliance Modulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.25443v2
- PDF: https://arxiv.org/pdf/2509.25443v2

## Abstract-backed summary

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

## Key concepts

- [[concepts/environments-remains|Environments Remains]]
- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]

## Source note

- [[sources/0691 - CoTaP - Compliant Task Pipeline and Reinforcement Learning of Its Controller with Compliance Modulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zewen He, Chenyuan Chen, Dilshod Azizov, Yoshihiko Nakamura

