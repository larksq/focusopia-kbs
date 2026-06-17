---
doc_type: short
full_text: sources/0796 - SAVA-X - Ego-to-Exo Imitation Error Detection via Scene-Adaptive View Alignment and Bidirectional Cross View Fusion.md
---

# 0796. SAVA-X: Ego-to-Exo Imitation Error Detection via Scene-Adaptive View Alignment and Bidirectional Cross View Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** SAVA-X: Ego-to-Exo Imitation Error Detection via Scene-Adaptive View Alignment and Bidirectional Cross View Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_SAVA-X_Ego-to-Exo_Imitation_Error_Detection_via_Scene-Adaptive_View_Alignment_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_SAVA-X_Ego-to-Exo_Imitation_Error_Detection_via_Scene-Adaptive_View_Alignment_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Error detection is crucial in industrial training, healthcare, and assembly quality control. Most
existing work assumes a single-view setting and cannot handle the practical case where a
third-person (exo) demonstration is used to assess a first-person (ego) imitation. We formalize
Ego->Exo Imitation Error Detection: given asynchronous, length-mismatched ego and exo videos, the
model must localize procedural steps on the ego timeline and decide whether each is erroneous. This
setting introduces cross-view domain shift, temporal misalignment, and heavy redundancy. Under a
unified protocol, we adapt strong baselines from dense video captioning and temporal action
detection and show that they struggle in this cross-view regime. We then propose SAVA-X, an
Align-Fuse-Detect framework with (i) view-conditioned adaptive sampling, (ii) scene-adaptive view
embeddings, and (iii) bidirectional cross-attention fusion. On the EgoMe benchmark, SAVA-X
consistently improves AUPRC and mean tIoU over all baselines, and ablations confirm the
complementary benefits of its components.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/person-re-identification|Person Re-Identification]]
- [[concepts/temporal-action-detection|Temporal Action Detection]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/0796 - SAVA-X - Ego-to-Exo Imitation Error Detection via Scene-Adaptive View Alignment and Bidirectional Cross View Fusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Xiang, Qiu, Heqian, Wang, Lanxiao, Qiu, Benliu, Meng, Fanman, Xu, Linfeng, Li, Hongliang

