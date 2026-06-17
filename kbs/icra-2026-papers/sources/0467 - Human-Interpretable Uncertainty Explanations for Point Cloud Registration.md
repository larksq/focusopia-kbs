---
doc_type: source
venue: ICRA 2026
paper_index: 467
---

# 0467. Human-Interpretable Uncertainty Explanations for Point Cloud Registration

## Provenance

- arXiv: http://arxiv.org/abs/2509.18786v2
- PDF: https://arxiv.org/pdf/2509.18786v2
- Authors: Johannes A. Gaus, Loris Schneider, Yitian Shi, Jongseok Lee, Rania Rayyes, Rudolph Triebel
- Local PDF: not downloaded

## Linked summary

- [[summaries/0467 - Human-Interpretable Uncertainty Explanations for Point Cloud Registration]]

## Concepts

- [[concepts/point-cloud|Point Cloud]]
- [[concepts/point-clouds|Point Clouds]]
- [[concepts/pose-estimation|Pose Estimation]]

## Abstract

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

