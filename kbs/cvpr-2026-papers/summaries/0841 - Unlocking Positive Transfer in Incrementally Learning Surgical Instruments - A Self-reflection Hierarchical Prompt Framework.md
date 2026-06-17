---
doc_type: short
full_text: sources/0841 - Unlocking Positive Transfer in Incrementally Learning Surgical Instruments - A Self-reflection Hierarchical Prompt Framework.md
---

# 0841. Unlocking Positive Transfer in Incrementally Learning Surgical Instruments: A Self-reflection Hierarchical Prompt Framework

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unlocking Positive Transfer in Incrementally Learning Surgical Instruments: A Self-reflection Hierarchical Prompt Framework
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Unlocking_Positive_Transfer_in_Incrementally_Learning_Surgical_Instruments_A_Self-reflection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Unlocking_Positive_Transfer_in_Incrementally_Learning_Surgical_Instruments_A_Self-reflection_CVPR_2026_paper.pdf

## Abstract-backed summary

To continuously enhance model adaptability in surgical video scene parsing, recent studies
incrementally update it to progressively learn to segment an increasing number of surgical
instruments over time. However, prior works constantly overlooked the potential of positive forward
knowledge transfer, i.e., how past knowledge could help learn new classes, and positive backward
knowledge transfer, i.e., how learning new classes could help refine past knowledge. In this paper,
we propose a self-reflection hierarchical prompt framework that unlocks the power of positive
forward and backward knowledge transfer in class incremental segmentation, aiming to proficiently
learn new instruments, improve existing skills of regular instruments, and avoid catastrophic
forgetting of old instruments. Our framework is built on a frozen, pre-trained model that adaptively
appends instrument-aware prompts for new classes throughout training episodes. To enable positive
forward knowledge transfer, we organize instrument prompts into a hierarchical prompt parsing tree
with the instrument-shared prompt partition as the root node, n-part-shared prompt partitions as
intermediate nodes and instrument-distinct prompt partitions as leaf nodes, to expose the reusable
historical knowledge for new classes to simplify their learning. Conversely, to encourage positive
backward knowledge transfer, we conduct self-reflection refining on existing knowledge by
directed-weighted graph propagation, examining the knowledge associations recorded in the tree to
improve its representativeness without causing catastrophic forgetting. Our framework is applicable
to both CNN-based models and advanced transformer-based foundation models, yielding more than 5% and
11% improvements over the competing methods on two public benchmarks respectively.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]

## Source note

- [[sources/0841 - Unlocking Positive Transfer in Incrementally Learning Surgical Instruments - A Self-reflection Hierarchical Prompt Framework]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Yu, Li, Kang, Li, Zheng, Heng, Pheng-Ann

