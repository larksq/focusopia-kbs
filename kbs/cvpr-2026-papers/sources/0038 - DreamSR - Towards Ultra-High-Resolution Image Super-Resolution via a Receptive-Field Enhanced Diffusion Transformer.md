---
doc_type: source
venue: CVPR 2026
paper_index: 38
---

# 0038. DreamSR: Towards Ultra-High-Resolution Image Super-Resolution via a Receptive-Field Enhanced Diffusion Transformer

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dong_DreamSR_Towards_Ultra-High-Resolution_Image_Super-Resolution_via_a_Receptive-Field_Enhanced_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dong_DreamSR_Towards_Ultra-High-Resolution_Image_Super-Resolution_via_a_Receptive-Field_Enhanced_Diffusion_CVPR_2026_paper.pdf
- Authors: Dong, Qingji, Dong, Hang, Chen, Mingqin, Zhang, Rui, Wang, Yitong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0038 - DreamSR - Towards Ultra-High-Resolution Image Super-Resolution via a Receptive-Field Enhanced Diffusion Transformer]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Large-scale pre-trained diffusion models have been extensively adopted for real-world image
Super-Resolution because of their powerful generative priors through textual guidance. However, when
super-resolving high-resolution images with patch-wise inference strategy, most existing
diffusion-based SR methods tend to suffer from over-generation, due to the misalignment between the
global prompt from LR image and the incomplete semantic information of local patches during each
inference step. On the other hand, most existing methods also failed to generate detailed texture in
local patches due to the overemphasis on global generation capabilities in network designs and
training strategies.To address this issue, we present DreamSR, a novel SR model that suppresses
local over-generation and improves fine-detail synthesis, thereby achieving visually faithful
results with ultra-high-quality details. Specifically, we propose a dual-branch MM-ControlNet, where
the ControlNet generates local textual feature with patch-level prompts while the pre-trained DiT
provides global textual feature with global prompts, thereby mitigating over-generation and ensuring
semantic consistency across patches.We also design a comprehensive training strategy with
stage-specific data processing pipelines and a Receptive-Field Enhancement strategy, enhancing the
model's capability to capture patch information and effectively restore local textures.Extensive
experiments demonstrate that DreamSR outperforms state-of-the-art methods, providing high-quality SR
results.

