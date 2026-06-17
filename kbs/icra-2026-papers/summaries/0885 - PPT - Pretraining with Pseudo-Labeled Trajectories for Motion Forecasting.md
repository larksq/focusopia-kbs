---
doc_type: short
full_text: sources/0885 - PPT - Pretraining with Pseudo-Labeled Trajectories for Motion Forecasting.md
---

# 0885. PPT: Pretraining with Pseudo-Labeled Trajectories for Motion Forecasting

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** PPT: Pretraining with Pseudo-Labeled Trajectories for Motion Forecasting
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2412.06491v3
- PDF: https://arxiv.org/pdf/2412.06491v3

## Abstract-backed summary

Accurately predicting how agents move in dynamic scenes is essential for safe autonomous driving.
State-of-the-art motion forecasting models rely on datasets with manually annotated or
post-processed trajectories. However, building these datasets is costly, generally manual, hard to
scale, and lacks reproducibility. They also introduce domain gaps that limit generalization across
environments. We introduce PPT (Pretraining with Pseudo-labeled Trajectories), a simple and scalable
pretraining framework that uses unprocessed and diverse trajectories automatically generated from
off-the-shelf 3D detectors and tracking. Unlike data annotation pipelines aiming for clean,
single-label annotations, PPT is a pretraining framework embracing off-the-shelf trajectories as
useful signals for learning robust representations. With optional finetuning on a small amount of
labeled data, models pretrained with PPT achieve strong performance across standard benchmarks,
particularly in low-data regimes, and in cross-domain, end-to-end, and multi-class settings. PPT is
easy to implement and improves generalization in motion forecasting.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/aware-motion|Aware Motion]]
- [[concepts/motion-planning|Motion Planning]]

## Source note

- [[sources/0885 - PPT - Pretraining with Pseudo-Labeled Trajectories for Motion Forecasting]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yihong Xu, Yuan Yin, Éloi Zablocki, Tuan-Hung Vu, Alexandre Boulch, Matthieu Cord

