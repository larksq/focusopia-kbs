---
doc_type: short
full_text: sources/0199 - Delving Aleatoric Uncertainty in Medical Image Segmentation via Vision Foundation Models.md
---

# 0199. Delving Aleatoric Uncertainty in Medical Image Segmentation via Vision Foundation Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Delving Aleatoric Uncertainty in Medical Image Segmentation via Vision Foundation Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Delving_Aleatoric_Uncertainty_in_Medical_Image_Segmentation_via_Vision_Foundation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Delving_Aleatoric_Uncertainty_in_Medical_Image_Segmentation_via_Vision_Foundation_CVPR_2026_paper.pdf

## Abstract-backed summary

Medical image segmentation supports clinical workflows by precisely delineating anatomical
structures and lesions. However, medical image datasets medical image datasets suffer from
acquisition noise and annotation ambiguity, causing pervasive data uncertainty that substantially
undermines model robustness. Existing research focuses primarily on model architectural improvements
and predictive reliability estimation, while systematic exploration of the intrinsic data
uncertainty remains insufficient. To address this gap, this work proposes leveraging the universal
representation capabilities of visual foundation models to estimate inherent data uncertainty.
Specifically, we analyze the feature diversity of the model's decoded representations and quantify
their singular value energy to define the semantic perception scale for each class, thereby
measuring sample difficulty and aleatoric uncertainty. Based on this foundation, we design two
uncertainty-driven application strategies: (1) the aleatoric uncertainty-aware data filtering
mechanism to eliminate potentially noisy samples and enhance model learning quality; (2) the dynamic
uncertainty-aware optimization strategy that adaptively adjusts class-specific loss weights during
training based on the semantic perception scale, combined with a label denoising mechanism to
improve training stability. Experimental results on five public datasets encompassing CT and MRI
modalities and involving multi-organ and tumor segmentation tasks demonstrate that our method
achieves significant and robust performance improvements across various mainstream network
architectures, revealing the broad application potential of aleatoric uncertainty in medical image
understanding and segmentation tasks. The code is available.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0199 - Delving Aleatoric Uncertainty in Medical Image Segmentation via Vision Foundation Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Ruiyang, Liu, Fang, Jiao, Licheng, Xie, Xinglin, Hao, Jiayao, Li, Shuo, Liu, Xu, Yang, Jingyi, Li, Lingling, Chen, Puhua, Ma, Wenping

