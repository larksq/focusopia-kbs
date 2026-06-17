---
doc_type: source
venue: ICRA 2026
paper_index: 145
---

# 0145. Fluoroscopy-Constrained Magnetic Robot Control Via Zernike-Based Field Modeling and Nonlinear MPC

## Provenance

- arXiv: http://arxiv.org/abs/2602.15357v1
- PDF: https://arxiv.org/pdf/2602.15357v1
- Authors: Xinhao Chen, Hongkun Yao, Anuruddha Bhattacharjee, Suraj Raval, Lamar O. Mair, Yancy Diaz-Mercado, Axel Krieger
- Local PDF: not downloaded

## Linked summary

- [[summaries/0145 - Fluoroscopy-Constrained Magnetic Robot Control Via Zernike-Based Field Modeling and Nonlinear MPC]]

## Concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/robot-control|Robot Control]]

## Abstract

Magnetic actuation enables surgical robots to navigate complex anatomical pathways while reducing
tissue trauma and improving surgical precision. However, clinical deployment is limited by the
challenges of controlling such systems under fluoroscopic imaging, which provides low frame rate and
noisy pose feedback. This paper presents a control framework that remains accurate and stable under
such conditions by combining a nonlinear model predictive control (NMPC) framework that directly
outputs coil currents, an analytically differentiable magnetic field model based on Zernike
polynomials, and a Kalman filter to estimate the robot state. Experimental validation is conducted
with two magnetic robots in a 3D-printed fluid workspace and a spine phantom replicating drug
delivery in the epidural space. Results show the proposed control method remains highly accurate
when feedback is downsampled to 3 Hz with added Gaussian noise (sigma = 2 mm), mimicking clinical
fluoroscopy. In the spine phantom experiments, the proposed method successfully executed a drug
delivery trajectory with a root mean square (RMS) position error of 1.18 mm while maintaining safe
clearance from critical anatomical boundaries.

