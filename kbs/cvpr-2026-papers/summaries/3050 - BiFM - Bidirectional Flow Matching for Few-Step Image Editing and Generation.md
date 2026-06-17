---
doc_type: short
full_text: sources/3050 - BiFM - Bidirectional Flow Matching for Few-Step Image Editing and Generation.md
---

# 3050. BiFM: Bidirectional Flow Matching for Few-Step Image Editing and Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** BiFM: Bidirectional Flow Matching for Few-Step Image Editing and Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dai_BiFM_Bidirectional_Flow_Matching_for_Few-Step_Image_Editing_and_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dai_BiFM_Bidirectional_Flow_Matching_for_Few-Step_Image_Editing_and_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]

## Source note

- [[sources/3050 - BiFM - Bidirectional Flow Matching for Few-Step Image Editing and Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dai, Yasong, Hayder, Zeeshan, Ahmedt-Aristizabal, David, Li, Hongdong

