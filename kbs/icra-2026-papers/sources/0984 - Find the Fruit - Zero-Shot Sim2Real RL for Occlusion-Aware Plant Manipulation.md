---
doc_type: source
venue: ICRA 2026
paper_index: 984
---

# 0984. Find the Fruit: Zero-Shot Sim2Real RL for Occlusion-Aware Plant Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2505.16547v3
- PDF: https://arxiv.org/pdf/2505.16547v3
- Authors: Nitesh Subedi, Hsin-Jung Yang, Devesh K. Jha, Soumik Sarkar
- Local PDF: not downloaded

## Linked summary

- [[summaries/0984 - Find the Fruit - Zero-Shot Sim2Real RL for Occlusion-Aware Plant Manipulation]]

## Concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/manipulation-this|Manipulation This]]
- [[concepts/zero-shot|Zero Shot]]

## Abstract

Autonomous harvesting in the open presents a complex manipulation problem. In most scenarios, an
autonomous system has to deal with significant occlusion and require interaction in the presence of
large structural uncertainties (every plant is different). Perceptual and modeling uncertainty make
design of reliable manipulation controllers for harvesting challenging, resulting in poor
performance during deployment. We present a sim2real reinforcement learning (RL) framework for
occlusion-aware plant manipulation, where a policy is learned entirely in simulation to reposition
stems and leaves to reveal target fruit(s). In our proposed approach, we decouple high-level
kinematic planning from low-level compliant control which simplifies the sim2real transfer. This
decomposition allows the learned policy to generalize across multiple plants with different
stiffness and morphology. In experiments with multiple real-world plant setups, our system achieves
up to 86.7% success in exposing target fruits, demonstrating robustness to occlusion variation and
structural uncertainty.

