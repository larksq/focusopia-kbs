---
doc_type: short
full_text: sources/2503 - FusionRegister - Every Infrared and Visible Image Fusion Deserves Registration.md
---

# 2503. FusionRegister: Every Infrared and Visible Image Fusion Deserves Registration

**Source type:** CVPR 2026 accepted paper
**Paper title:** FusionRegister: Every Infrared and Visible Image Fusion Deserves Registration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bian_FusionRegister_Every_Infrared_and_Visible_Image_Fusion_Deserves_Registration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bian_FusionRegister_Every_Infrared_and_Visible_Image_Fusion_Deserves_Registration_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/image-fusion|Image Fusion]]
- [[concepts/infrared-visible-image-fusion|Infrared-Visible Image Fusion]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/2503 - FusionRegister - Every Infrared and Visible Image Fusion Deserves Registration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bian, Congcong, Ma, Haolong, Li, Hui, Shen, Zhongwei, Luo, Xiaoqing, Song, Xiaoning, Wu, Xiao-jun

