---
doc_type: source
venue: ICRA 2026
paper_index: 89
---

# 0089. SonarSweep: Fusing Sonar and Vision for Robust 3D Reconstruction Via Plane Sweeping

## Provenance

- arXiv: http://arxiv.org/abs/2511.00392v2
- PDF: https://arxiv.org/pdf/2511.00392v2
- Authors: Lingpeng Chen, Jiakun Tang, Apple Pui-Yi Chui, Ziyang Hong, Junfeng Wu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0089 - SonarSweep - Fusing Sonar and Vision for Robust 3D Reconstruction Via Plane Sweeping]]

## Concepts

- [[concepts/environments-remains|Environments Remains]]
- [[concepts/high-fidelity|High Fidelity]]

## Abstract

Accurate 3D reconstruction in visually-degraded underwater environments remains a formidable
challenge. Single-modality approaches are insufficient: vision-based methods fail due to poor
visibility and geometric constraints, while sonar is crippled by inherent elevation ambiguity and
low resolution. Consequently, prior fusion technique relies on heuristics and flawed geometric
assumptions, leading to significant artifacts and an inability to model complex scenes. In this
paper, we introduce SonarSweep, a novel, end-to-end deep learning framework that overcomes these
limitations by adapting the principled plane sweep algorithm for cross-modal fusion between sonar
and visual data. Extensive experiments in both high-fidelity simulation and real-world environments
demonstrate that SonarSweep consistently generates dense and accurate depth maps, significantly
outperforming state-of-the-art methods across challenging conditions, particularly in high
turbidity. To foster further research, we will publicly release our code and a novel dataset
featuring synchronized stereo-camera and sonar data, the first of its kind.

