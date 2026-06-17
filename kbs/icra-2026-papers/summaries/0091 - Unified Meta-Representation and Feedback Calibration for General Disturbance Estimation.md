---
doc_type: short
full_text: sources/0091 - Unified Meta-Representation and Feedback Calibration for General Disturbance Estimation.md
---

# 0091. Unified Meta-Representation and Feedback Calibration for General Disturbance Estimation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Unified Meta-Representation and Feedback Calibration for General Disturbance Estimation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2601.02762v1
- PDF: https://arxiv.org/pdf/2601.02762v1

## Abstract-backed summary

Precise control in modern robotic applications is always an open issue due to unknown time-varying
disturbances. Existing meta-learning-based approaches require a shared representation of
environmental structures, which lack flexibility for realistic non-structural disturbances. Besides,
representation error and the distribution shifts can lead to heavy degradation in prediction
accuracy. This work presents a generalizable disturbance estimation framework that builds on
meta-learning and feedback-calibrated online adaptation. By extracting features from a finite time
window of past observations, a unified representation that effectively captures general
non-structural disturbances can be learned without predefined structural assumptions. The online
adaptation process is subsequently calibrated by a state-feedback mechanism to attenuate the
learning residual originating from the representation and generalizability limitations. Theoretical
analysis shows that simultaneous convergence of both the online learning error and the disturbance
estimation error can be achieved. Through the unified meta-representation, our framework effectively
estimates multiple rapidly changing disturbances, as demonstrated by quadrotor flight experiments.
See the project page for video, supplementary material and code:
https://nonstructural-metalearn.github.io.

## Key concepts

- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/precise-control|Precise Control]]
- [[concepts/robotic-applications|Robotic Applications]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/0091 - Unified Meta-Representation and Feedback Calibration for General Disturbance Estimation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zihan Yang, Jindou Jia, Meng Wang, Yuhang Liu, Kexin Guo, Xiang Yu

