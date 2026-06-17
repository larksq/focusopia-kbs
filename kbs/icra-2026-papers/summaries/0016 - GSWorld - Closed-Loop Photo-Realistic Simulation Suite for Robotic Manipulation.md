---
doc_type: short
full_text: sources/0016 - GSWorld - Closed-Loop Photo-Realistic Simulation Suite for Robotic Manipulation.md
---

# 0016. GSWorld: Closed-Loop Photo-Realistic Simulation Suite for Robotic Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GSWorld: Closed-Loop Photo-Realistic Simulation Suite for Robotic Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.20813v1
- PDF: https://arxiv.org/pdf/2510.20813v1

## Abstract-backed summary

This paper presents GSWorld, a robust, photo-realistic simulator for robotics manipulation that
combines 3D Gaussian Splatting with physics engines. Our framework advocates "closing the loop" of
developing manipulation policies with reproducible evaluation of policies learned from real-robot
data and sim2real policy training without using real robots. To enable photo-realistic rendering of
diverse scenes, we propose a new asset format, which we term GSDF (Gaussian Scene Description File),
that infuses Gaussian-on-Mesh representation with robot URDF and other objects. With a streamlined
reconstruction pipeline, we curate a database of GSDF that contains 3 robot embodiments for
single-arm and bimanual manipulation, as well as more than 40 objects. Combining GSDF with physics
engines, we demonstrate several immediate interesting applications: (1) learning zero-shot sim2real
pixel-to-action manipulation policy with photo-realistic rendering, (2) automated high-quality
DAgger data collection for adapting policies to deployment environments, (3) reproducible
benchmarking of real-robot manipulation policies in simulation, (4) simulation data collection by
virtual teleoperation, and (5) zero-shot sim2real visual reinforcement learning. Website:
https://3dgsworld.github.io/.

## Key concepts

- [[concepts/closed-loop|Closed Loop]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/manipulation-this|Manipulation This]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0016 - GSWorld - Closed-Loop Photo-Realistic Simulation Suite for Robotic Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Guangqi Jiang, Haoran Chang, Ri-Zhao Qiu, Yutong Liang, Mazeyu Ji, Jiyue Zhu, Zhao Dong, Xueyan Zou, Xiaolong Wang

