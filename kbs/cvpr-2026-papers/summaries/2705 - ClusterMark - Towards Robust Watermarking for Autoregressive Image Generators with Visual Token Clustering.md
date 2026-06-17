---
doc_type: short
full_text: sources/2705 - ClusterMark - Towards Robust Watermarking for Autoregressive Image Generators with Visual Token Clustering.md
---

# 2705. ClusterMark: Towards Robust Watermarking for Autoregressive Image Generators with Visual Token Clustering

**Source type:** CVPR 2026 accepted paper
**Paper title:** ClusterMark: Towards Robust Watermarking for Autoregressive Image Generators with Visual Token Clustering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lukovnikov_ClusterMark_Towards_Robust_Watermarking_for_Autoregressive_Image_Generators_with_Visual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lukovnikov_ClusterMark_Towards_Robust_Watermarking_for_Autoregressive_Image_Generators_with_Visual_CVPR_2026_paper.pdf

## Abstract-backed summary

In-generation watermarking for latent diffusion models has recently shown high robustness in marking
generated images for easier detection and attribution. However, its application to autoregressive
(AR) image models is underexplored. Autoregressive models generate images by autoregressively
predicting a sequence of visual tokens that are then decoded into pixels using a VQ-VAE decoder.
Inspired by KGW watermarking for large language models, we examine token-level watermarking schemes
that bias the next-token prediction based on prior tokens. We find that a direct transfer of these
schemes works in principle, but the detectability of the watermarks decreases considerably under
common image perturbations. As a remedy, we propose a watermarking approach based on visual token
clustering, which assigns similar tokens to the same set (red or green). We investigate token
clustering in a training-free setting, as well as in combination with a more accurate fine-tuned
token or cluster predictor. Overall, our experiments show that cluster-based watermarks greatly
improve robustness against perturbations and regeneration attacks while preserving image quality,
outperforming a set of baselines and concurrent works. Moreover, our methods offer fast verification
runtime, comparable to lightweight post-hoc watermarking techniques.

## Key concepts

- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/watermarking|Watermarking]]

## Source note

- [[sources/2705 - ClusterMark - Towards Robust Watermarking for Autoregressive Image Generators with Visual Token Clustering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lukovnikov, Denis, Müller, Andreas, Quiring, Erwin, Fischer, Asja

