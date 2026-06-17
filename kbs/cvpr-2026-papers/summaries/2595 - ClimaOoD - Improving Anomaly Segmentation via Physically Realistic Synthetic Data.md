---
doc_type: short
full_text: sources/2595 - ClimaOoD - Improving Anomaly Segmentation via Physically Realistic Synthetic Data.md
---

# 2595. ClimaOoD: Improving Anomaly Segmentation via Physically Realistic Synthetic Data

**Source type:** CVPR 2026 accepted paper
**Paper title:** ClimaOoD: Improving Anomaly Segmentation via Physically Realistic Synthetic Data
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_ClimaOoD_Improving_Anomaly_Segmentation_via_Physically_Realistic_Synthetic_Data_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_ClimaOoD_Improving_Anomaly_Segmentation_via_Physically_Realistic_Synthetic_Data_CVPR_2026_paper.pdf

## Abstract-backed summary

Anomaly segmentation seeks to detect and localize unknown or out-of-distribution (OoD) objects that
fall outside predefined semantic classes--a capability essential for safe autonomous driving.
However, the scarcity and limited diversity of anomaly data severely constrain model generalization
in open-world environments. Existing approaches mitigate this issue through synthetic data
generation, either by copy-pasting external objects into driving scenes or by leveraging
text-to-image diffusion models to inpaint anomalous regions. While these methods improve anomaly
diversity, they often lack contextual coherence and physical realism, resulting in domain gaps
between synthetic and real data. In this paper, we present ClimaDrive, a semantics-guided
image-to-image framework for synthesizing semantically coherent, weather-diverse, and physically
plausible OoD driving data. ClimaDrive unifies structure-guided multi-weather generation with
prompt-driven anomaly inpainting, enabling the creation of visually realistic training data. Based
on this framework, we construct ClimaOoD, a large-scale benchmark spanning six representative
driving scenarios under both clear and adverse weather conditions.Extensive experiments on four
state-of-the-art methods show that training with ClimaOoD leads to robust improvements in anomaly
segmentation. Across all methods, AUROC, AP, and FPR95 show notable gains, with FPR95 dropping from
3.97 to 3.52 for RbA on Fishyscapes LAF. These results demonstrate that ClimaOoD enhances model
robustness, offering valuable training data for better generalization in open-world anomaly
detection.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/2595 - ClimaOoD - Improving Anomaly Segmentation via Physically Realistic Synthetic Data]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yuxing, Li, Zheng, Liang, Huanhuan, Zhang, Ji, Sun, Zeyu, Liu, Yong

