---
doc_type: short
full_text: sources/0953 - Multi-Modal Loop Closure Detection with Foundation Models in Severely Unstructured Environments.md
---

# 0953. Multi-Modal Loop Closure Detection with Foundation Models in Severely Unstructured Environments

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Multi-Modal Loop Closure Detection with Foundation Models in Severely Unstructured Environments
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.05404v1
- PDF: https://arxiv.org/pdf/2511.05404v1

## Abstract-backed summary

Robust loop closure detection is a critical component of Simultaneous Localization and Mapping
(SLAM) algorithms in GNSS-denied environments, such as in the context of planetary exploration. In
these settings, visual place recognition often fails due to aliasing and weak textures, while
LiDAR-based methods suffer from sparsity and ambiguity. This paper presents MPRF, a multimodal
pipeline that leverages transformer-based foundation models for both vision and LiDAR modalities to
achieve robust loop closure in severely unstructured environments. Unlike prior work limited to
retrieval, MPRF integrates a two-stage visual retrieval strategy with explicit 6-DoF pose
estimation, combining DINOv2 features with SALAD aggregation for efficient candidate screening and
SONATA-based LiDAR descriptors for geometric verification. Experiments on the S3LI dataset and S3LI
Vulcano dataset show that MPRF outperforms state-of-the-art retrieval methods in precision while
enhancing pose estimation robustness in low-texture regions. By providing interpretable
correspondences suitable for SLAM back-ends, MPRF achieves a favorable trade-off between accuracy,
efficiency, and reliability, demonstrating the potential of foundation models to unify place
recognition and pose estimation. Code and models will be released at github.com/DLR-RM/MPRF.

## Key concepts

- [[concepts/environments-such|Environments Such]]
- [[concepts/mapping-slam|Mapping SLAM]]
- [[concepts/multi-modal|Multi Modal]]
- [[concepts/unstructured-environments|Unstructured Environments]]

## Source note

- [[sources/0953 - Multi-Modal Loop Closure Detection with Foundation Models in Severely Unstructured Environments]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Laura Alejandra Encinar Gonzalez, John Folkesson, Rudolph Triebel, Riccardo Giubilato

