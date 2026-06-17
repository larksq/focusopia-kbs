---
doc_type: source
venue: ICRA 2026
paper_index: 615
---

# 0615. Deformable Cluster Manipulation Via Whole-Arm Policy Learning

## Provenance

- arXiv: http://arxiv.org/abs/2507.17085v2
- PDF: https://arxiv.org/pdf/2507.17085v2
- Authors: Jayadeep Jacob, Wenzheng Zhang, Houston Warren, Paulo Borges, Tirthankar Bandyopadhyay, Fabio Ramos
- Local PDF: not downloaded

## Linked summary

- [[summaries/0615 - Deformable Cluster Manipulation Via Whole-Arm Policy Learning]]

## Concepts

- [[concepts/agnostic-manipulation|Agnostic Manipulation]]
- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]

## Abstract

Manipulating clusters of deformable objects presents a substantial challenge with widespread
applicability, but requires contact-rich whole-arm interactions. A potential solution must address
the limited capacity for realistic model synthesis, high uncertainty in perception, and the lack of
efficient spatial abstractions, among others. We propose a novel framework for learning model-free
policies integrating two modalities: 3D point clouds and proprioceptive touch indicators,
emphasising manipulation with full body contact awareness, going beyond traditional end-effector
modes. Our reinforcement learning framework leverages a distributional state representation, aided
by kernel mean embeddings, to achieve improved training efficiency and real-time inference.
Furthermore, we propose a novel context-agnostic occlusion heuristic to clear deformables from a
target region for exposure tasks. We deploy the framework in a power line clearance scenario and
observe that the agent generates creative strategies leveraging multiple arm links for de-occlusion.
Finally, we perform zero-shot sim-to-real policy transfer, allowing the arm to clear real branches
with unknown occlusion patterns, unseen topology, and uncertain dynamics. Website:
https://sites.google.com/view/dcmwap/

