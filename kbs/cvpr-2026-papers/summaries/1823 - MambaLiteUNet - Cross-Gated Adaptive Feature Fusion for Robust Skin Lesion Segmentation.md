---
doc_type: short
full_text: sources/1823 - MambaLiteUNet - Cross-Gated Adaptive Feature Fusion for Robust Skin Lesion Segmentation.md
---

# 1823. MambaLiteUNet: Cross-Gated Adaptive Feature Fusion for Robust Skin Lesion Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** MambaLiteUNet: Cross-Gated Adaptive Feature Fusion for Robust Skin Lesion Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Rahman_MambaLiteUNet_Cross-Gated_Adaptive_Feature_Fusion_for_Robust_Skin_Lesion_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Rahman_MambaLiteUNet_Cross-Gated_Adaptive_Feature_Fusion_for_Robust_Skin_Lesion_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent segmentation models have demonstrated promising efficiency by aggressively reducing parameter
counts and computational complexity. However, these models often struggle to accurately delineate
fine lesion boundaries and texture patterns essential for early skin cancer diagnosis and treatment
planning. In this paper, we propose MambaLiteUNet, a compact yet robust segmentation framework that
integrates Mamba state space modeling into a U-Net architecture, along with three key modules:
Adaptive Multi-Branch Mamba Feature Fusion (AMF), Local Global Feature Mixing (LGFM), and
Cross-Gated Attention (CGA). These modules are designed to enhance local-global feature interaction,
preserve spatial details, and improve the quality of skip connections. MambaLiteUNet achieves an
average IoU of 87.12% and average Dice score of 93.09% across ISIC2017, ISIC2018, HAM10000, and PH2
benchmarks, outperforming state-of-the-art models. Compared to U-Net, our model improves average IoU
and Dice by 7.72 and 4.61 points, respectively, while reducing parameters by 93.6% and GFLOPs by
97.6%. Additionally, in domain generalization with six unseen lesion categories, MambaLiteUNet
achieves 77.61% IoU and 87.23% Dice, performing best among all evaluated models. Our extensive
experiments demonstrate that MambaLiteUNet achieves a strong balance between accuracy and
efficiency, making it a competitive and practical solution for dermatological image segmentation.
Our code is publicly available at: https://github.com/maklachur/MambaLiteUNet.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1823 - MambaLiteUNet - Cross-Gated Adaptive Feature Fusion for Robust Skin Lesion Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Rahman, Md Maklachur, Jung, Soon Ki, Hammond, Tracy

