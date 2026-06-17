---
doc_type: source
venue: CVPR 2026
paper_index: 2667
---

# 2667. SpiralDiff: Spiral Diffusion with LoRA for RGB-to-RAW Conversion Across Cameras

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yue_SpiralDiff_Spiral_Diffusion_with_LoRA_for_RGB-to-RAW_Conversion_Across_Cameras_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yue_SpiralDiff_Spiral_Diffusion_with_LoRA_for_RGB-to-RAW_Conversion_Across_Cameras_CVPR_2026_paper.pdf
- Authors: Yue, Huanjing, Xie, Shangbin, Cao, Cong, Wu, Qian, Zhang, Lei, Zhao, Lei, Yang, Jingyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/2667 - SpiralDiff - Spiral Diffusion with LoRA for RGB-to-RAW Conversion Across Cameras]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

RAW images preserve superior fidelity and rich scene information compared to RGB, making them
essential for tasks in challenging imaging conditions. To alleviate the high cost of data
collection, recent RGB-to-RAW conversion methods aim to synthesize RAW images from RGB. However,
they overlook two key challenges: (i) the reconstruction difficulty varies with pixel intensity, and
(ii) multi-camera conversion requires camera-specific adaptation. To address these issues, we
propose SpiralDiff, a diffusion based framework tailored for RGB-to-RAW conversion with a
signal-dependent noise weighting strategy that adapts reconstruction fidelity across intensity
levels. In addition, we introduce CamLoRA, a camera-aware lightweight adaptation module that enables
a unified model to adapt to different camera-specific ISP characteristics. Extensive experiments on
four benchmark datasets demonstrate the superiority of SpiralDiff in RGB-to-RAW conversion quality
and its downstream benefits in RAW-based object detection. Our code is available at
https://github.com/Chuancy-TJU/SpiralDiff.

