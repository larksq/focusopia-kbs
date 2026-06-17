---
doc_type: short
full_text: sources/0033 - What Is the Optimal Ranking Score Between Precision and Recall? We Can Always Find It and It Is Rarely F1.md
---

# 0033. What Is the Optimal Ranking Score Between Precision and Recall? We Can Always Find It and It Is Rarely F1

**Source type:** CVPR 2026 accepted paper
**Paper title:** What Is the Optimal Ranking Score Between Precision and Recall? We Can Always Find It and It Is Rarely F1
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pierard_What_Is_the_Optimal_Ranking_Score_Between_Precision_and_Recall_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pierard_What_Is_the_Optimal_Ranking_Score_Between_Precision_and_Recall_CVPR_2026_paper.pdf

## Abstract-backed summary

Ranking methods or models based on their performance is of prime importance but is tricky because
performance is fundamentally multidimensional. In the case of classification, precision and recall
are scores with probabilistic interpretations that are both important to consider and complementary.
The rankings induced by these two scores are often in partial contradiction. In practice, therefore,
it is extremely useful to establish a compromise between the two views to obtain a single, global
ranking. Over the last fifty years or so, it has been proposed to take a weighted harmonic mean,
known as the F-score, F-measure, or F-beta. Generally speaking, by averaging basic scores, we obtain
a score that is intermediate in terms of values. However, there is no guarantee that these scores
lead to meaningful rankings and no guarantee that the rankings are good tradeoffs between these base
scores. Given the ubiquity of F-beta scores in the literature, some clarification is in order.
Concretely: (1) We establish that F-beta-induced rankings are meaningful and define a shortest path
between precisionand recall-induced rankings. (2) We frame the problem of finding a tradeoff between
two scores as an optimization problem expressed with Kendall rank correlations. We show that F1 and
its skew-insensitive version are far from being optimal in that regard. (3) We provide theoretical
tools and a closed-form expression to find the optimal value for beta for any distribution or set of
performances, and we illustrate their use on six case studies. Code is available at
https://github.com/pierard/cvpr-2026-optimal-tradeoff-precision-recall.

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]

## Source note

- [[sources/0033 - What Is the Optimal Ranking Score Between Precision and Recall? We Can Always Find It and It Is Rarely F1]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Piérard, Sébastien, Deliège, Adrien, Van Droogenbroeck, Marc

