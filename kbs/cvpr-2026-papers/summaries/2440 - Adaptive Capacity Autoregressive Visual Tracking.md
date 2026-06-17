---
doc_type: short
full_text: sources/2440 - Adaptive Capacity Autoregressive Visual Tracking.md
---

# 2440. Adaptive Capacity Autoregressive Visual Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** Adaptive Capacity Autoregressive Visual Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_Adaptive_Capacity_Autoregressive_Visual_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_Adaptive_Capacity_Autoregressive_Visual_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

We present ARTrack-AC, a new step in the autoregressive tracking paradigm that introduces adaptive
capacity inference to achieve both temporal consistency and dynamic efficiency. While existing
autoregressive trackers predict object states sequentially with fixed inference capacity, they fail
to accommodate the fluctuating temporal difficulty of real videos. ARTrack-AC addresses this
limitation by equipping the tracker with the ability to modulate its inference capacity over time. A
diffusion-based difficulty estimator anticipates the stability of upcoming segments, guiding a
controller to switch between an accurate (high-capacity) and an efficient (low-capacity) mode while
maintaining autoregressive consistency. This system-level autoregression extends conventional
sequence modeling beyond "what to predict" toward "how to predict," forming a self-regulated
tracking process that aligns inference cost with temporal complexity. Despite its simplicity,
ARTrack-AC achieves state-of-the-art accuracy-speed trade-off on major benchmarks--66.7% AUC on
LaSOT and 47.5% AUC on LaSOText--running 2.9xfaster than its predecessor.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-tracking|Visual Tracking]]

## Source note

- [[sources/2440 - Adaptive Capacity Autoregressive Visual Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Tong, Bai, Yifan, Liang, Shiyi, Niu, Ruigang, Wei, Xing

