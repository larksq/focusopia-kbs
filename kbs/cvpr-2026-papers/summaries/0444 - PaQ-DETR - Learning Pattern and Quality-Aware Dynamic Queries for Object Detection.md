---
doc_type: short
full_text: sources/0444 - PaQ-DETR - Learning Pattern and Quality-Aware Dynamic Queries for Object Detection.md
---

# 0444. PaQ-DETR: Learning Pattern and Quality-Aware Dynamic Queries for Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** PaQ-DETR: Learning Pattern and Quality-Aware Dynamic Queries for Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kang_PaQ-DETR_Learning_Pattern_and_Quality-Aware_Dynamic_Queries_for_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kang_PaQ-DETR_Learning_Pattern_and_Quality-Aware_Dynamic_Queries_for_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Detection Transformer (DETR) has redefined object detection by casting it as a set prediction task
within an end-to-end framework. Despite its elegance, DETR and its variants still rely on fixed
learnable queries and suffer from severe query utilization imbalance, which limits adaptability and
leaves the model capacity underused. We propose PaQ-DETR (Pattern and Quality-Aware DETR), a unified
framework that enhances both query adaptivity and supervision balance. It learns a compact set of
shared latent patterns capturing global semantics and dynamically generates image-specific queries
through content-conditioned weighting. In parallel, a quality-aware one-to-many assignment strategy
adaptively selects positive samples based on localization-classification consistency, enriching
supervision and promoting balanced query optimization. Experiments on COCO, CityScapes, and other
benchmarks show consistent gains of 1.5%-4.2% mAP across DETR backbones, including ResNet and
Swin-Transformer. Beyond accuracy improvement, our method provides interpretable insights into how
dynamic patterns cluster semantically across object categories.

## Key concepts

- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/0444 - PaQ-DETR - Learning Pattern and Quality-Aware Dynamic Queries for Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kang, Zhengjian, Zhuang, Jun, Mo, Kangtong, Chen, Qi, Liu, Rui, Zhang, Ye

