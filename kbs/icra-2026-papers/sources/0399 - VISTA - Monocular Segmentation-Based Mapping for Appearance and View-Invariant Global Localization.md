---
doc_type: source
venue: ICRA 2026
paper_index: 399
---

# 0399. VISTA: Monocular Segmentation-Based Mapping for Appearance and View-Invariant Global Localization

## Provenance

- arXiv: http://arxiv.org/abs/2507.11653v1
- PDF: https://arxiv.org/pdf/2507.11653v1
- Authors: Hannah Shafferman, Annika Thomas, Jouko Kinnari, Michael Ricard, Jose Nino, Jonathan How
- Local PDF: not downloaded

## Linked summary

- [[summaries/0399 - VISTA - Monocular Segmentation-Based Mapping for Appearance and View-Invariant Global Localization]]

## Concepts

- [[concepts/localization-mapping|Localization Mapping]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/simultaneous-localization-mapping|Simultaneous Localization Mapping]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Abstract

Global localization is critical for autonomous navigation, particularly in scenarios where an agent
must localize within a map generated in a different session or by another agent, as agents often
have no prior knowledge about the correlation between reference frames. However, this task remains
challenging in unstructured environments due to appearance changes induced by viewpoint variation,
seasonal changes, spatial aliasing, and occlusions -- known failure modes for traditional place
recognition methods. To address these challenges, we propose VISTA (View-Invariant
Segmentation-Based Tracking for Frame Alignment), a novel open-set, monocular global localization
framework that combines: 1) a front-end, object-based, segmentation and tracking pipeline, followed
by 2) a submap correspondence search, which exploits geometric consistencies between environment
maps to align vehicle reference frames. VISTA enables consistent localization across diverse camera
viewpoints and seasonal changes, without requiring any domain-specific training or finetuning. We
evaluate VISTA on seasonal and oblique-angle aerial datasets, achieving up to a 69% improvement in
recall over baseline methods. Furthermore, we maintain a compact object-based map that is only 0.6%
the size of the most memory-conservative baseline, making our approach capable of real-time
implementation on resource-constrained platforms.

