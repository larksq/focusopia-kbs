---
doc_type: short
full_text: sources/1207 - VistaBot - View-Robust Robot Manipulation Via Spatiotemporal-Aware View Synthesis.md
---

# 1207. VistaBot: View-Robust Robot Manipulation Via Spatiotemporal-Aware View Synthesis

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** VistaBot: View-Robust Robot Manipulation Via Spatiotemporal-Aware View Synthesis
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.21914v1
- PDF: https://arxiv.org/pdf/2604.21914v1

## Abstract-backed summary

Recently, end-to-end robotic manipulation models have gained significant attention for their
generalizability and scalability. However, they often suffer from limited robustness to camera
viewpoint changes when training with a fixed camera. In this paper, we propose VistaBot, a novel
framework that integrates feed-forward geometric models with video diffusion models to achieve
view-robust closed-loop manipulation without requiring camera calibration at test time. Our approach
consists of three key components: 4D geometry estimation, view synthesis latent extraction, and
latent action learning. VistaBot is integrated into both action-chunking (ACT) and diffusion-based
($π_0$) policies and evaluated across simulation and real-world tasks. We further introduce the View
Generalization Score (VGS) as a new metric for comprehensive evaluation of cross-view
generalization. Results show that VistaBot improves VGS by 2.79$\times$ and 2.63$\times$ over ACT
and $π_0$, respectively, while also achieving high-quality novel view synthesis. Our contributions
include a geometry-aware synthesis model, a latent action planner, a new benchmark metric, and
extensive validation across diverse environments. The code and models will be made publicly
available.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/1207 - VistaBot - View-Robust Robot Manipulation Via Spatiotemporal-Aware View Synthesis]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Songen Gu, Yuhang Zheng, Weize Li, Yupeng Zheng, Yating Feng, Xiang Li, Yilun Chen, Pengfei Li, Wenchao Ding

