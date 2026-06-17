---
doc_type: short
full_text: sources/3217 - Virtual Immunohistochemistry Staining with Dual-Aligned Multi-Task Feature Guidance.md
---

# 3217. Virtual Immunohistochemistry Staining with Dual-Aligned Multi-Task Feature Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** Virtual Immunohistochemistry Staining with Dual-Aligned Multi-Task Feature Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_Virtual_Immunohistochemistry_Staining_with_Dual-Aligned_Multi-Task_Feature_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_Virtual_Immunohistochemistry_Staining_with_Dual-Aligned_Multi-Task_Feature_Guidance_CVPR_2026_paper.pdf

## Abstract-backed summary

In hematoxylin-eosin (H&E) to virtual immunohistochemistry (IHC) staining, paired images enable
supervised learning but suffer from inherent spatial dislocation, limiting pixel-level constraints.
Thus, auxiliary tasks have been increasingly employed with paired data to provide complementary
supervision. However, existing methods largely overlook the rich semantic information embedded in
auxiliary task models. This paper proposes a novel framework for virtual IHC staining guided by
dual-aligned multi-task features, which fully explores semantic cues from auxiliary tasks. To
realize effective guidance, we address two obstacles: (1) the spatial mismatch between paired H&E
and IHC feature representations; (2) the task gap between auxiliary task features and virtual
staining features. To resolve the spatial mismatch, we generate an alignment matrix that aligns H&E
and IHC features. Specifically, we first introduce structure-enhanced learning to restore semantic
consistency in regions affected by inaccurate staining in virtual IHC images. Then, we separately
cluster features from virtual IHC and real IHC images, and establish semantic correspondences using
an active-passive matching mechanism. This ensures that only semantically aligned regions are
matched, reducing the impact of staining variability on the alignment matrix. To bridge the task
gap, we introduce a task-gap alignment module trained under the principle that auxiliary features
are considered aligned if they improve the performance of the virtual IHC staining model. Extensive
experiments on two public datasets with four biomarkers demonstrate the effectiveness of our
framework. Code is available at https://github.com/U-RBook/VSMT.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/feature-matching|Feature Matching]]

## Source note

- [[sources/3217 - Virtual Immunohistochemistry Staining with Dual-Aligned Multi-Task Feature Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Shigeng, Xu, Hongming, Jiang, Guiyang, Rossi, Tuomo, Kärkkäinen, Tommi, Cong, Fengyu

