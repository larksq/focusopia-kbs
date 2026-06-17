---
doc_type: short
full_text: sources/0467 - Human-Interpretable Uncertainty Explanations for Point Cloud Registration.md
---

# 0467. Human-Interpretable Uncertainty Explanations for Point Cloud Registration

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Human-Interpretable Uncertainty Explanations for Point Cloud Registration
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.18786v2
- PDF: https://arxiv.org/pdf/2509.18786v2

## Abstract-backed summary

In this paper, we address the point cloud registration problem, where well-known methods like ICP
fail under uncertainty arising from sensor noise, pose-estimation errors, and partial overlap due to
occlusion. We develop a novel approach, Gaussian Process Concept Attribution (GP-CA), which not only
quantifies registration uncertainty but also explains it by attributing uncertainty to well-known
sources of errors in registration problems. Our approach leverages active learning to discover new
uncertainty sources in the wild by querying informative instances. We validate GP-CA on three
publicly available datasets and in our real-world robot experiment. Extensive ablations substantiate
our design choices. Our approach outperforms other state-of-the-art methods in terms of runtime,
high sample-efficiency with active learning, and high accuracy. Our real-world experiment clearly
demonstrates its applicability. Our video also demonstrates that GP-CA enables effective
failure-recovery behaviors, yielding more robust robotic perception.

## Key concepts

- [[concepts/point-cloud|Point Cloud]]
- [[concepts/point-clouds|Point Clouds]]
- [[concepts/pose-estimation|Pose Estimation]]

## Source note

- [[sources/0467 - Human-Interpretable Uncertainty Explanations for Point Cloud Registration]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Johannes A. Gaus, Loris Schneider, Yitian Shi, Jongseok Lee, Rania Rayyes, Rudolph Triebel

