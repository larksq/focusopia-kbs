---
doc_type: short
full_text: sources/1852 - SpeeDiff - Scalable Pixel-Anchored End-to-End Latent Diffusion Model.md
---

# 1852. SpeeDiff: Scalable Pixel-Anchored End-to-End Latent Diffusion Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** SpeeDiff: Scalable Pixel-Anchored End-to-End Latent Diffusion Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_SpeeDiff_Scalable_Pixel-Anchored_End-to-End_Latent_Diffusion_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_SpeeDiff_Scalable_Pixel-Anchored_End-to-End_Latent_Diffusion_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Scalable Pixel-anchored End-to-end Diffusion (SpeeDiff), a latent diffusion method that
jointly trains the VAE and the diffusion model from scratch. In principle, joint training allows the
diffusion loss gradient to directly guide the VAE encoder, encouraging the formation of a
generation-friendly latent space and potentially yielding faster convergence than the conventional
two-stage approach with a pretrained frozen VAE. However, a naive end-to-end implementation severely
degrades performance, as unrestricted backpropagation of the diffusion loss leads to latent space
collapse. Our main technical contribution is a simple yet effective Tweedie Pixel Reconstruction
(TPR) loss, which provides additional pixel-level feedback by decoding a predicted clean latent from
an intermediate noisy state using Tweedie's formula, thereby alleviating collapse. Furthermore, our
method enables jointly scaling a fully transformer-based architecture and enhances representation
alignment within the end-to-end framework. Our SpeeDiff-XL model achieves over 140x and 61x faster
training compared to Vanilla SiT and REPA, respectively, while attaining an FID of 1.50 without
guidance on ImageNet 256x256 generation. With a more efficient 32x compressed VAE, our model further
reaches an FID of 1.53 without guidance on ImageNet 512x512 generation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1852 - SpeeDiff - Scalable Pixel-Anchored End-to-End Latent Diffusion Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Bingliang, Chu, Wenda, Li, Yizhuo, Yang, Linjie, Yue, Yisong, Bouman, Katherine, Song, Yang, Guo, Qiushan

