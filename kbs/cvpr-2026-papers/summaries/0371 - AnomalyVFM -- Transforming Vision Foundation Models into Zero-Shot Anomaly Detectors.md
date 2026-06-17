---
doc_type: short
full_text: sources/0371 - AnomalyVFM -- Transforming Vision Foundation Models into Zero-Shot Anomaly Detectors.md
---

# 0371. AnomalyVFM -- Transforming Vision Foundation Models into Zero-Shot Anomaly Detectors

**Source type:** CVPR 2026 accepted paper
**Paper title:** AnomalyVFM -- Transforming Vision Foundation Models into Zero-Shot Anomaly Detectors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fucka_AnomalyVFM_--_Transforming_Vision_Foundation_Models_into_Zero-Shot_Anomaly_Detectors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fucka_AnomalyVFM_--_Transforming_Vision_Foundation_Models_into_Zero-Shot_Anomaly_Detectors_CVPR_2026_paper.pdf

## Abstract-backed summary

Zero-shot anomaly detection aims to detect and localise abnormal regions in the image without access
to any in-domain training images. While recent approaches leverage vision-language models (VLMs),
such as CLIP, to transfer high-level concept knowledge, methods based on purely vision foundation
models (VFMs), like DINOv2, have lagged behind in performance. We argue that this gap stems from two
practical issues: (i) limited diversity in existing auxiliary anomaly detection datasets and (ii)
overly shallow VFM adaptation strategies. To address both challenges, we propose AnomalyVFM, a
general and effective framework that turns any pretrained VFM into a strong zero-shot anomaly
detector. Our approach combines a robust three-stage synthetic dataset generation scheme with a
parameter-efficient adaptation mechanism, utilising low-rank feature adapters and a
confidence-weighted pixel loss. Together, these components enable modern VFMs to substantially
outperform current state-of-the-art methods. More specifically, with RADIO as a backbone, AnomalyVFM
achieves an average image-level AUROC of 94.1% across 9 diverse datasets, surpassing previous
methods by significant 3.3 percentage points. Code: \href https://maticfuc.github.io/anomaly_vfm/
Project Page

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/zero-shot-anomaly-detection|Zero-Shot Anomaly Detection]]

## Source note

- [[sources/0371 - AnomalyVFM -- Transforming Vision Foundation Models into Zero-Shot Anomaly Detectors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fučka, Matic, Zavrtanik, Vitjan, Skočaj, Danijel

