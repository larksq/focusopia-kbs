---
doc_type: source
venue: ICRA 2026
paper_index: 459
---

# 0459. Point2Act: Efficient 3D Distillation of Multimodal LLMs for Zero-Shot Context-Aware Grasping

## Provenance

- arXiv: http://arxiv.org/abs/2508.03099v2
- PDF: https://arxiv.org/pdf/2508.03099v2
- Authors: Sang Min Kim, Hyeongjun Heo, Junho Kim, Yonghyeon Lee, Young Min Kim
- Local PDF: not downloaded

## Linked summary

- [[summaries/0459 - Point2Act - Efficient 3D Distillation of Multimodal LLMs for Zero-Shot Context-Aware Grasping]]

## Concepts

- [[concepts/high-dimensional|High Dimensional]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/multi-view|Multi View]]
- [[concepts/zero-shot|Zero Shot]]

## Abstract

We propose Point2Act, which directly retrieves the 3D action point relevant to a contextually
described task, leveraging Multimodal Large Language Models (MLLMs). Foundation models opened the
possibility for generalist robots that can perform a zero-shot task following natural language
descriptions within an unseen environment. While the semantics obtained from large-scale image and
language datasets provide contextual understanding in 2D images, the rich yet nuanced features
deduce blurry 2D regions and struggle to find precise 3D locations for actions. Our proposed 3D
relevancy fields bypass the high-dimensional features and instead efficiently imbue lightweight 2D
point-level guidance tailored to the task-specific action. The multi-view aggregation effectively
compensates for misalignments due to geometric ambiguities, such as occlusion, or semantic
uncertainties inherent in the language descriptions. The output region is highly localized,
reasoning fine-grained 3D spatial context that can directly transfer to an explicit position for
physical action at the on-the-fly reconstruction of the scene. Our full-stack pipeline, which
includes capturing, MLLM querying, 3D reconstruction, and grasp pose extraction, generates spatially
grounded responses in under 20 seconds, facilitating practical manipulation tasks. Project page:
https://sangminkim-99.github.io/point2act/

