---
doc_type: short
full_text: sources/1700 - LagerNVS - Latent Geometry for Fully Neural Real-time Novel View Synthesis.md
---

# 1700. LagerNVS: Latent Geometry for Fully Neural Real-time Novel View Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** LagerNVS: Latent Geometry for Fully Neural Real-time Novel View Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Szymanowicz_LagerNVS_Latent_Geometry_for_Fully_Neural_Real-time_Novel_View_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Szymanowicz_LagerNVS_Latent_Geometry_for_Fully_Neural_Real-time_Novel_View_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent work has shown that neural networks can perform 3D tasks such as Novel View Synthesis (NVS)
without explicit 3D reconstruction. Even so, we argue that strong 3D inductive biases are still
helpful in the design of such networks. We show this point by introducing LagerNVS, an
encoder-decoder neural network for NVS that builds on `3D-aware' latent features. The encoder is
initialized from a 3D reconstruction network pre-trained using explicit 3D supervision. This is
paired with a lightweight decoder, and trained end-to-end with photometric losses. LagerNVS achieves
state-of-the-art deterministic feed-forward Novel View Synthesis (including 31.4 PSNR on Re10k),
with and without known cameras, renders in real time, generalizes to in-the-wild data, and can be
paired with a diffusion decoder for generative extrapolation. See szymanowiczs.github.io/lagernvs
for code, models, and examples.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/1700 - LagerNVS - Latent Geometry for Fully Neural Real-time Novel View Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Szymanowicz, Stanislaw, Chen, Minghao, Wang, Jianyuan, Rupprecht, Christian, Vedaldi, Andrea

