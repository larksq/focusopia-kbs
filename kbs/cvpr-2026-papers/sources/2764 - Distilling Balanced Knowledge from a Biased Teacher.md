---
doc_type: source
venue: CVPR 2026
paper_index: 2764
---

# 2764. Distilling Balanced Knowledge from a Biased Teacher

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Distilling_Balanced_Knowledge_from_a_Biased_Teacher_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Distilling_Balanced_Knowledge_from_a_Biased_Teacher_CVPR_2026_paper.pdf
- Authors: Kim, Seonghak
- Local PDF: not downloaded

## Linked summary

- [[summaries/2764 - Distilling Balanced Knowledge from a Biased Teacher]]

## Concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]

## Abstract

Conventional knowledge distillation, designed for model compression, fails on long-tailed
distributions because the teacher model tends to be biased toward head classes and provides limited
supervision for tail classes. We propose Long-Tailed Knowledge Distillation (LTKD), a novel
framework that reformulates the conventional objective into two components: a cross-group loss,
capturing mismatches in prediction distributions across class groups (head, medium, and tail), and a
within-group loss, capturing discrepancies within each group's distribution. This decomposition
reveals the specific sources of the teacher's bias. To mitigate the inherited bias, LTKD introduces
(1) a rebalanced cross-group loss that calibrates the teacher's group-level predictions and (2) a
reweighted within-group loss that ensures equal contribution from all groups. Extensive experiments
on CIFAR-100-LT, TinyImageNet-LT, and ImageNet-LT demonstrate that LTKD significantly outperforms
existing methods in both overall and tail-class accuracy, thereby showing its ability to distill
balanced knowledge from a biased teacher for real-world applications.

