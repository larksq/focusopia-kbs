---
doc_type: short
full_text: sources/2540 - PRISM - Video Dataset Condensation with Progressive Refinement and Insertion for Sparse Motion.md
---

# 2540. PRISM: Video Dataset Condensation with Progressive Refinement and Insertion for Sparse Motion

**Source type:** CVPR 2026 accepted paper
**Paper title:** PRISM: Video Dataset Condensation with Progressive Refinement and Insertion for Sparse Motion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_PRISM_Video_Dataset_Condensation_with_Progressive_Refinement_and_Insertion_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_PRISM_Video_Dataset_Condensation_with_Progressive_Refinement_and_Insertion_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Video dataset condensation aims to reduce the immense computational cost of video processing.
However, it faces a fundamental challenge regarding the inseparable interdependence between spatial
appearance and temporal dynamics. Prior work follows a static/dynamic disentanglement paradigm where
videos are decomposed into static content and auxiliary motion signals. This multi-stage approach
often misrepresents the intrinsic coupling of real-world actions. We introduce Progressive
Refinement and Insertion for Sparse Motion (PRISM), a holistic approach that treats the video as a
unified and fully coupled spatiotemporal structure from the outset. To maximize representational
efficiency, PRISM addresses the inherent temporal redundancy of video by avoiding fixed frame
optimization. It begins with minimal temporal anchors and progressively inserts key-frames only
where linear interpolation fails to capture non-linear dynamics. These critical moments are
identified through gradient misalignments. Such an adaptive process ensures that representational
capacity is allocated precisely where needed, minimizing storage requirements while preserving
complex motion. Extensive experiments demonstrate that PRISM achieves competitive performance across
standard benchmarks while providing state-of-the-art storage efficiency through its sparse and
holistically learned representation.

## Key concepts

- [[concepts/dataset-distillation|Dataset Distillation]]

## Source note

- [[sources/2540 - PRISM - Video Dataset Condensation with Progressive Refinement and Insertion for Sparse Motion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choi, Jaehyun, Hur, Jiwan, Han, Gyojin, Yu, Jaemyung, Kim, Junmo

