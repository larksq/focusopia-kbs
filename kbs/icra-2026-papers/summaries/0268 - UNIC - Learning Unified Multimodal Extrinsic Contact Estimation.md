---
doc_type: short
full_text: sources/0268 - UNIC - Learning Unified Multimodal Extrinsic Contact Estimation.md
---

# 0268. UNIC: Learning Unified Multimodal Extrinsic Contact Estimation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** UNIC: Learning Unified Multimodal Extrinsic Contact Estimation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2601.04356v2
- PDF: https://arxiv.org/pdf/2601.04356v2

## Abstract-backed summary

Contact-rich manipulation requires reliable estimation of extrinsic contacts-the interactions
between a grasped object and its environment which provide essential contextual information for
planning, control, and policy learning. However, existing approaches often rely on restrictive
assumptions, such as predefined contact types, fixed grasp configurations, or camera calibration,
that hinder generalization to novel objects and deployment in unstructured environments. In this
paper, we present UNIC, a unified multimodal framework for extrinsic contact estimation that
operates without any prior knowledge or camera calibration. UNIC directly encodes visual
observations in the camera frame and integrates them with proprioceptive and tactile modalities in a
fully data-driven manner. It introduces a unified contact representation based on scene affordance
maps that captures diverse contact formations and employs a multimodal fusion mechanism with random
masking, enabling robust multimodal representation learning. Extensive experiments demonstrate that
UNIC performs reliably. It achieves a 9.6 mm average Chamfer distance error on unseen contact
locations, performs well on unseen objects, remains robust under missing modalities, and adapts to
dynamic camera viewpoints. These results establish extrinsic contact estimation as a practical and
versatile capability for contact-rich manipulation. The overview and hardware experiment videos are
at https://youtu.be/xpMitkxN6Ls?si=7Vgj-aZ_P1wtnWZN

## Key concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/contact-rich-tasks|Contact Rich Tasks]]

## Source note

- [[sources/0268 - UNIC - Learning Unified Multimodal Extrinsic Contact Estimation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhengtong Xu, Yuki Shirai

