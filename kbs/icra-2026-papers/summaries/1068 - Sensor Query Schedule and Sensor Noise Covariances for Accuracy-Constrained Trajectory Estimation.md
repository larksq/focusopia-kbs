---
doc_type: short
full_text: sources/1068 - Sensor Query Schedule and Sensor Noise Covariances for Accuracy-Constrained Trajectory Estimation.md
---

# 1068. Sensor Query Schedule and Sensor Noise Covariances for Accuracy-Constrained Trajectory Estimation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Sensor Query Schedule and Sensor Noise Covariances for Accuracy-Constrained Trajectory Estimation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.16598v2
- PDF: https://arxiv.org/pdf/2602.16598v2

## Abstract-backed summary

Trajectory estimation involves determining the trajectory of a mobile robot by combining prior
knowledge about its dynamic model with noisy observations of its state obtained using sensors. The
accuracy of such a procedure is dictated by the system model fidelity and the sensor parameters,
such as the accuracy of the sensor (as represented by its noise covariance) and the rate at which it
can generate observations, referred to as the sensor query schedule. Intuitively, high-rate
measurements from accurate sensors lead to accurate trajectory estimation. However, cost and
resource constraints limit the sensor accuracy and its measurement rate. Our work's novel
contribution is the estimation of sensor schedules and sensor covariances necessary to achieve a
specific estimation accuracy. Concretely, we focus on estimating: (i) the rate or schedule with
which a sensor of known covariance must generate measurements to achieve specific estimation
accuracy, and alternatively, (ii) the sensor covariance necessary to achieve specific estimation
accuracy for a given sensor update rate. We formulate the problem of estimating these sensor
parameters as semidefinite programs, which can be solved by off-the-shelf solvers. We validate our
approach in simulation and real experiments by showing that the sensor schedules and the sensor
covariances calculated using our proposed method achieve the desired trajectory estimation accuracy.
Our method also identifies scenarios where certain estimation accuracy is unachievable with the
given system and sensor characteristics.

## Key concepts

- [[concepts/constrained-environments|Constrained Environments]]
- [[concepts/mobile-robot|Mobile Robot]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/1068 - Sensor Query Schedule and Sensor Noise Covariances for Accuracy-Constrained Trajectory Estimation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Abhishek Goudar, Angela P. Schoellig

