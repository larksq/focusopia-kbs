---
doc_type: short
full_text: sources/2168 - MaxMark - High-Capacity Diffusion-Native Watermarking via Robust and Invertible Latent Embedding.md
---

# 2168. MaxMark: High-Capacity Diffusion-Native Watermarking via Robust and Invertible Latent Embedding

**Source type:** CVPR 2026 accepted paper
**Paper title:** MaxMark: High-Capacity Diffusion-Native Watermarking via Robust and Invertible Latent Embedding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chang_MaxMark_High-Capacity_Diffusion-Native_Watermarking_via_Robust_and_Invertible_Latent_Embedding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chang_MaxMark_High-Capacity_Diffusion-Native_Watermarking_via_Robust_and_Invertible_Latent_Embedding_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-native watermarking provides a more secure and reliable way to trace images from latent
diffusion models (LDMs) by embedding information directly into the generative process. However,
existing methods suffer from a fundamental limitation: their embedding capacity is extremely small.
We introduce MaxMark, a high-capacity watermarking framework that supports embed rich watermark
messages into generated images. MaxMark uses two components: a robust watermark embedding module
that enhance the secret message and places them into reliable regions of the latent noise, and a
distribution transformation module that maps the watermarked latent back to an approximate Gaussian,
ensuring compatibility with the diffusion process and preserving image fidelity. The distribution
transformation is implemented with an invertible neural network (INN), whose exactly reversible
structure enables precise recovery and efficient training. Experiments show that MaxMark surpasses
prior methods in capacity, robustness, and imperceptibility, achieving up to a 46% improvement in
bit accuracy for large watermark payloads.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/watermarking|Watermarking]]

## Source note

- [[sources/2168 - MaxMark - High-Capacity Diffusion-Native Watermarking via Robust and Invertible Latent Embedding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chang, Xuanhang, Yang, Zhonghao, Zhuo, Cheng, Li, Yu

