---
doc_type: source
venue: ICRA 2026
paper_index: 25
---

# 0025. Latent Action Diffusion for Cross-Embodiment Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2506.14608v4
- PDF: https://arxiv.org/pdf/2506.14608v4
- Authors: Erik Bauer, Elvis Nava, Robert K. Katzschmann
- Local PDF: not downloaded

## Linked summary

- [[summaries/0025 - Latent Action Diffusion for Cross-Embodiment Manipulation]]

## Concepts

- [[concepts/action-space|Action Space]]
- [[concepts/cross-embodiment|Cross Embodiment]]
- [[concepts/embodiment-gap|Embodiment Gap]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

End-to-end learning is emerging as a powerful paradigm for robotic manipulation, but its
effectiveness is limited by data scarcity and the heterogeneity of action spaces across robot
embodiments. In particular, diverse action spaces across different end-effectors create barriers for
cross-embodiment learning and skill transfer. We address this challenge through diffusion policies
learned in a latent action space that unifies diverse end-effector actions. We first show that we
can learn a semantically aligned latent action space for anthropomorphic robotic hands, a human
hand, and a parallel jaw gripper using encoders trained with a contrastive loss. Second, we show
that by using our proposed latent action space for co-training on manipulation data from different
end-effectors, we can utilize a single policy for multi-robot control and obtain up to 25.3%
improved manipulation success rates, indicating successful skill transfer despite a significant
embodiment gap. Our approach using latent cross-embodiment policies presents a new method to unify
different action spaces across embodiments, enabling efficient multi-robot control and data sharing
across robot setups. This unified representation significantly reduces the need for extensive data
collection for each new robot morphology, accelerates generalization across embodiments, and
ultimately facilitates more scalable and efficient robotic learning.

