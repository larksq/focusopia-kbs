---
doc_type: short
full_text: sources/2821 - DF^2-VB - Dual-level Fuzzy Fusion with View-specific Boosting for Multi-view Multi-label Classification.md
---

# 2821. DF^2-VB: Dual-level Fuzzy Fusion with View-specific Boosting for Multi-view Multi-label Classification

**Source type:** CVPR 2026 accepted paper
**Paper title:** DF^2-VB: Dual-level Fuzzy Fusion with View-specific Boosting for Multi-view Multi-label Classification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_DF2-VB_Dual-level_Fuzzy_Fusion_with_View-specific_Boosting_for_Multi-view_Multi-label_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_DF2-VB_Dual-level_Fuzzy_Fusion_with_View-specific_Boosting_for_Multi-view_Multi-label_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-view multi-label classification (MVMLC) aims to utilize both consensus and complementarity
information to predict potentially relevant labels for samples. Existing MVMLC approaches typically
focus on either feature-level fusion, which integrates complementary features for more expressive
representations, or decision-level fusion, which aggregates view-specific predictions to exploit
label supervision more effectively. In fact, relying solely on feature-level fusion often
underutilizes label information and limits discriminability of learned representations, whereas pure
decision-level fusion pays insufficient attention to view representation expressiveness and thus
constrains classification performance. To address these limitations, we propose DF^2-VB, a
dual-level fusion framework that jointly exploits complementary strengths to mitigate their
respective weaknesses by integrating feature- and decision-level fusion. At the feature level, a
Fuzzy Dynamic Fusion (FDF) module maps consensus features into a more compatible fuzzy feature
space, where essential features are identified and redundant features are suppressed to further fuse
an expressive consensus representation and boost view-specific predictions for decision-level
fusion. At the decision level, a View-specific Boosting (VB) strategy adaptively measures the
importance of samples and view-specific predictions to strengthen the utilization of supervision for
facilitating the discriminability in feature-level fusion. Complementarily, FDF and VB jointly
reinforce the model expressiveness and discriminability for reliable predictions. Extensive
experiments on multiple public datasets verify the superiority of our strategy over advanced MVMLC
models.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/2821 - DF^2-VB - Dual-level Fuzzy Fusion with View-specific Boosting for Multi-view Multi-label Classification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Yuena, Cai, Haichun, Shan, Yi, Wei, Hao, Deng, Yongjian, Yang, Zhen, Lyu, Gengyu

