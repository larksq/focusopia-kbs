---
doc_type: short
full_text: sources/0030 - Semantic Landmark Particle Filter for Robot Localisation in Vineyards.md
---

# 0030. Semantic Landmark Particle Filter for Robot Localisation in Vineyards

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** Semantic Landmark Particle Filter for Robot Localisation in Vineyards
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.10847v1
- PDF: https://arxiv.org/pdf/2603.10847v1

## Abstract-backed summary

Reliable localisation in vineyards is hindered by row-level perceptual aliasing: parallel crop rows
produce nearly identical LiDAR observations, causing geometry-only and vision-based SLAM systems to
converge towards incorrect corridors, particularly during headland transitions. We present a
Semantic Landmark Particle Filter (SLPF) that integrates trunk and pole landmark detections with 2D
LiDAR within a probabilistic localisation framework. Detected trunks are converted into semantic
walls, forming structural row boundaries embedded in the measurement model to improve discrimination
between adjacent rows. GNSS is incorporated as a lightweight prior that stabilises localisation when
semantic observations are sparse. Field experiments in a 10-row vineyard demonstrate consistent
improvements over geometry-only (AMCL), vision-based (RTAB-Map), and GNSS baselines. Compared to
AMCL, SLPF reduces Absolute Pose Error by 22% and 65% across two traversal directions; relative to a
NoisyGNSS baseline, APE decreases by 65% and 61%. Row correctness improves from 0.67 to 0.73, while
mean cross-track error decreases from 1.40 m to 1.26 m. These results show that embedding row-level
structural semantics within the measurement model enables robust localisation in highly repetitive
outdoor agricultural environments.

## Key concepts

- [[concepts/aerial-robot-that|Aerial Robot That]]
- [[concepts/aerial-robot-that-location|Aerial Robot That Location]]
- [[concepts/aliasing-parallel-crop|Aliasing Parallel Crop]]
- [[concepts/aliasing-parallel-crop-rows|Aliasing Parallel Crop Rows]]

## Source note

- [[sources/0030 - Semantic Landmark Particle Filter for Robot Localisation in Vineyards]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Rajitha de Silva, Jonathan Cox, James R. Heselden, Marija Popović, Cesar Cadena, Riccardo Polvara

