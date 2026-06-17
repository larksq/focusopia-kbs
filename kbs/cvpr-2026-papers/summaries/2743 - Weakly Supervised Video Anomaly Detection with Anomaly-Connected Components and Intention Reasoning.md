---
doc_type: short
full_text: sources/2743 - Weakly Supervised Video Anomaly Detection with Anomaly-Connected Components and Intention Reasoning.md
---

# 2743. Weakly Supervised Video Anomaly Detection with Anomaly-Connected Components and Intention Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Weakly Supervised Video Anomaly Detection with Anomaly-Connected Components and Intention Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Weakly_Supervised_Video_Anomaly_Detection_with_Anomaly-Connected_Components_and_Intention_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Weakly_Supervised_Video_Anomaly_Detection_with_Anomaly-Connected_Components_and_Intention_CVPR_2026_paper.pdf

## Abstract-backed summary

Weakly supervised video anomaly detection (WS-VAD) involves identifying the temporal intervals that
contain anomalous events in untrimmed videos, where only video-level annotations are provided as
supervisory signals. However, a key limitation persists in WS-VAD, as dense frame-level annotations
are absent, which often leaves existing methods struggling to learn anomaly semantics effectively.
To address this issue, we propose a novel framework named LAS-VAD, short for Learning Anomaly
Semantics for WS-VAD, which integrates anomaly-connected component mechanism and intention awareness
mechanism. The former is designed to assign video frames into distinct semantic groups within a
video, and frame segments within the same group are deemed to share identical semantic information.
The latter leverages an intention-aware strategy to distinguish between similar normal and abnormal
behaviors (e.g., taking items and stealing). To further model the semantic information of anomalies,
as anomaly occurrence is accompanied by distinct characteristic attributes (i.e., explosions are
characterized by flames and thick smoke), we additionally incorporate anomaly attribute information
to guide accurate detection. Extensive experiments on two benchmark datasets, XD-Violence and
UCF-Crime, demonstrate that our LAS-VAD outperforms current state-of-the-art methods with remarkable
gains.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/video-anomaly-detection|Video Anomaly Detection]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/2743 - Weakly Supervised Video Anomaly Detection with Anomaly-Connected Components and Intention Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yu, Zhao, Shengjie

