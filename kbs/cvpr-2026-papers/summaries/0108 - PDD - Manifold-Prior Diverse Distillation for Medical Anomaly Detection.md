---
doc_type: short
full_text: sources/0108 - PDD - Manifold-Prior Diverse Distillation for Medical Anomaly Detection.md
---

# 0108. PDD: Manifold-Prior Diverse Distillation for Medical Anomaly Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** PDD: Manifold-Prior Diverse Distillation for Medical Anomaly Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_PDD_Manifold-Prior_Diverse_Distillation_for_Medical_Anomaly_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_PDD_Manifold-Prior_Diverse_Distillation_for_Medical_Anomaly_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Medical image anomaly detection faces unique challenges due to subtle, heterogeneous anomalies
embedded in complex anatomical structures. Through systematic Grad-CAM analysis, we reveal that
discriminative activation maps fail on medical data, unlike their success on industrial datasets,
motivating the need for manifold-level modeling. We propose PDD (Manifold-Prior Diverse
Distillation), a novel framework that unifies dual-teacher priors into a shared high-dimensional
manifold and distills this knowledge into dual students with complementary behaviors. Specifically,
frozen VMamba-Tiny and wide-ResNet50 encoders provide global contextual and local structural priors,
respectively. Their features are unified through a Manifold Matching and Unification (MMU) module,
while an Inter-Level Feature Adaption (InA) module enriches intermediate representations. The
unified manifold is distilled into two students: one performs layer-wise distillation via InA for
local consistency, while the other receives skip-projected representations through a Manifold Prior
Affine (MPA) module to capture cross-layer dependencies. A diversity loss prevents representation
collapse while maintaining detection sensitivity. Extensive experiments on multiple medical datasets
demonstrate that PDD significantly outperforms existing state-of-the-art methods, achieving
improvements of up to 11.8%, 2.9%, and 8.5% in terms of AUROC on HeadCT, BrainMRI, and ZhangLab
datasets, respectively, and 3.4% in terms of F1 max on the Uni-Medical dataset, establishing new
state-of-the-art performance in medical image anomaly detection. The implementation will be released
at https://github.com/OxygenLu/PDD.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/0108 - PDD - Manifold-Prior Diverse Distillation for Medical Anomaly Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Xijun, Liu, Hongying, Shang, Fanhua, Hui, Yanming, Wan, Liang

