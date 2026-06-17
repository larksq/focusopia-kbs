---
doc_type: short
full_text: sources/2276 - Attribution-Guided Model Rectification of Unreliable Neural Network Behaviors.md
---

# 2276. Attribution-Guided Model Rectification of Unreliable Neural Network Behaviors

**Source type:** CVPR 2026 accepted paper
**Paper title:** Attribution-Guided Model Rectification of Unreliable Neural Network Behaviors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Attribution-Guided_Model_Rectification_of_Unreliable_Neural_Network_Behaviors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Attribution-Guided_Model_Rectification_of_Unreliable_Neural_Network_Behaviors_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/synthetic-media-detection|Synthetic Media Detection]]

## Source note

- [[sources/2276 - Attribution-Guided Model Rectification of Unreliable Neural Network Behaviors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Peiyu, Akhtar, Naveed, Jiang, Jiantong, Mian, Ajmal

