---
doc_type: short
full_text: sources/3249 - CoopDiff - A Diffusion-Guided Approach for Cooperation under Corruptions.md
---

# 3249. CoopDiff: A Diffusion-Guided Approach for Cooperation under Corruptions

**Source type:** CVPR 2026 accepted paper
**Paper title:** CoopDiff: A Diffusion-Guided Approach for Cooperation under Corruptions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_CoopDiff_A_Diffusion-Guided_Approach_for_Cooperation_under_Corruptions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_CoopDiff_A_Diffusion-Guided_Approach_for_Cooperation_under_Corruptions_CVPR_2026_paper.pdf

## Abstract-backed summary

Cooperative perception lets agents share information to expand coverage and improve scene
understanding. However, in real-world scenarios, diverse and unpredictable corruptions undermine its
robustness and generalization. To address these challenges, we introduce CoopDiff, a diffusion-based
cooperative perception framework that mitigates corruptions via a denoising mechanism. CoopDiff
adopts a teacher-student paradigm: the Quality-Aware Teacher performs voxel-level early fusion with
Quality of Interest weighting and semantic guidance, then produces clean supervision features via a
diffusion denoiser. The Dual-Branch Diffusion Student first separates ego and cooperative streams in
encoding to reconstruct the teacher's clean targets. And then, an Ego-Guided Cross-Attention
mechanism facilitates balanced decoding under degradation by adaptively integrating ego and
cooperative features. We evaluate CoopDiff on two constructed multi-degradation benchmarks, OPV2Vn
and DAIR-V2Xn, each incorporating six corruption types, including environmental and sensor-level
distortions. Benefiting from the inherent denoising properties of diffusion, CoopDiff consistently
outperforms prior methods across all degradation types and lowers the relative corruption error.
Furthermore, it offers a tunable balance between precision and inference efficiency.

## Key concepts

- [[concepts/collaborative-perception|Collaborative Perception]]
- [[concepts/cooperative-perception|Cooperative Perception]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3249 - CoopDiff - A Diffusion-Guided Approach for Cooperation under Corruptions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Gong, Zhang, Chaokun, Lv, Pengcheng

