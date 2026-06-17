---
doc_type: short
full_text: sources/0515 - Towards Human-Like Robot Handwriting via Contour-Aware Generation.md
---

# 0515. Towards Human-Like Robot Handwriting via Contour-Aware Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Human-Like Robot Handwriting via Contour-Aware Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qin_Towards_Human-Like_Robot_Handwriting_via_Contour-Aware_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qin_Towards_Human-Like_Robot_Handwriting_via_Contour-Aware_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Empowering machines to simulate human handwriting is a promising research direction. Most existing
methods, however, primarily focus on reproducing the writing trajectory to capture the overall
character structure, while neglecting the critical aspect of stroke contour modeling. Consequently,
these methods struggle to generate visually realistic, human-like handwriting, limiting their
applicability in scenarios such as calligraphy robots. To address this issue, we propose a new task,
called Contour-aware Handwriting Trajectory Reconstruction (CHTR). This task presents two major
challenges: 1) Existing handwriting datasets lack stroke contour annotations, making supervised
learning difficult; 2) Previous methods are unable to recover stroke contour and preserve the
overall character structure jointly. To address the dataset limitation, we present CHTR-110K, a
large-scale character dataset with refined stroke contour annotations. To tackle the technical
challenge, we propose Graph-based Handwriting Trajectory Reconstruction (G-HTR), a novel method
using contour-aware graphs to jointly model stroke contour and character structure. We use a Graph
Neural Network to capture structural relationships among nodes and introduce a multi-scale graph
learning strategy to encode both fine-grained stroke details and global character structure.
Extensive experiments verify the effectiveness of G-HTR, outperforming previous state-of-the-art
methods on both our CHTR-110K and the widely-used CASIA-OLHWDB dataset. G-HTR further shows strong
real-world results when deployed on robots, confirming its practical value. To support future
research, we will release source code and dataset.

## Key concepts

- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0515 - Towards Human-Like Robot Handwriting via Contour-Aware Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qin, Yutao, Dai, Gang, Zhang, Yifan, Han, Youwei, He, Qisheng, Huang, Shuangping

