---
doc_type: short
full_text: sources/3316 - Partial Weakly-Supervised Oriented Object Detection.md
---

# 3316. Partial Weakly-Supervised Oriented Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Partial Weakly-Supervised Oriented Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Partial_Weakly-Supervised_Oriented_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Partial_Weakly-Supervised_Oriented_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

The growing demand for oriented object detection (OOD) across various domains has driven significant
research in this area. However, the high cost of dataset annotation remains a major concern. Current
mainstream OOD algorithms can be mainly categorized into three types: (1) fully supervised methods
using complete oriented bounding box (OBB) annotations, (2) semi-supervised methods using partial
OBB annotations, and (3) weakly supervised methods using weak annotations such as horizontal boxes
or points. However, these algorithms inevitably increase the cost of models in terms of annotation
speed or annotation cost. To address this issue, we propose: (1) the first Partial Weakly-Supervised
Oriented Object Detection (PWOOD) framework based on partially weak annotations (horizontal boxes or
single points), which can efficiently leverage large amounts of unlabeled data, significantly
outperforming weakly supervised algorithms trained with partially weak annotations, also offers a
lower cost solution; (2) Orientation-and-Scale-aware Student (OS-Student) model capable of learning
orientation and scale information with only a small amount of orientation-agnostic or scale-agnostic
weak annotations; and (3) Class-Agnostic Pseudo-Label Filtering strategy (CPF) to reduce the model's
sensitivity to static filtering thresholds. Comprehensive experiments on DOTA-v1.0/v1.5/v2.0 and
DIOR datasets demonstrate that our PWOOD framework performs comparably to, or even surpasses
traditional semi-supervised algorithms.

## Key concepts

- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/3316 - Partial Weakly-Supervised Oriented Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Mingxin, Zhang, Peiyuan, Liu, Yuan, Zhang, Wei, Zhou, Yue, Liao, Ning, Gong, Ziyang, Luo, Junwei, Wang, Zhirui, Yu, Yi, Yang, Xue

