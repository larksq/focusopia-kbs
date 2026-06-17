---
doc_type: source
venue: CVPR 2026
paper_index: 2276
---

# 2276. Attribution-Guided Model Rectification of Unreliable Neural Network Behaviors

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Attribution-Guided_Model_Rectification_of_Unreliable_Neural_Network_Behaviors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Attribution-Guided_Model_Rectification_of_Unreliable_Neural_Network_Behaviors_CVPR_2026_paper.pdf
- Authors: Yang, Peiyu, Akhtar, Naveed, Jiang, Jiantong, Mian, Ajmal
- Local PDF: not downloaded

## Linked summary

- [[summaries/2276 - Attribution-Guided Model Rectification of Unreliable Neural Network Behaviors]]

## Concepts

- [[concepts/synthetic-media-detection|Synthetic Media Detection]]

## Abstract

The performance of neural network models deteriorates due to their unreliable behavior on non-robust
features of corrupted samples. Owing to their opaque nature, rectifying models to address this
problem often necessitates arduous data cleaning and model retraining, resulting in huge
computational and manual overhead. In this work, we leverage rank-one model editing to establish an
attribution-guided model rectification framework that effectively locates and corrects model
unreliable behaviors. We first distinguish our rectification setting from existing model editing,
yielding a formulation that corrects unreliable behavior while preserving model performance and
reducing reliance on large budgets of cleansed samples. We further reveal a bottleneck of model
rectifying arising from heterogeneous editability across layers. To target the primary source of
misbehavior, we introduce an attribution-guided layer localization method that quantifies layer-wise
editability and identifies the layer most responsible for unreliabilities. Extensive experiments
demonstrate the effectiveness of our method in correcting unreliabilities observed for neural
Trojans, spurious correlations and feature leakage. Our method shows remarkable performance by
achieving its editing objective with as few as a single cleansed sample, which makes it appealing
for practice.

