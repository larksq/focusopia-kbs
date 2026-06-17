---
doc_type: short
full_text: sources/2192 - AlcheMinT - Fine-grained Temporal Control for Multi-Reference Consistent Video Generation.md
---

# 2192. AlcheMinT: Fine-grained Temporal Control for Multi-Reference Consistent Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** AlcheMinT: Fine-grained Temporal Control for Multi-Reference Consistent Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Girish_AlcheMinT_Fine-grained_Temporal_Control_for_Multi-Reference_Consistent_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Girish_AlcheMinT_Fine-grained_Temporal_Control_for_Multi-Reference_Consistent_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in subject-driven video generation with large diffusion models have enabled
personalized content synthesis conditioned on user-provided subjects. However, existing methods lack
fine-grained temporal control over subject appearance and disappearance, which are essential for
applications such as compositional video synthesis, storyboarding, and controllable animation. We
propose AlcheMinT, a unified framework that introduces explicit timestamps conditioning for
subject-driven video generation. Our approach introduces a novel positional encoding mechanism that
unlocks the encoding of temporal intervals, associated in our case with subject identities, while
seamlessly integrating with the pretrained video generation model positional embeddings.
Additionally, we incorporate subject-descriptive text tokens to strengthen binding between visual
identity and video captions, mitigating ambiguity during generation. Through token-wise
concatenation, AlcheMinT avoids any additional cross-attention modules and incurs negligible
parameter overhead. We establish a benchmark evaluating multiple subject identity preservation,
video fidelity, and temporal adherence. Experimental results demonstrate that AlcheMinT achieves
visual quality matching state-of-the-art video personalization methods, while, for the first time,
enabling precise temporal control over multi-subject generation within videos.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2192 - AlcheMinT - Fine-grained Temporal Control for Multi-Reference Consistent Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Girish, Sharath, Ivanov, Viacheslav, Chen, Tsai-Shien, Chen, Hao, Siarohin, Aliaksandr, Tulyakov, Sergey

