---
doc_type: short
full_text: sources/0375 - Mind the Gap - Transferring Labels to Align Object Detection Datasets.md
---

# 0375. Mind the Gap: Transferring Labels to Align Object Detection Datasets

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mind the Gap: Transferring Labels to Align Object Detection Datasets
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kennerley_Mind_the_Gap_Transferring_Labels_to_Align_Object_Detection_Datasets_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kennerley_Mind_the_Gap_Transferring_Labels_to_Align_Object_Detection_Datasets_CVPR_2026_paper.pdf

## Abstract-backed summary

Combining multiple object detection datasets offers a path to improved model generalisation but is
hindered by inconsistencies in class semantics and bounding box annotations. Some methods to address
this assume shared label taxonomies and address only spatial inconsistencies; others require manual
relabelling, or produce a unified label space, which may be unsuitable when a fixed target label
space is required. We propose Label-Aligned Transfer (LAT), a label transfer framework that
systematically projects annotations from diverse source datasets into the label space of a target
dataset. LAT begins by training dataset-specific detectors to generate pseudo-labels, which are then
combined with ground-truth annotations via a Privileged Proposal Generator (PPG) that replaces the
region proposal network in two-stage detectors. To further refine region features and address
pseudo-label noise, a Semantic Feature Fusion (SFF) module injects class-aware context and features
from overlapping proposals using a confidence-weighted attention mechanism. This pipeline preserves
dataset-specific annotation granularity while enabling many-to-one label space transfer across
heterogeneous datasets, resulting in a semantically and spatially aligned representation suitable
for training a downstream detector. LAT thus jointly addresses both class-level misalignments and
bounding box inconsistencies without relying on shared label spaces or manual re-annotation. Across
multiple benchmarks, LAT demonstrates consistent improvements in detection performance, achieving
gains of up to +8.4 AP over baseline methods.

## Key concepts

- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/0375 - Mind the Gap - Transferring Labels to Align Object Detection Datasets]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kennerley, Mikhail, Aviles-Rivero, Angelica I., Schönlieb, Carola-Bibiane, Tan, Robby T.

