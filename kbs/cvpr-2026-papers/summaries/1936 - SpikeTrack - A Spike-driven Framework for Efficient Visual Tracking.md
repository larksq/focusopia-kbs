---
doc_type: short
full_text: sources/1936 - SpikeTrack - A Spike-driven Framework for Efficient Visual Tracking.md
---

# 1936. SpikeTrack: A Spike-driven Framework for Efficient Visual Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** SpikeTrack: A Spike-driven Framework for Efficient Visual Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_SpikeTrack_A_Spike-driven_Framework_for_Efficient_Visual_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_SpikeTrack_A_Spike-driven_Framework_for_Efficient_Visual_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

Spiking Neural Networks (SNNs) promise energy-efficient vision, but applying them to RGB visual
tracking remains difficult: Existing SNN tracking frameworks either do not fully align with
spike-driven computation or do not fully leverage neurons' spatiotemporal dynamics, leading to a
trade-off between efficiency and accuracy. To address this, we introduce SpikeTrack, a spike-driven
framework for energy-efficient RGB object tracking. SpikeTrack employs a novel asymmetric design
that uses asymmetric timestep expansion and unidirectional information flow, harnessing
spatiotemporal dynamics while cutting computation. To ensure effective unidirectional information
transfer between branches, we design a memory-retrieval module inspired by neural inference
mechanisms. This module recurrently queries a compact memory initialized by the template to retrieve
target cues and sharpen target perception over time. Extensive experiments demonstrate that
SpikeTrack achieves the state-of-the-art among SNN-based trackers and remains competitive with
advanced ANN trackers. Notably, it surpasses TransT on LaSOT dataset while consuming only 1/26 of
its energy. To our knowledge, SpikeTrack is the first spike-driven framework to make RGB tracking
both accurate and energy efficient.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]
- [[concepts/visual-tracking|Visual Tracking]]

## Source note

- [[sources/1936 - SpikeTrack - A Spike-driven Framework for Efficient Visual Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Qiuyang, Cheng, Jiujun, Mao, Qichao, Liu, Cong, Fang, Yu, Li, Yuhong, Ge, Mengying, Gao, Shangce

