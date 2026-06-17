---
doc_type: source
venue: CVPR 2026
paper_index: 3100
---

# 3100. Annotation-Efficient Coreset Selection for Context-dependent Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Annotation-Efficient_Coreset_Selection_for_Context-dependent_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Annotation-Efficient_Coreset_Selection_for_Context-dependent_Segmentation_CVPR_2026_paper.pdf
- Authors: Zhang, Jin, Cao, Zhe, Yang, Biwen, Zhang, Ruiheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/3100 - Annotation-Efficient Coreset Selection for Context-dependent Segmentation]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Context-dependent (CD) tasks demand the model to have advanced visual understanding ability, such as
recognizing camouflaged objects and medical lesions. Current CD methods rely heavily on pixel-level
annotated training sets, neglecting issues from redundant samples and the high annotation costs. In
this paper, we address the pruning needs of CD datasets, focusing on selecting the most valuable
samples for labeling and training using weak annotations. To achieve this, we decompose CD coreset
selection into two steps: sample evaluation and coreset selection, proposing corresponding
solutions: points-based optimal transport and a maximum distance entropy strategy. Specifically, we
formulate sample evaluation as an optimal transport problem between foreground and background
distributions, designing a foreground destruction-reconstruction process based on points to compute
transport costs and score samples. For samples of varying importance, our selection strategy
balances coreset coverage and diversity. We validate our method on six CD tasks, achieving 1%
accuracy loss relative to full training under a 40% pruning rate.

