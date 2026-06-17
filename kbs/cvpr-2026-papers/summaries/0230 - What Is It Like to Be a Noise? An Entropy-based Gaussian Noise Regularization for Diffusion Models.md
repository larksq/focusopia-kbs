---
doc_type: short
full_text: sources/0230 - What Is It Like to Be a Noise? An Entropy-based Gaussian Noise Regularization for Diffusion Models.md
---

# 0230. What Is It Like to Be a Noise? An Entropy-based Gaussian Noise Regularization for Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** What Is It Like to Be a Noise? An Entropy-based Gaussian Noise Regularization for Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chang_What_Is_It_Like_to_Be_a_Noise_An_Entropy-based_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chang_What_Is_It_Like_to_Be_a_Noise_An_Entropy-based_CVPR_2026_paper.pdf

## Abstract-backed summary

Inference-time optimization of diffusion latents enables powerful control but often degrades the
statistical structure of true Gaussian noise, causing artifacts and reward hacking. To address this,
we propose a Gaussianity regularizer that aligns a sample's local statistics with a typical Gaussian
realization, rather than relying on pointwise likelihood. We formalize this by computing the KL
divergence between the sample distribution and the Gaussian prior. To make the divergence
computation tractable from a single sample, we lift each candidate latent into an empirical
distribution induced by its statistics and model it as a pairwise Markov Random Field. This yields a
Bethe-Kikuchi-style regularizer with 1D marginal, 2D spatial, and multi-scale terms. Our results
show improved latent optimization stability and generation quality over prior approaches.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0230 - What Is It Like to Be a Noise? An Entropy-based Gaussian Noise Regularization for Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chang, Pascal, 0000-0002-8590-8039, Studios___ Switzerland, Lascheit, Kai, blank, Studios___ Switzerland, Tang, Jingwei, 0009-0000-6005-7808, Studios___ Switzerland, Gross, Markus, 0009-0003-9324-779X, Studios___ Switzerland, Azevedo, Vinicius C., 0009-0002-4133-4309, Studios___ Switzerland

