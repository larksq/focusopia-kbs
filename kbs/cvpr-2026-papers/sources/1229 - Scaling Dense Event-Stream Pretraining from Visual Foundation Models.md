---
doc_type: source
venue: CVPR 2026
paper_index: 1229
---

# 1229. Scaling Dense Event-Stream Pretraining from Visual Foundation Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Scaling_Dense_Event-Stream_Pretraining_from_Visual_Foundation_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Scaling_Dense_Event-Stream_Pretraining_from_Visual_Foundation_Models_CVPR_2026_paper.pdf
- Authors: Chen, Zhiwen, Hou, Junhui, Zhu, Zhiyu, Wu, Jinjian, Shi, Guangming
- Local PDF: not downloaded

## Linked summary

- [[summaries/1229 - Scaling Dense Event-Stream Pretraining from Visual Foundation Models]]

## Concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

Learning versatile, fine-grained representations from irregular event streams is pivotal yet
nontrivial, primarily due to the heavy annotation that hinders scalability in dataset size, semantic
richness, and application scope. To mitigate this dilemma, we launch a novel self-supervised
pretraining method that distills visual foundation models (VFMs) to push the boundaries of event
representation at scale. Specifically, we curate an extensive synchronized image-event collection to
amplify cross-modal alignment. Nevertheless, due to inherent mismatches in sparsity and granularity
between image-event domains, existing distillation paradigms are prone to semantic collapse in event
representations, particularly at high resolutions. To bridge this gap, we propose to extend the
alignment objective to semantic structures provided off-the-shelf by VFMs, indicating a broader
receptive field and stronger supervision. The key ingredient of our method is a structure-aware
distillation loss that grounds higher-quality image-event correspondences for alignment, optimizing
dense event representations. Extensive experiments demonstrate that our approach takes a great leap
in downstream benchmarks, significantly surpassing traditional methods and existing pretraining
techniques. This breakthrough manifests in enhanced generalization, superior data efficiency and
elevated transferability. The source code will be available.

