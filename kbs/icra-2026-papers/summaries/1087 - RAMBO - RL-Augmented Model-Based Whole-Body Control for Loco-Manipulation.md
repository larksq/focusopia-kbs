---
doc_type: short
full_text: sources/1087 - RAMBO - RL-Augmented Model-Based Whole-Body Control for Loco-Manipulation.md
---

# 1087. RAMBO: RL-Augmented Model-Based Whole-Body Control for Loco-Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** RAMBO: RL-Augmented Model-Based Whole-Body Control for Loco-Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.06662v4
- PDF: https://arxiv.org/pdf/2504.06662v4

## Abstract-backed summary

Loco-manipulation, physical interaction of various objects that is concurrently coordinated with
locomotion, remains a major challenge for legged robots due to the need for both precise
end-effector control and robustness to unmodeled dynamics. While model-based controllers provide
precise planning via online optimization, they are limited by model inaccuracies. In contrast,
learning-based methods offer robustness, but they struggle with precise modulation of interaction
forces. We introduce RAMBO, a hybrid framework that integrates model-based whole-body control within
a feedback policy trained with reinforcement learning. The model-based module generates feedforward
torques by solving a quadratic program, while the policy provides feedback corrective terms to
enhance robustness. We validate our framework on a quadruped robot across a diverse set of
real-world loco-manipulation tasks, such as pushing a shopping cart, balancing a plate, and holding
soft objects, in both quadrupedal and bipedal walking. Our experiments demonstrate that RAMBO
enables precise manipulation capabilities while achieving robust and dynamic locomotion.

## Key concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/whole-body|Whole Body]]

## Source note

- [[sources/1087 - RAMBO - RL-Augmented Model-Based Whole-Body Control for Loco-Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jin Cheng, Dongho Kang, Gabriele Fadini, Guanya Shi, Stelian Coros

