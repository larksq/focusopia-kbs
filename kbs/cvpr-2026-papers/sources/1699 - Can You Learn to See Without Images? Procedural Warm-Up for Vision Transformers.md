---
doc_type: source
venue: CVPR 2026
paper_index: 1699
---

# 1699. Can You Learn to See Without Images? Procedural Warm-Up for Vision Transformers

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shinnick_Can_You_Learn_to_See_Without_Images_Procedural_Warm-Up_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shinnick_Can_You_Learn_to_See_Without_Images_Procedural_Warm-Up_for_CVPR_2026_paper.pdf
- Authors: Shinnick, Zachary, Jiang, Liangze, Saratchandran, Hemanth, Teney, Damien, van den Hengel, Anton
- Local PDF: not downloaded

## Linked summary

- [[summaries/1699 - Can You Learn to See Without Images? Procedural Warm-Up for Vision Transformers]]

## Concepts

- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

Transformers are remarkably versatile, suggesting the existence of generic inductive biases
beneficial across modalities. In this work, we explore a new way to instil such biases in vision
transformers (ViTs) through pretraining on procedurally generated data devoid of visual or semantic
content. We generate this data with simple algorithms such as formal grammars, so the results bear
no relationship to either natural or synthetic images. We use this procedurally generated data to
pretrain ViTs in a warm-up phase that bypasses their visual patch embedding mechanisms, thus
encouraging the models to internalise abstract computational priors. When followed by standard
image-based training, this warm-up significantly improves data efficiency, convergence speed, and
downstream performance. On ImageNet-1K, for example, allocating just 1% of the training budget to
procedural data improves final accuracy by over 1.7%. In terms of its effect on performance, 1%
procedurally generated data is thus equivalent to 28% of the ImageNet-1K data. These findings
suggest a promising path toward new data-efficient and domain-agnostic pretraining strategies.

