---
doc_type: short
full_text: sources/0125 - An HMDP-MPC Decision-Making Framework with Adaptive Safety Margins and Hysteresis for Autonomous Driving.md
---

# 0125. An HMDP-MPC Decision-Making Framework with Adaptive Safety Margins and Hysteresis for Autonomous Driving

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** An HMDP-MPC Decision-Making Framework with Adaptive Safety Margins and Hysteresis for Autonomous Driving
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.17802v1
- PDF: https://arxiv.org/pdf/2603.17802v1

## Abstract-backed summary

This paper presents a unified decision-making framework that integrates Hybrid Markov Decision
Processes (HMDPs) with Model Predictive Control (MPC), augmented by velocity-dependent safety
margins and a prediction-aware hysteresis mechanism. Both the ego and surrounding vehicles are
modeled as HMDPs, allowing discrete maneuver transition and kinematic evolution to be jointly
considered within the MPC optimization. Safety margins derived from the Intelligent Driver Model
(IDM) adapt to traffic context but vary with speed, which can cause oscillatory decisions and
velocity fluctuations. To mitigate this, we propose a frozen-release hysteresis mechanism with
distinct trigger and release thresholds, effectively enlarging the reaction buffer and suppressing
oscillations. Decision continuity is further safeguarded by a two-layer recovery scheme: a global
bounded relaxation tied to IDM margins and a deterministic fallback policy. The framework is
evaluated through a case study, an ablation against a no-hysteresis baseline, and largescale
randomized experiments across 18 traffic settings. Across 8,050 trials, it achieves a collision rate
of only 0.05%, with 98.77% of decisions resolved by nominal MPC and minimal reliance on relaxation
or fallback. These results demonstrate the robustness and adaptability of the proposed
decision-making framework in heterogeneous traffic conditions.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0125 - An HMDP-MPC Decision-Making Framework with Adaptive Safety Margins and Hysteresis for Autonomous Driving]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Siyuan Li, Chengyuan Liu, Wen-Hua Chen

