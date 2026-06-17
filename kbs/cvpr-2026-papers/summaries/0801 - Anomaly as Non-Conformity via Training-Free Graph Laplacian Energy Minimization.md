---
doc_type: short
full_text: sources/0801 - Anomaly as Non-Conformity via Training-Free Graph Laplacian Energy Minimization.md
---

# 0801. Anomaly as Non-Conformity via Training-Free Graph Laplacian Energy Minimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Anomaly as Non-Conformity via Training-Free Graph Laplacian Energy Minimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Seo_Anomaly_as_Non-Conformity_via_Training-Free_Graph_Laplacian_Energy_Minimization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Seo_Anomaly_as_Non-Conformity_via_Training-Free_Graph_Laplacian_Energy_Minimization_CVPR_2026_paper.pdf

## Abstract-backed summary

Detecting subtle visual anomalies in images remains challenging, particularly when only normal
samples are available a priori. Such unsupervised anomaly detection is typically solved by measuring
feature similarity of a query patch to a memory of normal patches. However, similarity alone does
not reveal how strongly a query patch violates the structure of the normal feature manifold. We
propose a training-free Laplacian graph energy optimization formulation, named ANoCo that scores
Anomaly by the cost of Non-Conformity of a query patch to align with a fixed normal manifold. For
each query patch, we construct a bipartite query to normal graph weighted by cosine affinity,
explicitly removing query-query and normal-normal edges to prevent evidence dilution. We formulate
anomaly scoring as a convex Laplacian energy with anchored normal nodes, and solve in closed form.
In particular, we do not use the optimized features themselves--the anomaly score is the magnitude
of the update required to satisfy normality constraints, reframing the graph Laplacian as a
non-conformity operator rather than a smoothing prior. The proposed method introduces no learnable
parameters, message passing, or sampling, and has complexity comparable to a single linear solve.
Across standard benchmarks, it delivers strong image-level AUROC, stable localization maps, and
improved robustness over prior methods, demonstrating the effectiveness of using
optimization-induced feature drift as anomaly measure.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/0801 - Anomaly as Non-Conformity via Training-Free Graph Laplacian Energy Minimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Seo, Jungwook, Kim, Minjeong, Lee, Younkwan, Shin, Seungho, Baik, Sungyong

