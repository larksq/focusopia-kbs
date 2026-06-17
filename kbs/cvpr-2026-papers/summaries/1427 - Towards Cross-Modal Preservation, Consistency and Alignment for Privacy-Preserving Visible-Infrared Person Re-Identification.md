---
doc_type: short
full_text: sources/1427 - Towards Cross-Modal Preservation, Consistency and Alignment for Privacy-Preserving Visible-Infrared Person Re-Identification.md
---

# 1427. Towards Cross-Modal Preservation, Consistency and Alignment for Privacy-Preserving Visible-Infrared Person Re-Identification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Cross-Modal Preservation, Consistency and Alignment for Privacy-Preserving Visible-Infrared Person Re-Identification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_Towards_Cross-Modal_Preservation_Consistency_and_Alignment_for_Privacy-Preserving_Visible-Infrared_Person_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_Towards_Cross-Modal_Preservation_Consistency_and_Alignment_for_Privacy-Preserving_Visible-Infrared_Person_CVPR_2026_paper.pdf

## Abstract-backed summary

Privacy-preserving Person Re-Identification (PP-ReID) addresses the core privacy-utility trade-off
in Re-ID by retrieving a person across multiple non-overlapping cameras while applying anonymization
techniques to protect sensitive information. However, prior PP-ReID studies are confined to
single-modality visible scenarios, as 24-hour surveillance systems require robust cross-modal
visible-infrared (VI) capabilities. Extending PP-ReID to the cross-modal VI setting is therefore
crucial. Accordingly, we introduce a new task: Privacy-Preserving Visible-Infrared Person
Re-Identification (PP-VI-ReID). This task presents two severe challenges: 1) Crude anonymization
strategies destroy identity-critical information and disrupt cross-modal alignment 2) The
anonymization process creates inconsistent distortions across modalities. It disrupts color-based
textures in visible images while obscuring thermal contours in infrared images. This inconsistency
with modality gap forms a Mixed Gap. To overcome these challenges, we propose a framework, the
Precise Privacy-preserving and Alignment Network (PPA) with two components: 1) A Keypoint-Preserving
Regularization (KPR) module leverages human pose as a prior to guide structure-aware anonymization,
preserving essential body features. 2) A Differential Consistency-guided Modality Alignment (DCMA)
treats anonymization perturbations not as varying noise, but as a stable, learnable offset,
facilitating robust alignment between raw and anonymized features across modalities. Experiments on
SYSU-MM01 and RegDB validate our framework, establishing a strong baseline.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/person-re-identification|Person Re-Identification]]
- [[concepts/privacy-preserving-vision|Privacy-Preserving Vision]]
- [[concepts/thermal-imaging|Thermal Imaging]]

## Source note

- [[sources/1427 - Towards Cross-Modal Preservation, Consistency and Alignment for Privacy-Preserving Visible-Infrared Person Re-Identification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Yudi, Zhou, Zhongao, Yang, Bin, Chen, Zhenghan, Ye, Mang

