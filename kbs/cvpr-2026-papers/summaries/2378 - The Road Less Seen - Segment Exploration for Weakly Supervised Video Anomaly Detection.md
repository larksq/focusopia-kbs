---
doc_type: short
full_text: sources/2378 - The Road Less Seen - Segment Exploration for Weakly Supervised Video Anomaly Detection.md
---

# 2378. The Road Less Seen: Segment Exploration for Weakly Supervised Video Anomaly Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** The Road Less Seen: Segment Exploration for Weakly Supervised Video Anomaly Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Acharya_The_Road_Less_Seen_Segment_Exploration_for_Weakly_Supervised_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Acharya_The_Road_Less_Seen_Segment_Exploration_for_Weakly_Supervised_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Weakly supervised learning (WSL) provides a cost-effective learning paradigm for video anomaly
detection (VAD) from data with video-level annotation instead of requiring costly fine-grained
segment-level annotation. Although contemporary methods have shown promising results on challenging
real-world surveillance videos, most of them are evaluated using the Area Under the Receiver
Operating Characteristic Curve (AUROC). We reveal that a high AUROC could result in a very low
recall for meaningful False Positive Rate (FPR) thresholds. Thus, these models suffer from limited
practical values, especially in high-stake domains (e.g. public safety and medical diagnosis), where
missing the true anomalies incur high cost. This surprising phenomenon is rooted in the interplay of
weak supervision and the highly imbalanced distribution between normal and anomalous video segments.
To tackle this key challenge in VAD systems, we propose a novel dual exploration strategy that
combines temporal clustering with uncertainty-based segment exploration. Temporal clustering selects
diverse segments based on both semantic and temporal similarity, while uncertainty-based sampling
targets low-scoring segments with high model uncertainty. The main aim of exploration is to ensure
that the model learns from a wide range of patterns, both diverse and ambiguous, resulting in more
informed and robust decision-making, and reduction in false negatives. Meanwhile, we adopt two
practical metrics to replace the commonly used AUROC score for a more effective measure for
evaluation. Experiments conducted in challenging real-world videos demonstrate that our exploration
strategy improves VAD performance compared to the baselines on these metrics, which justifies its
improved practical value in real-world settings.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/video-anomaly-detection|Video Anomaly Detection]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/2378 - The Road Less Seen - Segment Exploration for Weakly Supervised Video Anomaly Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Acharya, Anusha, Sapkota, Hitesh, Yu, Qi, Liu, Xumin

