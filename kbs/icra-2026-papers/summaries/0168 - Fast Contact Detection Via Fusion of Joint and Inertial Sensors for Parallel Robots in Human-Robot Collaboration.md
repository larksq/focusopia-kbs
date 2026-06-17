---
doc_type: short
full_text: sources/0168 - Fast Contact Detection Via Fusion of Joint and Inertial Sensors for Parallel Robots in Human-Robot Collaboration.md
---

# 0168. Fast Contact Detection Via Fusion of Joint and Inertial Sensors for Parallel Robots in Human-Robot Collaboration

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Fast Contact Detection Via Fusion of Joint and Inertial Sensors for Parallel Robots in Human-Robot Collaboration
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.08334v2
- PDF: https://arxiv.org/pdf/2505.08334v2

## Abstract-backed summary

Fast contact detection is crucial for safe human-robot collaboration. Observers based on
proprioceptive information can be used for contact detection but have first-order error dynamics,
which results in delays. Sensor fusion based on inertial measurement units (IMUs) consisting of
accelerometers and gyroscopes is advantageous for reducing delays. The acceleration estimation
enables the direct calculation of external forces. For serial robots, the installation of multiple
accelerometers and gyroscopes is required for dynamics modeling since the joint coordinates are the
minimal coordinates. Alternatively, parallel robots (PRs) offer the potential to use only one IMU on
the end-effector platform, which already presents the minimal coordinates of the PR. This work
introduces a sensor-fusion method for contact detection using encoders and only one low-cost,
consumer-grade IMU for a PR. The end-effector accelerations are estimated by an extended Kalman
filter and incorporated into the dynamics to calculate external forces. In real-world experiments
with a planar PR, we demonstrate that this approach reduces the detection duration by up to 50%
compared to a momentum observer and enables the collision and clamping detection within 3-39ms.

## Key concepts

- [[concepts/enables-robots|Enables Robots]]
- [[concepts/inertial-measurement|Inertial Measurement]]
- [[concepts/inertial-measurement-unit-imu|Inertial Measurement Unit Imu]]
- [[concepts/robot-collaboration|Robot Collaboration]]

## Source note

- [[sources/0168 - Fast Contact Detection Via Fusion of Joint and Inertial Sensors for Parallel Robots in Human-Robot Collaboration]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Aran Mohammad, Jan Piosik, Dustin Lehmann, Thomas Seel, Moritz Schappler

