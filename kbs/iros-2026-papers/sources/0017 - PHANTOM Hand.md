---
doc_type: source
venue: IROS 2026
paper_index: 17
---

# 0017. PHANTOM Hand

## Provenance

- arXiv: http://arxiv.org/abs/2603.23152v1
- PDF: https://arxiv.org/pdf/2603.23152v1
- Authors: Teng Yan, Jiongxu Chen, Qixiang Hua, Yue Yu, Zihang Wang, Yaohua Liu, Bingzhuo Zhong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0017 - PHANTOM Hand]]

## Concepts

- [[concepts/adaptive-grasping|Adaptive Grasping]]
- [[concepts/adaptive-grasping-but|Adaptive Grasping But]]
- [[concepts/adaptive-grasping-but-often|Adaptive Grasping But Often]]
- [[concepts/address-this|Address This]]

## Abstract

Tendon-driven underactuated hands excel in adaptive grasping but often suffer from kinematic
unpredictability and highly non-linear force transmission. This ambiguity limits their ability to
perform precise free-motion shaping and deliver reliable payloads for complex manipulation tasks. To
address this, we introduce the PHANTOM Hand (Hybrid Precision-Augmented Compliance): a modular, 1:1
human-scale system featuring 6 actuators and 15 degrees of freedom (DoFs). We propose a unified
framework that bridges the gap between precise analytic shaping and robust compliant grasping. By
deriving a sparse mapping from physical geometry and integrating a mechanics-based compensation
model, we effectively suppress kinematic drift caused by spring counter-tension and tendon
elasticity. This approach achieves sub-degree kinematic reproducibility for free-motion planning
while retaining the inherent mechanical compliance required for stable physical interaction.
Experimental validation confirms the system's capabilities through (1) kinematic analysis verifying
sub-degree global accuracy across the workspace; (2) static expressibility tests demonstrating
complex hand gestures; (3) diverse grasping experiments covering power, precision, and tool-use
categories; and (4) quantitative fingertip force characterization. The results demonstrate that the
PHANTOM hand successfully combines analytic kinematic precision with continuous, predictable force
output, significantly expanding the payload and dexterity of underactuated hands. To drive the
development of the underactuated manipulation ecosystem, all hardware designs and control scripts
are fully open-sourced for community engagement.

