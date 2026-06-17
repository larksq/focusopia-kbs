---
doc_type: short
full_text: sources/0020 - Dr-PoGO - Direct Radar Pose-Graph Optimization.md
---

# 0020. Dr-PoGO: Direct Radar Pose-Graph Optimization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Dr-PoGO: Direct Radar Pose-Graph Optimization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.04806v1
- PDF: https://arxiv.org/pdf/2605.04806v1

## Abstract-backed summary

This paper introduces Dr-PoGO, a method for Simultaneous Localization And Mapping (SLAM) using a 2D
spinning radar. Unlike cameras or lidars that require line-of-sight, millimetre-wave radars can
`see' through dust, falling snow, rain, etc. Accordingly, it is a great modality for robust
perception regardless of the weather conditions. While most existing radar-based SLAM methods rely
on the extraction of point clouds or features to perform ego-motion estimation, Dr-PoGO leverages
direct registration techniques for odometry (DRO) and loop-closure registration. An off-the-shelf
radar-focused place recognition algorithm, RaPlace, provides loop-closure candidates. As RaPlace
does not provide relative transformations, Dr-PoGO introduces a coarse-to-fine registration that
uses visual features and descriptors to obtain an initial guess for the direct transformation
refinement. The global trajectory is optimized in a pose-graph optimization. Dr-PoGO demonstrates
state-of-the-art performance over 300km of data in various real-world automotive environments. Our
implementation is publicly available: https://github.com/utiasASRL/dr_pogo.

## Key concepts

- [[concepts/does-not|Does Not]]
- [[concepts/mapping-slam|Mapping SLAM]]
- [[concepts/most-existing|Most Existing]]
- [[concepts/pose-estimation|Pose Estimation]]

## Source note

- [[sources/0020 - Dr-PoGO - Direct Radar Pose-Graph Optimization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Cedric Le Gentil, Weican Li, Leonardo Brizi, Timothy D. Barfoot

