---
doc_type: short
full_text: sources/0189 - Balanced Hierarchical Contrastive Learning with Decoupled Queries for Fine-grained Object Detection in Remote Sensing Images.md
---

# 0189. Balanced Hierarchical Contrastive Learning with Decoupled Queries for Fine-grained Object Detection in Remote Sensing Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** Balanced Hierarchical Contrastive Learning with Decoupled Queries for Fine-grained Object Detection in Remote Sensing Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Balanced_Hierarchical_Contrastive_Learning_with_Decoupled_Queries_for_Fine-grained_Object_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Balanced_Hierarchical_Contrastive_Learning_with_Decoupled_Queries_for_Fine-grained_Object_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/0189 - Balanced Hierarchical Contrastive Learning with Decoupled Queries for Fine-grained Object Detection in Remote Sensing Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Jingzhou, Chen, Dexin, Xiong, Fengchao, Qian, Yuntao, Xiao, Liang

