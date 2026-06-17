---
doc_type: short
full_text: sources/2220 - GMT - Effective Global Framework for Multi-Camera Multi-Target Tracking.md
---

# 2220. GMT: Effective Global Framework for Multi-Camera Multi-Target Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** GMT: Effective Global Framework for Multi-Camera Multi-Target Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhen_GMT_Effective_Global_Framework_for_Multi-Camera_Multi-Target_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhen_GMT_Effective_Global_Framework_for_Multi-Camera_Multi-Target_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing Multi-Camera Multi-Target (MCMT) tracking models typically adopt a two-stage framework,
involving single-camera tracking followed by inter-camera tracking. However, in this paradigm, the
use of multiple views is confined to recovering missed matches in the first stage, providing a
limited contribution to overall tracking. To address this issue, we propose a novel global MCMT
tracking framework termed GMT, which effectively leverages the advantage of multi-view by performing
global-level trajectory-target matching. Specifically, instead of assigning trajectories
independently for each view, we propose a Cross-View Feature Consistency Enhancement(CFCE) module to
reduce the feature discrepancies across different views, and encode the same historical targets
across different views as global trajectories. The Global Trajectory Associate (GTA) module is then
introduced to associate new targets to global trajectories, allowing the model to jointly exploit
both intra-view and inter-view cues during tracking. Compared with the two-stage framework, the GMT
achieves significant improvements on existing datasets, with gains of up to 13.1% in CVMA in and
19.2% in CVIDF1. Moreover, we present VisionTrack, a high-quality, large-scale MCMT dataset
encompassing diverse scenes with varying illumination and target distributions, providing
significantly greater diversity than existing datasets. Our code and dataset will be released at
https://github.com/FoxCanned/GMT.

## Key concepts

- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/2220 - GMT - Effective Global Framework for Multi-Camera Multi-Target Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhen, Yihao, Xu, Mingyue, Wang, Qiang, Fan, Baojie, Dong, Jiahua, Zhao, Tinghui, Fan, Huijie

