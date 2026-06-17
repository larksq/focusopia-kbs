---
doc_type: short
full_text: sources/1046 - Cubic Discrete Diffusion - Discrete Visual Generation on High-Dimensional Representation Tokens.md
---

# 1046. Cubic Discrete Diffusion: Discrete Visual Generation on High-Dimensional Representation Tokens

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cubic Discrete Diffusion: Discrete Visual Generation on High-Dimensional Representation Tokens
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Cubic_Discrete_Diffusion_Discrete_Visual_Generation_on_High-Dimensional_Representation_Tokens_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Cubic_Discrete_Diffusion_Discrete_Visual_Generation_on_High-Dimensional_Representation_Tokens_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual generation with discrete tokens has gained significant attention as it enables a unified
token prediction paradigm shared with language models, promising seamless multimodal architectures.
However, current discrete generation methods remain limited to low-dimensional latent tokens
(typically 8-32 dims), sacrificing the semantic richness essential for understanding. While
high-dimensional pretrained representations (768-1024 dims) could bridge this gap, their discrete
generation poses fundamental challenges. In this paper, we present Cubic Discrete Diffusion (CubiD),
the first discrete generation model for high-dimensional representations. CubiD performs
fine-grained masking throughout the high-dimensional discrete representation--any dimension at any
position can be masked and predicted from partial observations. This enables the model to learn rich
correlations both within and across spatial positions, with the number of generation steps fixed at
T regardless of feature dimensionality, where T << hwd. On ImageNet-256, CubiD achieves
state-of-the-art discrete generation with strong scaling behavior from 900M to 3.7B parameters.
Crucially, we validate that these discretized tokens preserve original representation capabilities,
demonstrating that the same discrete tokens can effectively serve both understanding and generation
tasks. We hope this work will inspire future research toward unified multimodal architectures. Code
is available at: https://github.com/YuqingWang1029/CubiD.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Source note

- [[sources/1046 - Cubic Discrete Diffusion - Discrete Visual Generation on High-Dimensional Representation Tokens]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yuqing, Ma, Chuofan, Lin, Zhijie, Teng, Yao, Yu, Lijun, Wang, Shuai, Han, Jiaming, Feng, Jiashi, Jiang, Yi, Liu, Xihui

