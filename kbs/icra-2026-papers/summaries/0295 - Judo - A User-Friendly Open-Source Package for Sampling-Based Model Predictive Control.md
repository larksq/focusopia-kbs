---
doc_type: short
full_text: sources/0295 - Judo - A User-Friendly Open-Source Package for Sampling-Based Model Predictive Control.md
---

# 0295. Judo: A User-Friendly Open-Source Package for Sampling-Based Model Predictive Control

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Judo: A User-Friendly Open-Source Package for Sampling-Based Model Predictive Control
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.17184v1
- PDF: https://arxiv.org/pdf/2506.17184v1

## Abstract-backed summary

Recent advancements in parallel simulation and successful robotic applications are spurring a
resurgence in sampling-based model predictive control. To build on this progress, however, the
robotics community needs common tooling for prototyping, evaluating, and deploying sampling-based
controllers. We introduce Judo, a software package designed to address this need. To facilitate
rapid prototyping and evaluation, Judo provides robust implementations of common sampling-based MPC
algorithms and standardized benchmark tasks. It further emphasizes usability with simple but
extensible interfaces for controller and task definitions, asynchronous execution for
straightforward simulation-to-hardware transfer, and a highly customizable interactive GUI for
tuning controllers interactively. While written in Python, the software leverages MuJoCo as its
physics backend to achieve real-time performance, which we validate across both consumer and
server-grade hardware. Code at https://github.com/bdaiinstitute/judo.

## Key concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0295 - Judo - A User-Friendly Open-Source Package for Sampling-Based Model Predictive Control]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Albert H. Li, Brandon Hung, Aaron D. Ames, Jiuguang Wang, Simon Le Cleac'h, Preston Culbertson

