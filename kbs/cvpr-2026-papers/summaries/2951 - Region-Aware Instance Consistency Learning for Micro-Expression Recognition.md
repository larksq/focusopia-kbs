---
doc_type: short
full_text: sources/2951 - Region-Aware Instance Consistency Learning for Micro-Expression Recognition.md
---

# 2951. Region-Aware Instance Consistency Learning for Micro-Expression Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Region-Aware Instance Consistency Learning for Micro-Expression Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Region-Aware_Instance_Consistency_Learning_for_Micro-Expression_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_Region-Aware_Instance_Consistency_Learning_for_Micro-Expression_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

Micro-expression Recognition (MER) is challenging due to the subtle motion. Existing methods heavily
rely on the onset/apex pair to capture the most discriminative motion clues. This paradigm struggles
with labor-intensive apex annotation and effective utilization of data. In this paper, we propose a
novel paradigm for MER that eliminates the need for expensive apex annotations while effectively
capturing subtle motion dynamics. Our key insight is that frames within the sequence exhibit
spatially consistent and intensity varied motion cues relative to the onset frame. Motivated by
this, our method treats each sequence as a set of multiple onset/near-median motion instances. To
fully exploit weaker motion information conveyed by these varied instances, our framework introduces
an Instance Region Consistency (IRC) module that enforces visual attention consistency on similar
facial activation regions across different instances within the same set. Furthermore, we present a
Multi-Region Discovery (MRD) module with self-supervised learning to expand attention on more subtle
activation regions which are typically neglected. Extensive experiments on four public
micro-expression datasets demonstrate that our proposed approach surpasses state-of-the-art methods
without using any apex frame annotations.

## Key concepts

- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/subject-driven-image-generation|Subject-Driven Image Generation]]
- [[concepts/talking-head-synthesis|Talking Head Synthesis]]

## Source note

- [[sources/2951 - Region-Aware Instance Consistency Learning for Micro-Expression Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Yaomin, Chen, C. L. Philip, Xu, Shiting, Liu, Haiqi, Zhang, Tong

