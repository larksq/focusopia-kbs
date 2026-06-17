---
doc_type: short
full_text: sources/0076 - CFEAR-Teach-And-Repeat - Fast and Accurate Radar-Only Localization.md
---

# 0076. CFEAR-Teach-And-Repeat: Fast and Accurate Radar-Only Localization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** CFEAR-Teach-And-Repeat: Fast and Accurate Radar-Only Localization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.06501v1
- PDF: https://arxiv.org/pdf/2603.06501v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/localization-mapping|Localization Mapping]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/simultaneous-localization-mapping|Simultaneous Localization Mapping]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/0076 - CFEAR-Teach-And-Repeat - Fast and Accurate Radar-Only Localization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Maximilian Hilger, Daniel Adolfsson, Ralf Becker, Henrik Andreasson, Achim J. Lilienthal

