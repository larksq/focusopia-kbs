---
doc_type: short
full_text: sources/0344 - Toward Low-Cost yet Effective Temporal Learning for UAV Tracking.md
---

# 0344. Toward Low-Cost yet Effective Temporal Learning for UAV Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** Toward Low-Cost yet Effective Temporal Learning for UAV Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_Toward_Low-Cost_yet_Effective_Temporal_Learning_for_UAV_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_Toward_Low-Cost_yet_Effective_Temporal_Learning_for_UAV_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

The utilization of temporal information has always been an open topic in the tracking community.
However, existing trackers tend to employ more and more inputs or parameters for temporal learning,
hindering their deployment in resource-constrained unmanned aerial vehicles (UAVs). More
importantly, this raises ambiguity whether the performance gains come from the temporal learning
itself, or come from the increased inputs and parameters. In this study, we advocate designing
temporal learning components from a more balanced perspective that jointly considers performance
gains and computational costs. To achieve this goal, we introduce a new evaluation metric, i.e.,
precision per FLOP (PPF). The PPF is introduced to quantify the tracking precision gains achieved by
temporal learning components per unit of FLOP, thus enabling fair and efficiency-aware comparisons
among these components and driving them toward more efficient designs. Based on this metric, we
propose a low-cost yet effective temporal learning (LETL) approach to model contextual
relationships. This approach continuously propagates and merges representative appearance tokens in
video streams, allowing the tracker to efficiently capture the changing patterns of targets with
relatively low costs. We integrate the LETL approach into existing one-stream frameworks, thereby
building a simple yet effective tracker, namely LETrack, for robust UAV tracking. Extensive
experimental demonstrate the superiority of our LETrack, and show that the proposed LETL approach
achieves higher PPF scores. The Code is available at https://github.com/GXNU-ZhongLab/LETrack.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/uav-perception|UAV Perception]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]

## Source note

- [[sources/0344 - Toward Low-Cost yet Effective Temporal Learning for UAV Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xue, Chaocan, Liang, Qihua, Zhong, Bineng, Zu, Yanting, Xue, Yuanliang, Xia, Haiying, Song, Shuxiang

