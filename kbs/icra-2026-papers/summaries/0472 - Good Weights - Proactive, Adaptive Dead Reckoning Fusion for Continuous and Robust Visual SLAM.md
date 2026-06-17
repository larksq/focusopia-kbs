---
doc_type: short
full_text: sources/0472 - Good Weights - Proactive, Adaptive Dead Reckoning Fusion for Continuous and Robust Visual SLAM.md
---

# 0472. Good Weights: Proactive, Adaptive Dead Reckoning Fusion for Continuous and Robust Visual SLAM

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Good Weights: Proactive, Adaptive Dead Reckoning Fusion for Continuous and Robust Visual SLAM
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.22910v1
- PDF: https://arxiv.org/pdf/2509.22910v1

## Abstract-backed summary

Given that Visual SLAM relies on appearance cues for localization and scene understanding,
texture-less or visually degraded environments (e.g., plain walls or low lighting) lead to poor pose
estimation and track loss. However, robots are typically equipped with sensors that provide some
form of dead reckoning odometry with reasonable short-time performance but unreliable long-time
performance. The Good Weights (GW) algorithm described here provides a framework to adaptively
integrate dead reckoning (DR) with passive visual SLAM for continuous and accurate frame-level pose
estimation. Importantly, it describes how all modules in a comprehensive SLAM system must be
modified to incorporate DR into its design. Adaptive weighting increases DR influence when visual
tracking is unreliable and reduces when visual feature information is strong, maintaining pose track
without overreliance on DR. Good Weights yields a practical solution for mobile navigation that
improves visual SLAM performance and robustness. Experiments on collected datasets and in real-world
deployment demonstrate the benefits of Good Weights.

## Key concepts

- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/0472 - Good Weights - Proactive, Adaptive Dead Reckoning Fusion for Continuous and Robust Visual SLAM]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yanwei Du, Jing-Chen Peng, Patricio A. Vela

