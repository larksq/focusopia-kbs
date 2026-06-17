---
doc_type: source
venue: ICRA 2026
paper_index: 791
---

# 0791. Beyond the Patch: Exploring Vulnerabilities of Visuomotor Policies Via Viewpoint-Consistent 3D Adversarial Object

## Provenance

- arXiv: http://arxiv.org/abs/2603.04913v1
- PDF: https://arxiv.org/pdf/2603.04913v1
- Authors: Chanmi Lee, Minsung Yoon, Woojae Kim, Sebin Lee, Sung-eui Yoon
- Local PDF: not downloaded

## Linked summary

- [[summaries/0791 - Beyond the Patch - Exploring Vulnerabilities of Visuomotor Policies Via Viewpoint-Consistent 3D Adversarial Object]]

## Concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/but-remain|But Remain]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]

## Abstract

Neural network-based visuomotor policies enable robots to perform manipulation tasks but remain
susceptible to perceptual attacks. For example, conventional 2D adversarial patches are effective
under fixed-camera setups, where appearance is relatively consistent; however, their efficacy often
diminishes under dynamic viewpoints from moving cameras, such as wrist-mounted setups, due to
perspective distortions. To proactively investigate potential vulnerabilities beyond 2D patches,
this work proposes a viewpoint-consistent adversarial texture optimization method for 3D objects
through differentiable rendering. As optimization strategies, we employ Expectation over
Transformation (EOT) with a Coarse-to-Fine (C2F) curriculum, exploiting distance-dependent frequency
characteristics to induce textures effective across varying camera-object distances. We further
integrate saliency-guided perturbations to redirect policy attention and design a targeted loss that
persistently drives robots toward adversarial objects. Our comprehensive experiments show that the
proposed method is effective under various environmental conditions, while confirming its black-box
transferability and real-world applicability.

