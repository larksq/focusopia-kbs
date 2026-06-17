---
doc_type: short
full_text: sources/0766 - PGR-Net - Prior-Guided ROI Reasoning Network for Brain Tumor MRI Segmentation.md
---

# 0766. PGR-Net: Prior-Guided ROI Reasoning Network for Brain Tumor MRI Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** PGR-Net: Prior-Guided ROI Reasoning Network for Brain Tumor MRI Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_PGR-Net_Prior-Guided_ROI_Reasoning_Network_for_Brain_Tumor_MRI_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_PGR-Net_Prior-Guided_ROI_Reasoning_Network_for_Brain_Tumor_MRI_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Brain tumor MRI segmentation is essential for clinical diagnosis and treatment planning, enabling
accurate lesion detection and radiotherapy target delineation. However, tumor lesions occupy only a
small fraction of the volumetric space, resulting in severe spatial sparsity, while existing
segmentation networks often overlook clinically observed spatial priors of tumor occurrence, leading
to redundant feature computation over extensive background regions. To address this issue, we
propose PGR-Net (Prior-Guided ROI Reasoning Network) - an explicit ROI-aware framework that
incorporates a data-driven spatial prior set to capture the distribution and scale characteristics
of tumor lesions, providing global guidance for more stable segmentation. Leveraging these priors,
PGR-Net introduces a hierarchical Top-K ROI decision mechanism that progressively selects the most
confident lesion candidate regions across encoder layers to improve localization precision. We
further develop the WinGS-ROI (Windowed Gaussian-Spatial Decay ROI) module, which uses multi-window
Gaussian templates with a spatial decay function to produce center-enhanced guidance maps, thus
directing feature learning throughout the network. With these ROI features, a windowed RetNet
backbone is adopted to enhance localization reliability. Experiments on BraTS 2019/2023 and MSD
Task01 show that PGR-Net consistently outperforms existing approaches while using only 8.64M Params,
achieving Dice scores of 89.02%, 91.82%, and 89.67% on the Whole Tumor region. Code is available at
https://github.com/CNU-MedAI-Lab/PGR-Net.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0766 - PGR-Net - Prior-Guided ROI Reasoning Network for Brain Tumor MRI Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Jiacheng, Ding, Hui, Zhang, Shiyu, Huo, Guoping

