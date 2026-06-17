---
doc_type: short
full_text: sources/0258 - EC3R-SLAM - Efficient and Consistent Monocular Dense SLAM with Feed-Forward 3D Reconstruction.md
---

# 0258. EC3R-SLAM: Efficient and Consistent Monocular Dense SLAM with Feed-Forward 3D Reconstruction

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** EC3R-SLAM: Efficient and Consistent Monocular Dense SLAM with Feed-Forward 3D Reconstruction
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.02080v1
- PDF: https://arxiv.org/pdf/2510.02080v1

## Abstract-backed summary

The application of monocular dense Simultaneous Localization and Mapping (SLAM) is often hindered by
high latency, large GPU memory consumption, and reliance on camera calibration. To relax this
constraint, we propose EC3R-SLAM, a novel calibration-free monocular dense SLAM framework that
jointly achieves high localization and mapping accuracy, low latency, and low GPU memory
consumption. This enables the framework to achieve efficiency through the coupling of a tracking
module, which maintains a sparse map of feature points, and a mapping module based on a feed-forward
3D reconstruction model that simultaneously estimates camera intrinsics. In addition, both local and
global loop closures are incorporated to ensure mid-term and long-term data association, enforcing
multi-view consistency and thereby enhancing the overall accuracy and robustness of the system.
Experiments across multiple benchmarks show that EC3R-SLAM achieves competitive performance compared
to state-of-the-art methods, while being faster and more memory-efficient. Moreover, it runs
effectively even on resource-constrained platforms such as laptops and Jetson Orin NX, highlighting
its potential for real-world robotics applications.

## Key concepts

- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/long-term|Long Term]]
- [[concepts/mapping-slam|Mapping SLAM]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/0258 - EC3R-SLAM - Efficient and Consistent Monocular Dense SLAM with Feed-Forward 3D Reconstruction]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Lingxiang Hu, Naima Ait Oufroukh, Fabien Bonardi, Raymond Ghandour

