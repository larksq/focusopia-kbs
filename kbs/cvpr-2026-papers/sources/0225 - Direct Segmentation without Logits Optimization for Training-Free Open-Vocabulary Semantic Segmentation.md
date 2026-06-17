---
doc_type: source
venue: CVPR 2026
paper_index: 225
---

# 0225. Direct Segmentation without Logits Optimization for Training-Free Open-Vocabulary Semantic Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Direct_Segmentation_without_Logits_Optimization_for_Training-Free_Open-Vocabulary_Semantic_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Direct_Segmentation_without_Logits_Optimization_for_Training-Free_Open-Vocabulary_Semantic_Segmentation_CVPR_2026_paper.pdf
- Authors: Li, Jiahao, Lu, Yang, Zhang, Yachao, Wang, Fangyong, Xie, Yuan, Qu, Yanyun
- Local PDF: not downloaded

## Linked summary

- [[summaries/0225 - Direct Segmentation without Logits Optimization for Training-Free Open-Vocabulary Semantic Segmentation]]

## Concepts

- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Abstract

Open-vocabulary semantic segmentation (OVSS) aims to segment arbitrary category regions in images
using open-vocabulary prompts, necessitating that existing methods possess pixel-level
vision-language alignment capability. Typically, this capability involves computing the cosine
similarity, ie, logits, between visual and linguistic features, and minimizing the distribution
discrepancy between the logits and the ground truth (GT) to generate optimal logits that are
subsequently used to construct segmentation maps, yet it depends on time-consuming iterative
training or model-specific attention modulation. In this work, we propose a more direct approach
that eschews the logits-optimization process by directly deriving an analytic solution for the
segmentation map. We posit a key hypothesis: the distribution discrepancy encodes semantic
information; specifically, this discrepancy exhibits consistency across patches belonging to the
same category but inconsistency across different categories. Based on this hypothesis, we directly
utilize the analytic solution of this distribution discrepancy as the semantic maps. In other words,
we reformulate the optimization of the distribution discrepancy as deriving its analytic solution,
thereby eliminating time-consuming iterative training, freeing us from model-specific attention
modulation, and achieving state-of-the-art performance on eight benchmark datasets.

