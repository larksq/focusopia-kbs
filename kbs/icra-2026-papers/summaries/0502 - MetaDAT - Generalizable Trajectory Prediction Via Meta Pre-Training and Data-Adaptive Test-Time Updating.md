---
doc_type: short
full_text: sources/0502 - MetaDAT - Generalizable Trajectory Prediction Via Meta Pre-Training and Data-Adaptive Test-Time Updating.md
---

# 0502. MetaDAT: Generalizable Trajectory Prediction Via Meta Pre-Training and Data-Adaptive Test-Time Updating

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** MetaDAT: Generalizable Trajectory Prediction Via Meta Pre-Training and Data-Adaptive Test-Time Updating
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.09419v1
- PDF: https://arxiv.org/pdf/2603.09419v1

## Abstract-backed summary

Existing trajectory prediction methods exhibit significant performance degradation under
distribution shifts during test time. Although test-time training techniques have been explored to
enable adaptation, current approaches rely on an offline pre-trained predictor that lacks online
learning flexibility. Moreover, they depend on fixed online model updating rules that do not
accommodate the specific characteristics of test data. To address these limitations, we first
propose a meta-learning framework to directly optimize the predictor for fast and accurate online
adaptation, which performs bi-level optimization on the performance of simulated test-time
adaptation tasks during pre-training. Furthermore, at test time, we introduce a data-adaptive model
updating mechanism that dynamically adjusts the predefined learning rates and updating frequencies
based on online partial derivatives and hard sample selection. This mechanism enables the online
learning rate to suit the test data, and focuses on informative hard samples to enhance efficiency.
Experiments are conducted on various challenging cross-dataset distribution shift scenarios,
including nuScenes, Lyft, and Waymo. Results demonstrate that our method achieves superior
adaptation accuracy, surpassing state-of-the-art test-time training methods for trajectory
prediction. Additionally, our method excels under suboptimal learning rates and high FPS demands,
showcasing its robustness and practicality.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/have-been|Have Been]]
- [[concepts/pre-trained|Pre Trained]]

## Source note

- [[sources/0502 - MetaDAT - Generalizable Trajectory Prediction Via Meta Pre-Training and Data-Adaptive Test-Time Updating]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yuning Wang, Pu Zhang, Yuan He, Ke Wang, Jianru Xue

