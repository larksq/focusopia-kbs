---
doc_type: short
full_text: sources/0127 - Robot Control Stack - A Lean Ecosystem for Robot Learning at Scale.md
---

# 0127. Robot Control Stack: A Lean Ecosystem for Robot Learning at Scale

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Robot Control Stack: A Lean Ecosystem for Robot Learning at Scale
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.14932v2
- PDF: https://arxiv.org/pdf/2509.14932v2

## Abstract-backed summary

Vision-Language-Action models (VLAs) mark a major shift in robot learning. They replace specialized
architectures and task-tailored components of expert policies with large-scale data collection and
setup-specific fine-tuning. In this machine learning-focused workflow that is centered around models
and scalable training, traditional robotics software frameworks become a bottleneck, while robot
simulations offer only limited support for transitioning from and to real-world experiments. In this
work, we close this gap by introducing Robot Control Stack (RCS), a lean ecosystem designed from the
ground up to support research in robot learning with large-scale generalist policies. At its core,
RCS features a modular and easily extensible layered architecture with a unified interface for
simulated and physical robots, facilitating sim-to-real transfer. Despite its minimal footprint and
dependencies, it offers a complete feature set, enabling both real-world experiments and large-scale
training in simulation. Our contribution is twofold: First, we introduce the architecture of RCS and
explain its design principles. Second, we evaluate its usability and performance along the
development cycle of VLA and RL policies. Our experiments also provide an extensive evaluation of
Octo, OpenVLA, and Pi Zero on multiple robots and shed light on how simulation data can improve
real-world policy performance. Our code, datasets, weights, and videos are available at:
https://robotcontrolstack.github.io/

## Key concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/language-action|Language Action]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/robot-policies|Robot Policies]]

## Source note

- [[sources/0127 - Robot Control Stack - A Lean Ecosystem for Robot Learning at Scale]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Tobias Jülg, Pierre Krack, Seongjin Bien, Yannik Blei, Khaled Gamal, Ken Nakahara, Johannes Hechtl, Roberto Calandra, Wolfram Burgard, Florian Walter

