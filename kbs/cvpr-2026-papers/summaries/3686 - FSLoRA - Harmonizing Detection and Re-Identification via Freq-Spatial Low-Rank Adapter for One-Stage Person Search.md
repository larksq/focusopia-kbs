---
doc_type: short
full_text: sources/3686 - FSLoRA - Harmonizing Detection and Re-Identification via Freq-Spatial Low-Rank Adapter for One-Stage Person Search.md
---

# 3686. FSLoRA: Harmonizing Detection and Re-Identification via Freq-Spatial Low-Rank Adapter for One-Stage Person Search

**Source type:** CVPR 2026 accepted paper
**Paper title:** FSLoRA: Harmonizing Detection and Re-Identification via Freq-Spatial Low-Rank Adapter for One-Stage Person Search
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tian_FSLoRA_Harmonizing_Detection_and_Re-Identification_via_Freq-Spatial_Low-Rank_Adapter_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tian_FSLoRA_Harmonizing_Detection_and_Re-Identification_via_Freq-Spatial_Low-Rank_Adapter_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Person search, which aims to detect and re-identify individuals in unconstrained scenes, faces an
inherent conflict in one-stage models: pedestrian detection focuses on shared human features, while
person re-identification requires identity-specific representations. Existing approaches, such as
feature decoupling and loss re-weighting, primarily address this issue in later network stages but
fail to resolve early-stage feature entanglement. To overcome this limitation, we propose FSLoRA, a
Freq-Spatial Low-Rank Adapter that progressively decouples task-specific features at the backbone
level. FSLoRA consists of a Spatial-Level Module (SLM), which employs LoRA and a mixture-of-experts
to dynamically activate task-relevant spatial features, and a Frequency-Level Module (FLM), which
transforms features into the frequency domain to selectively enhance task-relevant frequency
components while suppressing task-irrelevant noise. By integrating both spatial and frequency-based
adaptations, FSLoRA reduces feature interference, enabling more effective joint optimization.
Extensive experiments on CUHK-SYSU, PRW, and Posetrack21 demonstrate that FSLoRA not only achieves
state-of-the-art performance but also serves as a plug-and-play module adaptable to various person
search frameworks, offering a unified and generalizable solution for one-stage person search.

## Key concepts

- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/person-re-identification|Person Re-Identification]]

## Source note

- [[sources/3686 - FSLoRA - Harmonizing Detection and Re-Identification via Freq-Spatial Low-Rank Adapter for One-Stage Person Search]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tian, Yanling, Zhang, Shanshan, Chen, Di, Yang, Jian

