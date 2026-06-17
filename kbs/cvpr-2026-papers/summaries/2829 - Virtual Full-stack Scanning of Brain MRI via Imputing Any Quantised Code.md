---
doc_type: short
full_text: sources/2829 - Virtual Full-stack Scanning of Brain MRI via Imputing Any Quantised Code.md
---

# 2829. Virtual Full-stack Scanning of Brain MRI via Imputing Any Quantised Code

**Source type:** CVPR 2026 accepted paper
**Paper title:** Virtual Full-stack Scanning of Brain MRI via Imputing Any Quantised Code
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Virtual_Full-stack_Scanning_of_Brain_MRI_via_Imputing_Any_Quantised_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Virtual_Full-stack_Scanning_of_Brain_MRI_via_Imputing_Any_Quantised_CVPR_2026_paper.pdf

## Abstract-backed summary

Magnetic resonance imaging (MRI) is a powerful and versatile imaging technique, offering a wide
spectrum of information about the anatomy by employing different acquisition modalities. However, in
the clinical workflow, it is impractical to collect all relevant modalities due to the scan time and
cost constraints. Virtual full-stack scanning aims to impute missing MRI modalities from available
but incomplete acquisitions, offering a cost-efficient solution to enhance data completeness and
clinical usability. Existing imputation methods often depend on global conditioning or
modality-specific designs, which limit their generalisability across patient cohorts and imaging
protocols. To address these limitations, we propose CodeBrain, a unified framework that reformulates
various "any-to-any" imputation tasks as a region-level full-stack code prediction problem.
CodeBrain adopts a two-stage pipeline: (1) it learns the compact representation of a complete MRI
modality set by encoding it into scalar-quantised codes at the region level, enabling high-fidelity
image reconstruction after decoding these codes along with modality-agnostic common features; (2) it
trains a projection encoder to predict the full-stack code map from incomplete modalities via a
grading-based design for diverse imputation scenarios. Extensive experiments on two public brain MRI
datasets, i.e., IXI and BraTS 2023, demonstrate that CodeBrain consistently outperforms
state-of-the-art methods, establishing a new benchmark for unified brain MRI imputation and enabling
virtual full-stack scanning. Our code will be released at https://github.com/ycwu1997/CodeBrain.

## Key concepts

- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]

## Source note

- [[sources/2829 - Virtual Full-stack Scanning of Brain MRI via Imputing Any Quantised Code]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Yicheng, Song, Tao, Wu, Zhonghua, Ye, Jin, Ge, Zongyuan, Bai, Wenjia, Chen, Zhaolin, Cai, Jianfei

