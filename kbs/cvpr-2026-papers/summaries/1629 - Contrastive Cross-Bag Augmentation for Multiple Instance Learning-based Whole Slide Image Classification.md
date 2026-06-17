---
doc_type: short
full_text: sources/1629 - Contrastive Cross-Bag Augmentation for Multiple Instance Learning-based Whole Slide Image Classification.md
---

# 1629. Contrastive Cross-Bag Augmentation for Multiple Instance Learning-based Whole Slide Image Classification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Contrastive Cross-Bag Augmentation for Multiple Instance Learning-based Whole Slide Image Classification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Contrastive_Cross-Bag_Augmentation_for_Multiple_Instance_Learning-based_Whole_Slide_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Contrastive_Cross-Bag_Augmentation_for_Multiple_Instance_Learning-based_Whole_Slide_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent pseudo-bag augmentation methods for Multiple Instance Learning (MIL)-based Whole Slide Image
(WSI) classification sample instances from a limited number of bags, resulting in constrained
diversity. To address this issue, we propose Contrastive Cross-Bag Augmentation (C2Aug) to sample
instances from all bags with the same class to increase the diversity of pseudo-bags. However,
introducing new instances into the pseudo-bag increases the number of critical instances (e.g.,
tumor instances). This increase results in a reduced occurrence of pseudo-bags containing few
critical instances, thereby limiting model performance, particularly on test slides with small tumor
areas. To address this, we introduce a bag-level and group-level contrastive learning framework to
enhance the discrimination of features with distinct semantic meanings, thereby improving model
performance. C2Aug samples instances with consistent bag-level labels across the entire dataset,
which simultaneously enhances the diversity of pseudo-bags and mitigates label noise. Experimental
results demonstrate that C2Aug consistently outperforms state-of-the-art approaches across multiple
evaluation metrics. Our code is publicly available at: https://github.com/weiaicunzai/mixup.

## Key concepts

- [[concepts/histopathology-image-analysis|Histopathology Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]

## Source note

- [[sources/1629 - Contrastive Cross-Bag Augmentation for Multiple Instance Learning-based Whole Slide Image Classification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Bo, Xu, Xinan, Yan, Shuo, Bai, Yu, Zhang, Zheng, Wang, Wufan, Gao, Hui, Wang, Wendong

