---
doc_type: source
venue: CVPR 2026
paper_index: 2503
---

# 2503. FusionRegister: Every Infrared and Visible Image Fusion Deserves Registration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bian_FusionRegister_Every_Infrared_and_Visible_Image_Fusion_Deserves_Registration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bian_FusionRegister_Every_Infrared_and_Visible_Image_Fusion_Deserves_Registration_CVPR_2026_paper.pdf
- Authors: Bian, Congcong, Ma, Haolong, Li, Hui, Shen, Zhongwei, Luo, Xiaoqing, Song, Xiaoning, Wu, Xiao-jun
- Local PDF: not downloaded

## Linked summary

- [[summaries/2503 - FusionRegister - Every Infrared and Visible Image Fusion Deserves Registration]]

## Concepts

- [[concepts/image-fusion|Image Fusion]]
- [[concepts/infrared-visible-image-fusion|Infrared-Visible Image Fusion]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Abstract

Spatial registration across different visual modalities is a critical but formidable step in
multi-modality image fusion for real-world perception. Although several methods are proposed to
address this issue, the existing registration-based fusion methods typically require extensive
pre-registration operations, limiting their efficiency. To overcome these limitations, a general
cross-modality registration method guided by visual priors is proposed for infrared and visible
image fusion task, termed FusionRegister. Firstly, FusionRegister achieves robustness by learning
cross-modality misregistration representations rather than forcing alignment of all differences,
ensuring stable outputs even under challenging input conditions. Moreover, FusionRegister
demonstrates strong generality by operating directly on fused results, where misregistration is
explicitly represented and effectively handled, enabling seamless integration with diverse fusion
methods while preserving their intrinsic properties. In addition, its efficiency is further enhanced
by serving the backbone fusion method as a natural visual prior provider, which guides the
registration process to focus only on mismatch regions, thereby avoiding redundant operations.
Extensive experiments on three datasets demonstrate that FusionRegister not only inherits the fusion
quality of state-of-the-art methods, but also delivers superior detail alignment and robustness,
making it highly suitable for infrared and visible image fusion method. The code will be available
at https://github.com/bociic/FusionRegister.

