---
doc_type: short
full_text: sources/1945 - Remedying Target-Domain Astigmatism for Cross-Domain Few-Shot Object Detection.md
---

# 1945. Remedying Target-Domain Astigmatism for Cross-Domain Few-Shot Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Remedying Target-Domain Astigmatism for Cross-Domain Few-Shot Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Remedying_Target-Domain_Astigmatism_for_Cross-Domain_Few-Shot_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Remedying_Target-Domain_Astigmatism_for_Cross-Domain_Few-Shot_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Cross-domain few-shot object detection (CD-FSOD) aims to adapt pretrained detectors from a source
domain to target domains with limited annotations, suffering from severe domain shifts and data
scarcity problems. In this work, we find a previously overlooked phenomenon: models exhibit
dispersed and unfocused attention in target domains, leading to imprecise localization and redundant
predictions, just like a human cannot focus on visual objects. Therefore, we call it the
target-domain Astigmatism problem. Analysis on attention distances across transformer layers reveals
that regular fine-tuning inherently shows a trend to remedy this problem, but results are still far
from satisfactory, which we aim to enhance in this paper. Biologically inspired by the human
fovea-style visual system, we enhance the fine-tuning's inherent trend through a center-periphery
attention refinement framework, which contains (1) a Positive Pattern Refinement module to reshape
attention toward semantic objects using class-specific prototypes, simulating the visual center
region; (2) a Negative Context Modulation module to enhance boundary discrimination by modeling
background context, simulating the visual periphery region; and (3) a Textual Semantic Alignment
module to strengthen center-periphery distinction through cross-modal cues. Our bio-inspired
approach transforms astigmatic attention into focused patterns, substantially improving adaptation
to target domains. Experiments on six challenging CD-FSOD benchmarks consistently demonstrate
improved detection accuracy and establish new state-of-the-art results.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/1945 - Remedying Target-Domain Astigmatism for Cross-Domain Few-Shot Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Yongwei, Zou, Yixiong, Li, Yuhua, Li, Ruixuan

