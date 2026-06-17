---
doc_type: short
full_text: sources/0287 - Toward Diffusible High-Dimensional Latent Spaces - A Frequency Perspective.md
---

# 0287. Toward Diffusible High-Dimensional Latent Spaces: A Frequency Perspective

**Source type:** CVPR 2026 accepted paper
**Paper title:** Toward Diffusible High-Dimensional Latent Spaces: A Frequency Perspective
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lai_Toward_Diffusible_High-Dimensional_Latent_Spaces_A_Frequency_Perspective_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lai_Toward_Diffusible_High-Dimensional_Latent_Spaces_A_Frequency_Perspective_CVPR_2026_paper.pdf

## Abstract-backed summary

Latent diffusion has become the default paradigm for visual generation, yet we observe a persistent
reconstruction-generation trade-off as latent dimensionality increases: higher-capacity autoencoders
improve reconstruction fidelity but generation quality eventually declines. We trace this gap to the
different behaviors in high-frequency tokenization and detokenization. Through controlled
perturbations in both RGB and latent domains, we analyze encoder/decoder behaviors and find that
decoders depend strongly on high-frequency latent components to recover details, whereas encoders
under-represent high-frequency contents, yielding insufficient exposure and underfitting in
high-frequency bands for diffusion model training. To address this issue, we introduce FreqWarm, a
plug-and-play frequency warm-up curriculum that increases early-stage exposure to high-frequency
latent signals during diffusion or flow-matching training -- without modifying or retraining the
autoencoder. Applied across several high-dimensional tokenizers, FreqWarm consistently improves
generation quality: decreasing gFID by 14.11 on Wan2.2-VAE, 6.14 on LTX-VAE, and 4.42 on DC-AE-f32,
while remaining architecture-agnostic and compatible with diverse backbones. Our study shows that
explicitly managing frequency exposure can successfully turn high-dimensional latent spaces into
more diffusible targets.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/flow-matching|Flow Matching]]

## Source note

- [[sources/0287 - Toward Diffusible High-Dimensional Latent Spaces - A Frequency Perspective]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lai, Bolin, Wang, XuDong, Rambhatla, Saketh, Rehg, James M., Kira, Zsolt, Girdhar, Rohit, Misra, Ishan

