---
doc_type: short
full_text: sources/2568 - DreamShot - Personalized Storyboard Synthesis with Video Diffusion Prior.md
---

# 2568. DreamShot: Personalized Storyboard Synthesis with Video Diffusion Prior

**Source type:** CVPR 2026 accepted paper
**Paper title:** DreamShot: Personalized Storyboard Synthesis with Video Diffusion Prior
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_DreamShot_Personalized_Storyboard_Synthesis_with_Video_Diffusion_Prior_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_DreamShot_Personalized_Storyboard_Synthesis_with_Video_Diffusion_Prior_CVPR_2026_paper.pdf

## Abstract-backed summary

Storyboard synthesis plays a crucial role in visual storytelling, aiming to generate coherent shot
sequences that visually narrate cinematic events with consistent characters, scenes, and
transitions. However, existing approaches are mostly adapted from text-to-image diffusion models,
which struggle to maintain long-range temporal coherence, consistent character identities, and
narrative flow across multiple shots. In this paper, we introduce DreamShot, a video generative
model based storyboard framework that fully exploits powerful video diffusion priors for
controllable multi-shot synthesis. DreamShot supports both Text-to-Shot and Reference-to-Shot
generation, as well as story continuation conditioned on previous frames, enabling flexible and
context-aware storyboard generation. By leveraging the spatial-temporal consistency inherent in
video generative models, DreamShot produces visually and semantically coherent sequences with
improved narrative fidelity and character continuity. Furthermore, DreamShot incorporates a
multi-reference role conditioning module that accepts multiple character reference images and
enforces identity alignment via a Role-Attention Consistency Loss, explicitly constraining attention
between reference and generated roles. Extensive experiments demonstrate that DreamShot achieves
superior scene coherence, role consistency, and generation efficiency compared to state-of-the-art
text-to-image storyboard models, establishing a new direction toward controllable video model-driven
visual storytelling.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2568 - DreamShot - Personalized Storyboard Synthesis with Video Diffusion Prior]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Junjia, Yang, Binbin, Yan, Pengxiang, Liu, Jiyang, Xia, Bin, Wang, Zhao, Wang, Yitong, Lin, Liang, Li, Guanbin

