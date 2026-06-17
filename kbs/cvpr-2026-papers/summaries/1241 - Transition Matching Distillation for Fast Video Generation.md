---
doc_type: short
full_text: sources/1241 - Transition Matching Distillation for Fast Video Generation.md
---

# 1241. Transition Matching Distillation for Fast Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Transition Matching Distillation for Fast Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nie_Transition_Matching_Distillation_for_Fast_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nie_Transition_Matching_Distillation_for_Fast_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Large video diffusion and flow models have achieved remarkable success in high-quality video
generation, but their use in real-time interactive applications remains limited due to their
inefficient multi-step sampling process. In this work, we present Transition Matching Distillation
(TMD), a novel framework for distilling video diffusion models into efficient few-step generators.
The central idea of TMD is to match the multi-step denoising trajectory of a diffusion model with a
few-step probability transition process, where each transition is modeled as a lightweight
conditional flow. To enable efficient distillation, we decompose the original diffusion backbone
into two components: (1) a main backbone, comprising the majority of early layers, that extracts
semantic representations at each outer transition step; and (2) a flow head, consisting of the last
few layers, that leverages these representations to perform multiple inner flow updates. Given a
pretrained video flow model, we first introduce a flow head to the model, and adapt it into a
conditional flow map. We then apply distribution matching distillation to the student model with
flow head rollout in each transition step. Extensive experiments on distilling Wan2.1 1.3B and 14B
text-to-video models demonstrate that TMD provides a flexible and strong trade-off between
generation speed and visual quality. In particular, TMD outperforms existing distilled models under
comparable inference costs in terms of visual fidelity and prompt adherence.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1241 - Transition Matching Distillation for Fast Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nie, Weili, Berner, Julius, Ma, Nanye, Liu, Chao, Xie, Saining, Vahdat, Arash

