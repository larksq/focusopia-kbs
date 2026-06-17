---
doc_type: short
full_text: sources/2807 - OneSparse - A Unified Framework for Sparse Activation Layers in Vision Models.md
---

# 2807. OneSparse: A Unified Framework for Sparse Activation Layers in Vision Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** OneSparse: A Unified Framework for Sparse Activation Layers in Vision Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_OneSparse_A_Unified_Framework_for_Sparse_Activation_Layers_in_Vision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_OneSparse_A_Unified_Framework_for_Sparse_Activation_Layers_in_Vision_CVPR_2026_paper.pdf

## Abstract-backed summary

Sparse activation layers, primarily Mixture-of-Experts (MoE) and memory-based modules, have become a
central approach for scaling large models and are gaining traction in vision tasks. Despite
conceptual similarities, these paradigms have evolved independently, hindering systematic comparison
and the development of modules that exploit their complementary strengths. To bridge this gap, we
propose OneSparse, a unified framework that reformulates MoE and memory modules under a common
abstraction. This enables their systematic comparison and integration, revealing a continuous design
space. Guided by this abstraction, we design the Nexus Layer, which features two key innovations: a
unified routing mechanism that combines the efficiency of memory retrieval with MoE's load balancing
to ensure stable and scalable token assignment, and an adaptive processing strategy where memory
modules sketch coarse representations while expert modules refine critical regions. Extensive
experiments on image classification, object detection, and semantic segmentation demonstrate that
our Nexus Layer establishes a new performance--efficiency frontier, surpassing representative sparse
baselines across convolutional and Transformer architectures. These results validate the power of
the OneSparse framework to unify and integrate complementary sparse paradigms and underscore the
potential of hybrid sparse modeling in vision.

## Key concepts

- [[concepts/object-detection|Object Detection]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Source note

- [[sources/2807 - OneSparse - A Unified Framework for Sparse Activation Layers in Vision Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Xingkui, Liang, Dingkang, Chen, Cheng, Zhang, Daoxin, Hanxiang, lv, Xu, Zhe, Hu, Yao, Bai, Xiang

