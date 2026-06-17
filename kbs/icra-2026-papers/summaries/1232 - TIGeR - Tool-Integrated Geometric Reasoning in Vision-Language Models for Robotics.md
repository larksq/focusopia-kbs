---
doc_type: short
full_text: sources/1232 - TIGeR - Tool-Integrated Geometric Reasoning in Vision-Language Models for Robotics.md
---

# 1232. TIGeR: Tool-Integrated Geometric Reasoning in Vision-Language Models for Robotics

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** TIGeR: Tool-Integrated Geometric Reasoning in Vision-Language Models for Robotics
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.07181v3
- PDF: https://arxiv.org/pdf/2510.07181v3

## Abstract-backed summary

Vision-Language Models (VLMs) have shown remarkable capabilities in spatial reasoning, yet they
remain fundamentally limited to qualitative precision and lack the computational precision required
for real-world robotics. Current approaches fail to leverage metric cues from depth sensors and
camera calibration, instead reducing geometric problems to pattern recognition tasks that cannot
deliver the centimeter-level accuracy essential for robotic manipulation. We present TIGeR
(Tool-Integrated Geometric Reasoning), a novel framework that transforms VLMs from perceptual
estimators to geometric computers by enabling them to generate and execute precise geometric
computations through external tools. Rather than attempting to internalize complex geometric
operations within neural networks, TIGeR empowers models to recognize geometric reasoning
requirements, synthesize appropriate computational code, and invoke specialized libraries for exact
calculations. To support this paradigm, we introduce TIGeR-300K, a comprehensive
tool-invocation-oriented dataset covering point transformations, pose estimation, and spatial
compatibility verification, complete with tool invocation sequences and intermediate computations.
Through a two-stage training pipeline combining supervised fine-tuning (SFT) and reinforcement
fine-tuning (RFT) with our proposed hierarchical reward design, TIGeR achieves SOTA performance on
geometric reasoning benchmarks while demonstrating centimeter-level precision in real-world robotic
manipulation tasks.

## Key concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/have-shown|Have Shown]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/pose-estimation|Pose Estimation]]

## Source note

- [[sources/1232 - TIGeR - Tool-Integrated Geometric Reasoning in Vision-Language Models for Robotics]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yi Han, Enshen Zhou, Shanyu Rong, Jingkun An, Pengwei Wang, Zhongyuan Wang, Cheng Chi, Lu Sheng, Shanghang Zhang

