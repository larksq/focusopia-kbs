---
doc_type: short
full_text: sources/0058 - Voronoi-Based Second-Order Descriptor with Whitened Metric in LiDAR Place Recognition.md
---

# 0058. Voronoi-Based Second-Order Descriptor with Whitened Metric in LiDAR Place Recognition

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Voronoi-Based Second-Order Descriptor with Whitened Metric in LiDAR Place Recognition
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.14974v1
- PDF: https://arxiv.org/pdf/2603.14974v1

## Abstract-backed summary

The pooling layer plays a vital role in aggregating local descriptors into the metrizable global
descriptor in the LiDAR Place Recognition (LPR). In particular, the second-order pooling is capable
of capturing higher-order interactions among local descriptors. However, its existing methods in the
LPR adhere to conventional implementations and post-normalization, and incur the descriptor
unsuitable for Euclidean distancing. Based on the recent interpretation that associates NetVLAD with
the second-order statistics, we propose to integrate second-order pooling with the inductive bias
from Voronoi cells. Our novel pooling method aggregates local descriptors to form the second-order
matrix and whitens the global descriptor to implicitly measure the Mahalanobis distance while
conserving the cluster property from Voronoi cells, addressing its numerical instability during
learning with diverse techniques. We demonstrate its performance gains through the experiments
conducted on the Oxford Robotcar and Wild-Places benchmarks and analyze the numerical effect of the
proposed whitening algorithm.

## Key concepts

- [[concepts/applications-however|Applications However]]
- [[concepts/environments-however|Environments However]]
- [[concepts/high-performance|High Performance]]

## Source note

- [[sources/0058 - Voronoi-Based Second-Order Descriptor with Whitened Metric in LiDAR Place Recognition]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jaein Kim, Hee Bin Yoo, Dong-Sig Han, Byoung-Tak Zhang

