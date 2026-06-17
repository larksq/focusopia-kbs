---
doc_type: short
full_text: sources/3760 - ORSATR-X - A Foundation Model based on Differential-and-Excitation Networks for Optical Remote Sensing Object Recognition.md
---

# 3760. ORSATR-X: A Foundation Model based on Differential-and-Excitation Networks for Optical Remote Sensing Object Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** ORSATR-X: A Foundation Model based on Differential-and-Excitation Networks for Optical Remote Sensing Object Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mo_ORSATR-X_A_Foundation_Model_based_on_Differential-and-Excitation_Networks_for_Optical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mo_ORSATR-X_A_Foundation_Model_based_on_Differential-and-Excitation_Networks_for_Optical_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in Remote Sensing Foundation Models (RSFMs) have demonstrated considerable potential
for Earth Observation (EO) tasks. While adopting natural image foundation models (e.g., DINO)
provides a data-efficient strategy for building RSFMs, their strong generalization capability does
not fully transfer to complex remote sensing (RS) scenarios due to severe background interference,
notably in perceiving challenging targets like low-contrast objects. To this end, we propose
ORSATR-X, a novel RSFM that effectively integrates the generalizable representations of DINOv3 with
a dedicated mechanism for exciting local contrast information. ORSATR-X comprises two core
components: (1) a DINOv3 encoder, which provides rich feature representation under limited RS
pre-training data, and (2) a carefully designed side network incorporating a Weber Local Adapter
(WLA) and a Multi-scale Aggregation Module (MSAM). The WLA enhances discriminability of low-contrast
boundaries in complex scenes through center-surround contrast and directional gradient information
enhancement, while the MSAM handles inherent object scale variations in RS imagery by adaptive
aggregation of features across multiple scales. Furthermore, we pre-train the side network using an
efficient self-supervised distillation strategy. Extensive experiments on scene classification,
object detection, and semantic segmentation demonstrate that ORSATR-X achieves state-of-the-art
performance among existing RSFMs, demonstrating the effectiveness of our design.

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/3760 - ORSATR-X - A Foundation Model based on Differential-and-Excitation Networks for Optical Remote Sensing Object Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mo, Canyu, Liu, Yongxiang, Zhang, Jiehua, Yu, Zilong, Liu, Zhen, Liu, Tianpeng, Liu, Li

