---
doc_type: source
venue: ICRA 2026
paper_index: 980
---

# 0980. SAVMap: Structure-Aided Visual Mapping of Large-Scale 2.5D Manhattan Wireframes from Panoramic Video

## Provenance

- arXiv: http://arxiv.org/abs/2606.01939v1
- PDF: https://arxiv.org/pdf/2606.01939v1
- Authors: Howard Huang, Bharath Surianarayanan, Keifer Lee, Chenyu Wang, Chen Feng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0980 - SAVMap - Structure-Aided Visual Mapping of Large-Scale 2.5D Manhattan Wireframes from Panoramic Video]]

## Concepts

- [[concepts/localization-mapping|Localization Mapping]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/simultaneous-localization-mapping|Simultaneous Localization Mapping]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Abstract

Precise 3D representations of industrial environments enable tasks such as robot localization and
digital twin generation. We propose SAVMap, a method for generating a semantic wireframe map of
warehouse shelf and light structures using only a panoramic video camera as the sensor input.
Sequences of rectified images with shelf and ceiling-facing views are extracted from a panoramic
video captured along the warehouse aisles. Using a semantic segmentation network front end, a set of
sparse, semantic structure feature points (e.g., corners of shelf structures, centers of lights) are
extracted from each image and tracked across the sequences. By accounting for real-world geometric
relationships among the points such as Manhattan grids, a constrained structure-from-motion
algorithm yields the 3D points that form a wireframe map. We demonstrate the scalability and
accuracy of our proposal in a warehouse with 46 shelving rows, each with faces spanning 55\,m by
7\,m. From an hour of panoramic video content, we create wireframe maps for over 5000 shelf elements
across the rows, achieving an aggregate mean absolute error of 4.8\,cm with respect to ground-truth.

