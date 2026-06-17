---
doc_type: source
venue: CVPR 2026
paper_index: 583
---

# 0583. AURA: Multi-modal Shared Autonomy for Urban Navigation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_AURA_Multi-modal_Shared_Autonomy_for_Urban_Navigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_AURA_Multi-modal_Shared_Autonomy_for_Urban_Navigation_CVPR_2026_paper.pdf
- Authors: Ma, Yukai, He, Honglin, Song, Selina, Wu, Wayne, Zhou, Bolei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0583 - AURA - Multi-modal Shared Autonomy for Urban Navigation]]

## Concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Long-horizon navigation in complex urban environments relies heavily on continuous human operation,
which leads to fatigue, reduced efficiency, and safety concerns. Shared autonomy, where a
Vision-Language AI agent and a human operator collaborate on maneuvering the mobile machine,
presents a promising solution to address these issues. However, existing shared autonomy methods
often require humans and AI to operate within the same action space, leading to high cognitive
overhead. We present Assistive Urban Robot Autonomy (AURA), a new multi-modal framework that
decomposes urban navigation into high-level human instruction and low-level AI control. AURA
incorporates a Spatial-Aware Instruction Encoder to align various human instructions with visual and
spatial context. To facilitate training, we construct MM-CoS, a large-scale dataset comprising
teleoperation and vision-language descriptions. Experiments in simulation and the real world
demonstrate that AURA effectively follows human instructions, reduces manual operation effort, and
improves navigation stability, while enabling online adaptation. Moreover, under similar takeover
conditions, our shared autonomy framework reduces the frequency of takeovers by more than 44%. Demo
video and more detail are provided in the project page.

