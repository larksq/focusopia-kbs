---
doc_type: short
full_text: sources/3710 - Defect Cue-Preserved Structural Feature Refinement for Few-Shot Anomaly Detection.md
---

# 3710. Defect Cue-Preserved Structural Feature Refinement for Few-Shot Anomaly Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Defect Cue-Preserved Structural Feature Refinement for Few-Shot Anomaly Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Defect_Cue-Preserved_Structural_Feature_Refinement_for_Few-Shot_Anomaly_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Defect_Cue-Preserved_Structural_Feature_Refinement_for_Few-Shot_Anomaly_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern industrial quality control heavily relies on automated anomaly detection. While few-shot
anomaly detection addresses the challenge of limited labeled data, real-world inspection faces a
vast diversity of anomaly types, sizes, and shapes. We identify the primary cause for the anomaly
detection difficulty as the progressive loss of detect cues as they pass through deep feature
extraction pipelines. To counteract the defect cue fading, we propose a Defect Cue-Preserved
Structural Feature Refinement model, referred to as DCP-SFR. Recognizing that early-stage cues are
paramount, we design a conditional anomaly cue amplification module to produce an initial anomaly
score map, which is then enhanced to increase the contrast between anomalous and normal regions. The
amplified cues is subsequently used for reconstruction-based anomaly localization, by anchoring
attention on true anomaly regions to preserve spatial integrity and prevent drift. Further, we
incorporate a structure-aware segmentation refinement stage to improve anomaly segmentation in terms
of edge alignment, thereby significantly improve boundary accuracy. On the MVTec AD and VisA
benchmarks, DCP-SFR achieves state-of-the-art performance, with an image-level AUROC of 97.3% and a
pixel-level AUROC of 98.2%, demonstrating strong cross-domain generalization performance.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/3710 - Defect Cue-Preserved Structural Feature Refinement for Few-Shot Anomaly Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Le, Huang, Yan, Xu, Zhen, Xu, Yong, Wong, Hau-San, Wu, Si

