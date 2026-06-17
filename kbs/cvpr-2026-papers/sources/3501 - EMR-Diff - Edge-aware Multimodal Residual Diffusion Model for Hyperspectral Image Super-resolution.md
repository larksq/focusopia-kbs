---
doc_type: source
venue: CVPR 2026
paper_index: 3501
---

# 3501. EMR-Diff: Edge-aware Multimodal Residual Diffusion Model for Hyperspectral Image Super-resolution

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_EMR-Diff_Edge-aware_Multimodal_Residual_Diffusion_Model_for_Hyperspectral_Image_Super-resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_EMR-Diff_Edge-aware_Multimodal_Residual_Diffusion_Model_for_Hyperspectral_Image_Super-resolution_CVPR_2026_paper.pdf
- Authors: Zhang, Tao, Yao, Shengtao, Zeng, Rong, Zhu, Zunjie, Zheng, Bolun, Sun, Yaoqi, Fu, Ying, Yan, Chenggang
- Local PDF: not downloaded

## Linked summary

- [[summaries/3501 - EMR-Diff - Edge-aware Multimodal Residual Diffusion Model for Hyperspectral Image Super-resolution]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Hardware constraints make it challenging to simultaneously acquire hyperspectral images (HSIs) with
both high spatial and high spectral resolutions. A promising solution is to fuse low-resolution HSI
(LR-HSI) with high-resolution multispectral images (HR-MSI) to generate high-resolution HSI
(HR-HSI). Recently, diffusion models have introduced possibilities for HSI super-resolution, but
suffer from low-efficiency sampling, detail-limited generation, and insufficient denoising. To
address these issues, we propose an Edge-aware Multimodal Residual Diffusion Model (EMR-Diff).
Specifically, multimodal residual mechanism is introduced to facilitate efficient information
transfer among HR-MSI, LR-HSI, and HR-HSI, significantly improving the fusion efficiency. Edge-aware
noise strategy is designed by exploiting the edge information of HR-MSI, which guides the model to
prioritize high-frequency detail reconstruction by applying stronger noise perturbations to edge
regions. In addition, we propose a Bilateral Attention Fusion UNet and design a multi-scale
supervision mechanism to enable progressive reconstruction and collaborative optimization of
spectral and spatial features. Extensive experiments demonstrate that our method achieves superior
performance over existing approaches in both quantitative metrics and visual quality.

