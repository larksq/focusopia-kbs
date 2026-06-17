---
doc_type: short
full_text: sources/3254 - A Stitch in Time - Learning Procedural Workflow via Self-Supervised Plackett-Luce Ranking.md
---

# 3254. A Stitch in Time: Learning Procedural Workflow via Self-Supervised Plackett-Luce Ranking

**Source type:** CVPR 2026 accepted paper
**Paper title:** A Stitch in Time: Learning Procedural Workflow via Self-Supervised Plackett-Luce Ranking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Che_A_Stitch_in_Time_Learning_Procedural_Workflow_via_Self-Supervised_Plackett-Luce_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Che_A_Stitch_in_Time_Learning_Procedural_Workflow_via_Self-Supervised_Plackett-Luce_CVPR_2026_paper.pdf

## Abstract-backed summary

Procedural activities, ranging from routine cooking to complex surgical operations, are highly
structured sequences of actions performed in a specific temporal order. Despite the success of
current self-supervised learning (SSL) methods on static images and short clips, these models often
overlook the underlying sequential structure of such activities. We expose this lack of procedural
awareness with a motivating experiment: models pretrained on forward and time-reversed sequences
produce highly similar features, confirming that their representations are blind to the underlying
procedural order. To address this shortcoming, we propose PL-Stitch, a self-supervised framework
that harnesses the inherent temporal order of video frames as a powerful supervisory signal. Our
approach integrates two novel probabilistic objectives based on the Plackett-Luce (PL) model. The
primary PL objective trains the model to sort sampled frames chronologically, compelling it to learn
the global workflow progression. The secondary objective, a spatio-temporal jigsaw loss, complements
the learning by capturing fine-grained, cross-frame object correspondences. Our approach
consistently achieves superior performance across five surgical and cooking benchmarks.
Specifically, PL-Stitch yields significant gains in surgical phase recognition (e.g., +11.4 pp in
k-NN accuracy on Cholec80) and cooking action segmentation (e.g., +5.7 pp in linear probing accuracy
on Breakfast), demonstrating its effectiveness for procedural video representation learning. Code
and models are available at https://github.com/visurg-ai/PL-Stitch.

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/video-representation-learning|Video Representation Learning]]

## Source note

- [[sources/3254 - A Stitch in Time - Learning Procedural Workflow via Self-Supervised Plackett-Luce Ranking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Che, Chengan, Wang, Chao, Chen, Xinyue, Tsoka, Sophia, Garcia-Peraza-Herrera, Luis C.

