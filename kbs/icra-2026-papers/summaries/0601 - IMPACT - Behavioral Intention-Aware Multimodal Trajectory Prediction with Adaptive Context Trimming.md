---
doc_type: short
full_text: sources/0601 - IMPACT - Behavioral Intention-Aware Multimodal Trajectory Prediction with Adaptive Context Trimming.md
---

# 0601. IMPACT: Behavioral Intention-Aware Multimodal Trajectory Prediction with Adaptive Context Trimming

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** IMPACT: Behavioral Intention-Aware Multimodal Trajectory Prediction with Adaptive Context Trimming
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.09103v4
- PDF: https://arxiv.org/pdf/2504.09103v4

## Abstract-backed summary

While most prior research has focused on improving the precision of multimodal trajectory
predictions, the explicit modeling of multimodal behavioral intentions (e.g., yielding, overtaking)
remains relatively underexplored. This paper proposes a unified framework that jointly predicts both
behavioral intentions and trajectories to enhance prediction accuracy, interpretability, and
efficiency. Specifically, we employ a shared context encoder for both intention and trajectory
predictions, thereby reducing structural redundancy and information loss. Moreover, we address the
lack of ground-truth behavioral intention labels in mainstream datasets (Waymo, Argoverse) by
auto-labeling these datasets, thus advancing the community's efforts in this direction. We further
introduce a vectorized occupancy prediction module that infers the probability of each map polyline
being occupied by the target vehicle's future trajectory. By leveraging these intention and
occupancy prediction priors, our method conducts dynamic, modality-dependent pruning of irrelevant
agents and map polylines in the decoding stage, effectively reducing computational overhead and
mitigating noise from non-critical elements. Our approach ranks first among LiDAR-free methods on
the Waymo Motion Dataset and achieves first place on the Waymo Interactive Prediction Dataset.
Remarkably, even without model ensembling, our single-model framework improves the soft mean average
precision (softmAP) by 10 percent compared to the second-best method in the Waymo Interactive
Prediction Leaderboard. Furthermore, the proposed framework has been successfully deployed on real
vehicles, demonstrating its practical effectiveness in real-world applications.

## Key concepts

- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/aware-control|Aware Control]]
- [[concepts/aware-motion|Aware Motion]]
- [[concepts/has-been|Has Been]]

## Source note

- [[sources/0601 - IMPACT - Behavioral Intention-Aware Multimodal Trajectory Prediction with Adaptive Context Trimming]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiawei Sun, Xibin Yue, Jiahui Li, Tianle Shen, Chengran Yuan, Shuo Sun, Sheng Guo, Quanyun Zhou, Marcelo H Ang

