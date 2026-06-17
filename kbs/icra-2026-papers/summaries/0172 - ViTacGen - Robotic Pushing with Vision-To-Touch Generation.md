---
doc_type: short
full_text: sources/0172 - ViTacGen - Robotic Pushing with Vision-To-Touch Generation.md
---

# 0172. ViTacGen: Robotic Pushing with Vision-To-Touch Generation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ViTacGen: Robotic Pushing with Vision-To-Touch Generation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.14117v2
- PDF: https://arxiv.org/pdf/2510.14117v2

## Abstract-backed summary

Robotic pushing is a fundamental manipulation task that requires tactile feedback to capture subtle
contact forces and dynamics between the end-effector and the object. However, real tactile sensors
often face hardware limitations such as high costs and fragility, and deployment challenges
involving calibration and variations between different sensors, while vision-only policies struggle
with satisfactory performance. Inspired by humans' ability to infer tactile states from vision, we
propose ViTacGen, a novel robot manipulation framework designed for visual robotic pushing with
vision-to-touch generation in reinforcement learning to eliminate the reliance on high-resolution
real tactile sensors, enabling effective zero-shot deployment on visual-only robotic systems.
Specifically, ViTacGen consists of an encoder-decoder vision-to-touch generation network that
generates contact depth images, a standardized tactile representation, directly from visual image
sequence, followed by a reinforcement learning policy that fuses visual-tactile data with
contrastive learning based on visual and generated tactile observations. We validate the
effectiveness of our approach in both simulation and real world experiments, demonstrating its
superior performance and achieving a success rate of up to 86\%.

## Key concepts

- [[concepts/end-effector|End Effector]]
- [[concepts/high-resolution|High Resolution]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/robotic-systems|Robotic Systems]]

## Source note

- [[sources/0172 - ViTacGen - Robotic Pushing with Vision-To-Touch Generation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhiyuan Wu, Yijiong Lin, Yongqiang Zhao, Xuyang Zhang, Zhuo Chen, Nathan Lepora, Shan Luo

