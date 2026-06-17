---
doc_type: short
full_text: sources/0113 - MoCoDiff - A Controllable Autoregressive Diffusion Model for Expressive Motion Generation.md
---

# 0113. MoCoDiff: A Controllable Autoregressive Diffusion Model for Expressive Motion Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** MoCoDiff: A Controllable Autoregressive Diffusion Model for Expressive Motion Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_MoCoDiff_A_Controllable_Autoregressive_Diffusion_Model_for_Expressive_Motion_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_MoCoDiff_A_Controllable_Autoregressive_Diffusion_Model_for_Expressive_Motion_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based motion generation has advanced rapidly, but current methods still struggle with
long-horizon consistency, style control, and multi-condition guidance. A major reason is the
fused-conditioning design, where semantic, stylistic, and temporal signals share a single pathway,
causing interference and limiting controllability.We propose MoCoDiff, a controlable autoregressive
diffusion framework that introduces Injection Modulation Controllers (IMC). IMC is a lightweight,
modality-specific linear modulation modules that inject text, style, and history signals through
separate conditioning paths. IMC preserves the simplicity of a frozen backbone while avoiding the
entanglement inherent to fused conditioning, enabling more stable and interpretable multi-condition
control.To further enhance long-range synthesis, we develop a controllable autoregressive diffusion
model equipped with Temporal IMC (TIMC), which applies history as a timestep-dependent corrective
signal. This controllable formulation actively suppresses drift, enforces smooth transitions across
motion segments, and significantly improves temporal coherence over extended sequences.Experiments
show that MoCoDiff achieves state-of-the-art style fidelity, transition quality, and efficiency,
while supporting flexible and interpretable multi-condition motion synthesis without retraining.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0113 - MoCoDiff - A Controllable Autoregressive Diffusion Model for Expressive Motion Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Song, Wenfeng, Wang, Xuehan, Li, Shuai, Chen, Yi, Guo, Yuting, Wu, Zhenyu, Jin, Xingliang, Chen, Chenglizhao, Hou, Fei, Wu, Hongyu, Hao, Aimin

