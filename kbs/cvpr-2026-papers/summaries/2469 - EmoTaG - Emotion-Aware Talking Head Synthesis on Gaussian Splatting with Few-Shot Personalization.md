---
doc_type: short
full_text: sources/2469 - EmoTaG - Emotion-Aware Talking Head Synthesis on Gaussian Splatting with Few-Shot Personalization.md
---

# 2469. EmoTaG: Emotion-Aware Talking Head Synthesis on Gaussian Splatting with Few-Shot Personalization

**Source type:** CVPR 2026 accepted paper
**Paper title:** EmoTaG: Emotion-Aware Talking Head Synthesis on Gaussian Splatting with Few-Shot Personalization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_EmoTaG_Emotion-Aware_Talking_Head_Synthesis_on_Gaussian_Splatting_with_Few-Shot_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_EmoTaG_Emotion-Aware_Talking_Head_Synthesis_on_Gaussian_Splatting_with_Few-Shot_CVPR_2026_paper.pdf

## Abstract-backed summary

Audio-driven 3D talking head synthesis has advanced rapidly with Neural Radiance Fields (NeRF) and
3D Gaussian Splatting (3DGS). By leveraging rich pre-trained priors, few-shot methods enable instant
personalization from just a few seconds of video. However, under expressive facial motion, existing
few-shot approaches often suffer from geometric instability and audio-emotion mismatch, highlighting
the need for more effective emotion-aware motion modeling. In this work, we present EmoTaG, a
few-shot emotion-aware 3D talking head synthesis framework built on the Pretrain-and-Adapt paradigm.
Our key insight is to reformulate motion prediction in a structured FLAME parameter space rather
than directly deforming 3D Gaussians, thereby introducing explicit geometric priors that improve
motion stability. Building upon this, we propose a Gated Residual Motion Network (GRMN), which
captures emotional prosody from audio while supplementing head pose and upper-face cues absent from
audio, enabling expressive and coherent motion generation. Extensive experiments demonstrate that
EmoTaG achieves state-of-the-art performance in emotional expressiveness, lip synchronization,
visual realism, and motion stability.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/talking-head-synthesis|Talking Head Synthesis]]

## Source note

- [[sources/2469 - EmoTaG - Emotion-Aware Talking Head Synthesis on Gaussian Splatting with Few-Shot Personalization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Haolan, Cheng, Keli, Wang, Lei, Bi, Ning, Liu, Xiaoming

