---
doc_type: source
venue: ICRA 2026
paper_index: 76
---

# 0076. CFEAR-Teach-And-Repeat: Fast and Accurate Radar-Only Localization

## Provenance

- arXiv: http://arxiv.org/abs/2603.06501v1
- PDF: https://arxiv.org/pdf/2603.06501v1
- Authors: Maximilian Hilger, Daniel Adolfsson, Ralf Becker, Henrik Andreasson, Achim J. Lilienthal
- Local PDF: not downloaded

## Linked summary

- [[summaries/0076 - CFEAR-Teach-And-Repeat - Fast and Accurate Radar-Only Localization]]

## Concepts

- [[concepts/localization-mapping|Localization Mapping]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/simultaneous-localization-mapping|Simultaneous Localization Mapping]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Abstract

Reliable localization in prior maps is essential for autonomous navigation, particularly under
adverse weather, where optical sensors may fail. We present CFEAR-TR, a teach-and-repeat
localization pipeline using a single spinning radar, which is designed for easily deployable,
lightweight, and robust navigation in adverse conditions. Our method localizes by jointly aligning
live scans to both stored scans from the teach mapping pass, and to a sliding window of recent live
keyframes. This ensures accurate and robust pose estimation across different seasons and weather
phenomena. Radar scans are represented using a sparse set of oriented surface points, computed from
Doppler-compensated measurements. The map is stored in a pose graph that is traversed during
localization. Experiments on the held-out test sequences from the Boreas dataset show that CFEAR-TR
can localize with an accuracy as low as 0.117 m and 0.096°, corresponding to improvements of up to
63% over the previous state of the art, while running efficiently at 29 Hz. These results
substantially narrow the gap to lidar-level localization, particularly in heading estimation. We
make the C++ implementation of our work available to the community.

