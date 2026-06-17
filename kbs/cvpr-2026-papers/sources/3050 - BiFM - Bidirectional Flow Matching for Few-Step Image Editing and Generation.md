---
doc_type: source
venue: CVPR 2026
paper_index: 3050
---

# 3050. BiFM: Bidirectional Flow Matching for Few-Step Image Editing and Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dai_BiFM_Bidirectional_Flow_Matching_for_Few-Step_Image_Editing_and_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dai_BiFM_Bidirectional_Flow_Matching_for_Few-Step_Image_Editing_and_Generation_CVPR_2026_paper.pdf
- Authors: Dai, Yasong, Hayder, Zeeshan, Ahmedt-Aristizabal, David, Li, Hongdong
- Local PDF: not downloaded

## Linked summary

- [[summaries/3050 - BiFM - Bidirectional Flow Matching for Few-Step Image Editing and Generation]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]

## Abstract

Recent diffusion and flow matching models have demonstrated strong capabilities in image generation
and editing by progressively removing noise through iterative sampling. While this enables flexible
inversion for semantic-preserving edits, few-step sampling regimes suffer from poor forward process
approximation, leading to degraded editing quality. Existing few-step inversion methods often rely
on pretrained generators and auxiliary modules, limiting scalability and generalization across
different architectures.To address these limitations, we propose BiFM (Bidirectional Flow Matching),
a unified framework that jointly learns generation and inversion within a single model. BiFM
directly estimates average velocity fields in both "image \to noise" and "noise \to image"
directions, constrained by a shared instantaneous velocity field derived from either predefined
schedules or pretrained multi-step diffusion models. Additionally, BiFM introduces a novel training
strategy using continuous time-interval supervision, stabilized by a bidirectional consistency
objective and a lightweight time-interval embedding. This bidirectional formulation also enables
one-step inversion and can integrate seamlessly into popular diffusion and flow matching
backbones.Across diverse image editing and generation tasks, BiFM consistently outperforms existing
few-step approaches, achieving superior performance and editability. Our code and models will be
released upon acceptance.

