---
doc_type: source
venue: CVPR 2026
paper_index: 470
---

# 0470. Repurposing 3D Generative Model for Autoregressive Layout Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Feng_Repurposing_3D_Generative_Model_for_Autoregressive_Layout_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Feng_Repurposing_3D_Generative_Model_for_Autoregressive_Layout_Generation_CVPR_2026_paper.pdf
- Authors: Feng, Haoran, Niu, Yifan, Huang, Zehuan, Sun, Yang-Tian, Guo, Chunchao, Peng, Yuxin, Sheng, Lu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0470 - Repurposing 3D Generative Model for Autoregressive Layout Generation]]

## Concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/diffusion-models|Diffusion Models]]

## Abstract

We introduce LaviGen, a framework that repurposes 3D generative models for 3D layout generation.
Unlike previous methods that infer object layouts from textual descriptions, LaviGen operates
directly in the native 3D space, formulating layout generation as an autoregressive process that
explicitly models geometric relations and physical constraints among objects, producing coherent and
physically plausible 3D scenes. To further enhance this process, we propose an adapted 3D diffusion
model to integrate scene, object, and instruction information and employ a dual-guidance
self-rollout distillation mechanism to improve efficiency and spatial accuracy. Extensive
experiments on the LayoutVLM benchmark show LaviGen achieves superior 3D layout generation
performance, with 19% higher physical plausibility than the state of the art and 65% faster
computation. We will release our code publicly.

