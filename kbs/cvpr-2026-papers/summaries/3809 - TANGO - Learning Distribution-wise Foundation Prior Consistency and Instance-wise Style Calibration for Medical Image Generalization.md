---
doc_type: short
full_text: sources/3809 - TANGO - Learning Distribution-wise Foundation Prior Consistency and Instance-wise Style Calibration for Medical Image Generalization.md
---

# 3809. TANGO: Learning Distribution-wise Foundation Prior Consistency and Instance-wise Style Calibration for Medical Image Generalization

**Source type:** CVPR 2026 accepted paper
**Paper title:** TANGO: Learning Distribution-wise Foundation Prior Consistency and Instance-wise Style Calibration for Medical Image Generalization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_TANGO_Learning_Distribution-wise_Foundation_Prior_Consistency_and_Instance-wise_Style_Calibration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_TANGO_Learning_Distribution-wise_Foundation_Prior_Consistency_and_Instance-wise_Style_Calibration_CVPR_2026_paper.pdf

## Abstract-backed summary

Test-time adaptation (TTA) has emerged as a promising solution to address real world domain shifts
in medical image segmentation. Current approaches adapt by updating or regularizing a pre-trained
source model. However, they face two major issues: (i) the source models on which they rely are
prone to overfitting under domain shifts; (ii) in dynamic continual testing scenarios, error
accumulation and class forgetting are further exacerbated. To overcome these limitations, we propose
TanGo, a novel framework that combines Training to adapt with Foundation Guidance and continual
style calibration. During training, TanGo learns generalization priors from vision foundation models
(VFMs) through distribution-wise consistency learning. We incorporate stable low-frequency
representations from a frozen encoder of VFMs as priors to guide the source model, constraining its
output feature distribution to yield a more generalizable feature space. At test time, we propose an
instance-wise style calibration method that uses a learnable data decorator to shift dynamic test
images back toward an enhanced source-like distribution. Subsequently, a series of constraints is
applied to draw the decorated test samples closer to the enhanced source distribution while
maintaining their semantic integrity, thus boosting the continual adaptability of the source model.
Extensive experiments on multiple medical image segmentation tasks demonstrate that TanGo achieves
state-of-the-art performance.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/3809 - TANGO - Learning Distribution-wise Foundation Prior Consistency and Instance-wise Style Calibration for Medical Image Generalization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Chuang, Cao, Yichao, Su, Xiu, Zhu, Haogang

