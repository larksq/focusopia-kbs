---
doc_type: short
full_text: sources/0716 - Agility Meets Stability - Versatile Humanoid Control with Heterogeneous Data.md
---

# 0716. Agility Meets Stability: Versatile Humanoid Control with Heterogeneous Data

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Agility Meets Stability: Versatile Humanoid Control with Heterogeneous Data
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.17373v3
- PDF: https://arxiv.org/pdf/2511.17373v3

## Abstract-backed summary

Humanoid robots are envisioned to perform a wide range of tasks in human-centered environments,
requiring controllers that combine agility with robust balance. Recent advances in locomotion and
whole-body tracking have enabled impressive progress in either agile dynamic skills or
stability-critical behaviors, but existing methods remain specialized, focusing on one capability
while compromising the other. In this work, we introduce AMS (Agility Meets Stability), the first
framework that unifies both dynamic motion tracking and extreme balance maintenance in a single
policy. Our key insight is to leverage heterogeneous data sources: human motion capture datasets
that provide rich, agile behaviors, and physically constrained synthetic balance motions that
capture stability configurations. To reconcile the divergent optimization goals of agility and
stability, we design a hybrid reward scheme that applies general tracking objectives across all data
while injecting balance-specific priors only into synthetic motions. Further, an adaptive learning
strategy with performance-driven sampling and motion-specific reward shaping enables efficient
training across diverse motion distributions. We validate AMS extensively in simulation and on a
real Unitree G1 humanoid. Experiments demonstrate that a single policy can execute agile skills such
as dancing and running, while also performing zero-shot extreme balance motions like Ip Man's Squat,
highlighting AMS as a versatile control paradigm for future humanoid applications.

## Key concepts

- [[concepts/have-enabled|Have Enabled]]
- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]

## Source note

- [[sources/0716 - Agility Meets Stability - Versatile Humanoid Control with Heterogeneous Data]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yixuan Pan, Ruoyi Qiao, Li Chen, Kashyap Chitta, Liang Pan, Haoguang Mai, Qingwen Bu, Hao Zhao, Cunyuan Zheng, Ping Luo, Hongyang Li

