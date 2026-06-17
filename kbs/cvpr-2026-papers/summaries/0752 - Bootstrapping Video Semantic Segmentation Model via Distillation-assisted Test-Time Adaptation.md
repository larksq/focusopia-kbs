---
doc_type: short
full_text: sources/0752 - Bootstrapping Video Semantic Segmentation Model via Distillation-assisted Test-Time Adaptation.md
---

# 0752. Bootstrapping Video Semantic Segmentation Model via Distillation-assisted Test-Time Adaptation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bootstrapping Video Semantic Segmentation Model via Distillation-assisted Test-Time Adaptation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Bootstrapping_Video_Semantic_Segmentation_Model_via_Distillation-assisted_Test-Time_Adaptation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Bootstrapping_Video_Semantic_Segmentation_Model_via_Distillation-assisted_Test-Time_Adaptation_CVPR_2026_paper.pdf

## Abstract-backed summary

Fully supervised Video Semantic Segmentation (VSS) relies heavily on densely annotated video data,
limiting practical applicability. Alternatively, applying pre-trained Image Semantic Segmentation
(ISS) models frame-by-frame avoids annotation costs but ignores crucial temporal coherence. Recent
foundation models such as SAM2 enable high-quality mask propagation yet remain impractical for
direct VSS due to limited semantic understanding and computational overhead. In this paper, we
propose DiTTA (Distillation-assisted Test-Time Adaptation), a novel framework that converts an ISS
model into a temporally-aware VSS model through efficient test-time adaptation (TTA), without
annotated videos. DiTTA distills SAM2's temporal segmentation knowledge into the ISS model during a
brief, single-pass initialization phase, complemented by a lightweight temporal fusion module to
aggregate cross-frame context. Crucially, DiTTA achieves robust generalization even when adapting
with highly limited partial video snippets (e.g., initial 10%), significantly outperforming
zero-shot refinement approaches that repeatedly invoke SAM2 during inference. Extensive experiments
on VSPW and Cityscapes demonstrate DiTTA's effectiveness, achieving competitive or superior
performance relative to fully-supervised VSS methods, thus providing a practical and annotation-free
solution for real-world VSS tasks.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0752 - Bootstrapping Video Semantic Segmentation Model via Distillation-assisted Test-Time Adaptation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Jihun, Kwon, Hoyong, Kweon, Hyeokjun, Yoon, Kuk-Jin

