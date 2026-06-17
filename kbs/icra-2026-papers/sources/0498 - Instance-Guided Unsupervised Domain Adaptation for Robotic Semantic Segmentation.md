---
doc_type: source
venue: ICRA 2026
paper_index: 498
---

# 0498. Instance-Guided Unsupervised Domain Adaptation for Robotic Semantic Segmentation

## Provenance

- arXiv: http://arxiv.org/abs/2602.01389v2
- PDF: https://arxiv.org/pdf/2602.01389v2
- Authors: Michele Antonazzi, Lorenzo Signorelli, Matteo Luperto, Nicola Basilico
- Local PDF: not downloaded

## Linked summary

- [[summaries/0498 - Instance-Guided Unsupervised Domain Adaptation for Robotic Semantic Segmentation]]

## Concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/long-term|Long Term]]
- [[concepts/multi-view|Multi View]]
- [[concepts/zero-shot|Zero Shot]]

## Abstract

Semantic segmentation networks, which are essential for robotic perception, often suffer from
performance degradation when the visual distribution of the deployment environment differs from that
of the source dataset on which they were trained. Unsupervised Domain Adaptation (UDA) addresses
this challenge by adapting the network to the robot's target environment without external
supervision, leveraging the large amounts of data a robot might naturally collect during long-term
operation. In such settings, UDA methods can exploit multi-view consistency across the environment's
map to fine-tune the model in an unsupervised fashion and mitigate domain shift. However, these
approaches remain sensitive to cross-view instance-level inconsistencies. In this work, we propose a
method that starts from a volumetric 3D map to generate multi-view consistent pseudo-labels. We then
refine these labels using the zero-shot instance segmentation capabilities of a foundation model,
enforcing instance-level coherence. The refined annotations serve as supervision for self-supervised
fine-tuning, enabling the robot to adapt its perception system at deployment time. Experiments on
real-world data demonstrate that our approach consistently improves performance over
state-of-the-art UDA baselines based on multi-view consistency, without requiring any ground-truth
labels in the target domain.

