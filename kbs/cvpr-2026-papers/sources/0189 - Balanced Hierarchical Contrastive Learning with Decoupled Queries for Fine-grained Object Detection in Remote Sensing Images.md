---
doc_type: source
venue: CVPR 2026
paper_index: 189
---

# 0189. Balanced Hierarchical Contrastive Learning with Decoupled Queries for Fine-grained Object Detection in Remote Sensing Images

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Balanced_Hierarchical_Contrastive_Learning_with_Decoupled_Queries_for_Fine-grained_Object_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Balanced_Hierarchical_Contrastive_Learning_with_Decoupled_Queries_for_Fine-grained_Object_CVPR_2026_paper.pdf
- Authors: Chen, Jingzhou, Chen, Dexin, Xiong, Fengchao, Qian, Yuntao, Xiao, Liang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0189 - Balanced Hierarchical Contrastive Learning with Decoupled Queries for Fine-grained Object Detection in Remote Sensing Images]]

## Concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/remote-sensing|Remote Sensing]]

## Abstract

Fine-grained remote sensing datasets often use hierarchical label structures to differentiate
objects in a coarse-to-fine manner, with each object annotated across multiple levels. However,
embedding this semantic hierarchy into the representation learning space to improve fine-grained
detection performance remains challenging. Previous studies have applied supervised contrastive
learning at different hierarchical levels to group objects under the same parent class while
distinguishing sibling subcategories. Nevertheless, they overlook two critical issues: (1)
imbalanced data distribution across the label hierarchy causes high-frequency classes to dominate
the learning process, and (2) learning semantic relationships among categories interferes with
class-agnostic localization. To address these issues, we propose a balanced hierarchical contrastive
loss combined with a decoupled learning strategy within the detection transformer (DETR) framework.
The proposed loss introduces learnable class prototypes and equilibrates gradients contributed by
different classes at each hierarchical level, ensuring that each hierarchical class contributes
equally to the loss computation in every mini-batch. The decoupled strategy separates DETR's object
queries into classification and localization sets, enabling task-specific feature extraction and
optimization. Experiments on three fine-grained datasets with hierarchical annotations demonstrate
that our method outperforms state-of-the-art approaches.

