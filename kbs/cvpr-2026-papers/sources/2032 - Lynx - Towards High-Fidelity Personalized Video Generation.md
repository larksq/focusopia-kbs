---
doc_type: source
venue: CVPR 2026
paper_index: 2032
---

# 2032. Lynx: Towards High-Fidelity Personalized Video Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sang_Lynx_Towards_High-Fidelity_Personalized_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sang_Lynx_Towards_High-Fidelity_Personalized_Video_Generation_CVPR_2026_paper.pdf
- Authors: Sang, Shen, Zhi, Tiancheng, Gu, Tianpei, Liu, Jing, Luo, Linjie
- Local PDF: not downloaded

## Linked summary

- [[summaries/2032 - Lynx - Towards High-Fidelity Personalized Video Generation]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/personalized-image-generation|Personalized Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

We present Lynx, a high-fidelity model for personalized video synthesis from a single input image.
Built on an open-source Diffusion Transformer (DiT) foundation model, Lynx introduces two
lightweight adapters to ensure identity fidelity. The ID-adapter employs a Perceiver Resampler to
convert ArcFace-derived facial embeddings into compact identity tokens for conditioning, while the
Ref-adapter integrates dense VAE features from a frozen reference pathway, injecting fine-grained
details across all transformer layers through cross attention. These modules collectively enable
robust identity preservation while maintaining temporal coherence and visual realism. Through
evaluation on a curated benchmark of 40 subjects and 20 unbiased prompts, which yielded 800 test
cases, Lynx has demonstrated superior face resemblance, competitive prompt following, and strong
video quality, thereby advancing the state of personalized video generation. Code and models will be
released publicly upon publication.

