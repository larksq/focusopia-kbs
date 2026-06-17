---
doc_type: short
full_text: sources/1926 - PRISM - Learning a Shared Primitive Space for Transferable Skeleton Action Representation.md
---

# 1926. PRISM: Learning a Shared Primitive Space for Transferable Skeleton Action Representation

**Source type:** CVPR 2026 accepted paper
**Paper title:** PRISM: Learning a Shared Primitive Space for Transferable Skeleton Action Representation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_PRISM_Learning_a_Shared_Primitive_Space_for_Transferable_Skeleton_Action_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_PRISM_Learning_a_Shared_Primitive_Space_for_Transferable_Skeleton_Action_CVPR_2026_paper.pdf

## Abstract-backed summary

Real-world human action understanding remains challenging due to long-tailed label distributions,
compositional motion patterns, and viewpoint variations. Existing skeleton-based methods often lack
a structured and transferable representation of motion, and task-specific models for generation,
classification, and detection are usually trained independently, resulting in fragmented pipelines
and limited cross-task generalization. We present PRISM, a PRImitive-centric Skeleton Modeling
framework that learns a shared motion representation from a motion generation objective and
transfers it to perception tasks. PRISM represents each action sequence as a trajectory in a
primitive coefficient space, which captures how a set of learned atomic motion primitives contribute
to the observed motion. A structured decomposition module learns this representation in a physically
grounded and view-invariant manner via motion generation. Instead of enforcing joint or unified
training across tasks, PRISM provides a single primitive-centric representation that can be
sequentially transferred to downstream classification and frame-wise detection through lightweight
task heads. This representation introduces structure, compositionality, and improved generalization
across distinct supervisions. PRISM consistently improves performance on long-tailed and multi-label
datasets and enables interpretable reasoning over compositional and rare actions. Extensive
experimental results show that the structured primitive space serves as a transferable and robust
foundation for diverse action understanding tasks in real-world datasets.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1926 - PRISM - Learning a Shared Primitive Space for Transferable Skeleton Action Representation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Di, Wang, Yaohui, Shao, Shuai, Brémond, François, Wang, Jiangtao

