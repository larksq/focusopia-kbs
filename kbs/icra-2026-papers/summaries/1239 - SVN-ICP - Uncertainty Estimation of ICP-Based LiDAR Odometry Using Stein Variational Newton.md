---
doc_type: short
full_text: sources/1239 - SVN-ICP - Uncertainty Estimation of ICP-Based LiDAR Odometry Using Stein Variational Newton.md
---

# 1239. SVN-ICP: Uncertainty Estimation of ICP-Based LiDAR Odometry Using Stein Variational Newton

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SVN-ICP: Uncertainty Estimation of ICP-Based LiDAR Odometry Using Stein Variational Newton
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.08069v2
- PDF: https://arxiv.org/pdf/2509.08069v2

## Abstract-backed summary

This letter introduces SVN-ICP, a novel Iterative Closest Point (ICP) algorithm with uncertainty
estimation that leverages Stein Variational Newton (SVN) on manifold. Designed specifically for
fusing LiDAR odometry in multisensor systems, the proposed method ensures accurate pose estimation
and consistent noise parameter inference, even in LiDAR-degraded environments. By approximating the
posterior distribution using particles within the Stein Variational Inference framework, SVN-ICP
eliminates the need for explicit noise modeling or manual parameter tuning. To evaluate its
effectiveness, we integrate SVN-ICP into a simple error-state Kalman filter alongside an IMU and
test it across multiple datasets spanning diverse environments and robot types. Extensive
experimental results demonstrate that our approach outperforms best-in-class methods on challenging
scenarios while providing reliable uncertainty estimates.

## Key concepts

- [[concepts/inertial-odometry|Inertial Odometry]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/state-estimation|State Estimation]]
- [[concepts/that-leverages|That Leverages]]

## Source note

- [[sources/1239 - SVN-ICP - Uncertainty Estimation of ICP-Based LiDAR Odometry Using Stein Variational Newton]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Shiping Ma, Haoming Zhang, Marc Toussaint

