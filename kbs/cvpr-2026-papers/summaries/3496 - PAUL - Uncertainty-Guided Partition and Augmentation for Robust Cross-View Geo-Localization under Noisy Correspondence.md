---
doc_type: short
full_text: sources/3496 - PAUL - Uncertainty-Guided Partition and Augmentation for Robust Cross-View Geo-Localization under Noisy Correspondence.md
---

# 3496. PAUL: Uncertainty-Guided Partition and Augmentation for Robust Cross-View Geo-Localization under Noisy Correspondence

**Source type:** CVPR 2026 accepted paper
**Paper title:** PAUL: Uncertainty-Guided Partition and Augmentation for Robust Cross-View Geo-Localization under Noisy Correspondence
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_PAUL_Uncertainty-Guided_Partition_and_Augmentation_for_Robust_Cross-View_Geo-Localization_under_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_PAUL_Uncertainty-Guided_Partition_and_Augmentation_for_Robust_Cross-View_Geo-Localization_under_CVPR_2026_paper.pdf

## Abstract-backed summary

Cross-view geo-localization is a critical task for UAV navigation, event detection, and aerial
surveying, which establish correspondence between drone-captured and satellite imagery. Most
existing approaches embed cross-view data into a joint feature space to maximize similarity between
paired images. However, these methods typically assume perfect alignment of image pairs in training
data, an assumption that rarely holds in practical scenarios. In real-world conditions, factors such
as urban canyon effects, electromagnetic interference, and adverse weather frequently induce GPS
drift, resulting in systematic **alignment shifts** where only partial correspondences exist between
image pairs. Despite its prevalence, this source of noisy correspondence has received limited
attention in current research.To our best knowledge, this work presents the first systematic
investigation of the **Noisy Correspondence in Cross-View Geo-Localization (NC-CVGL)** problem,
specifically addressing the practical scenario where a significant portion of training pairs exhibit
spatial misalignment due to GPS inaccuracies. To this end, we propose **PAUL** (**P**artition and
**A**ugmentation by **U**ncertainty **L**earning), a framework that achieves noise-robust learning
through three coordinated mechanisms: **Co-partition** separates noisy from clean samples using data
uncertainty and loss patterns; **Co-augmentation** enhances high-confidence regions via local
assessment; and **Co-training** refines learning through mutual supervision between dual
networks.Unlike conventional noise-handling methods that filter or relabel noisy samples, PAUL
effectively utilizes noisy data through this triple collaborative mechanism. Comprehensive
experiments validate the effectiveness of individual components in PAUL, which consistently achieves
superior performance over other competitive noisy-correspondence-driven methods in various noise
ratios.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/geolocalization|Geolocalization]]

## Source note

- [[sources/3496 - PAUL - Uncertainty-Guided Partition and Augmentation for Robust Cross-View Geo-Localization under Noisy Correspondence]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Zheng, Zhang, Xueyi, Guo, Yanming, Xie, Yuxiang, Ding, Zhaoyun, Cai, Siqi, Li, Haizhou, Lao, Mingrui

