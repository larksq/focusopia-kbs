---
doc_type: short
full_text: sources/1942 - NAMI - Efficient Image Generation via Bridged Progressive Rectified Flow Transformers.md
---

# 1942. NAMI: Efficient Image Generation via Bridged Progressive Rectified Flow Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** NAMI: Efficient Image Generation via Bridged Progressive Rectified Flow Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_NAMI_Efficient_Image_Generation_via_Bridged_Progressive_Rectified_Flow_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_NAMI_Efficient_Image_Generation_via_Bridged_Progressive_Rectified_Flow_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Flow-based Transformer models have achieved state-of-the-art image generation performance, but often
suffer from high inference latency and computational cost due to their large parameter sizes. To
improve inference efficiency without compromising quality, we propose Bridged Progressive Rectified
Flow Transformers (NAMI), which decompose the generation process across temporal, spatial, and
architectural demensions. We divide the rectified flow into different stages according to
resolution, and use a BridgeFlow module to connect them. Fewer Transformer layers are used at
low-resolution stages to generate image layouts and concept contours, and more layers are
progressively added as the resolution increases. Experiments demonstrate that our approach achieves
fast convergence and reduces inference time while ensuring generation quality. The main
contributions of this paper are summarized as follows: (1) We introduce Bridged Progressive
Rectified Flow Transformers that enable multi-resolution training, accelerating model convergence;
(2) NAMI leverages piecewise flow and spatial cascading of Diffusion Transformer (DiT) to rapidly
generate images, reducing inference time by 64% for generating 1024x1024 resolution images; (3) We
propose a BridgeFlow module to align flows between different stages; (4) We propose the NAMI-1K
benchmark to evaluate human preference performance, aiming to mitigate distributional bias and
comprehensively assess model effectiveness. The results show that our model is competitive with
state-of-the-art models.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1942 - NAMI - Efficient Image Generation via Bridged Progressive Rectified Flow Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Yuhang, Cheng, Bo, Liu, Shanyuan, Zhou, Hongyi, Wu, Liebucha, Leng, Dawei, Yin, Yuhui

