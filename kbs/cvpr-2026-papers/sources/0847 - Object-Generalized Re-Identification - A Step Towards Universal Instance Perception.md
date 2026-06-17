---
doc_type: source
venue: CVPR 2026
paper_index: 847
---

# 0847. Object-Generalized Re-Identification: A Step Towards Universal Instance Perception

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Object-Generalized_Re-Identification_A_Step_Towards_Universal_Instance_Perception_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Object-Generalized_Re-Identification_A_Step_Towards_Universal_Instance_Perception_CVPR_2026_paper.pdf
- Authors: Chen, Shuoyi, Wu, Yurui, Ye, Mang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0847 - Object-Generalized Re-Identification - A Step Towards Universal Instance Perception]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/domain-adaptation|Domain Adaptation]]

## Abstract

The object re-identification (ReID) task aims to recognize the same individual object across diverse
viewpoints and sensing conditions.Although person and vehicle ReID have achieved remarkable success,
most existing methods are built on the assumption that training and testing data come from the same
object category.This constraint requires separate models for each category, which limits scalability
and generalization.To address this limitation, we introduce Object-Generalized Re-Identification
(OG-ReID), a new paradigm that learns unified identity representations transferable across different
object categories.Unlike conventional domain generalization that focuses on appearance variations
within a single category, OG-ReID deals with category shifts caused by intrinsic structural
differences in identity cues. To achieve this goal, we introduce the Meta-Generalized Object
Re-Identification (MGOR) framework, which treats meta-learning as semantic distributional
regularization, exposing the model to controlled category shifts so that invariance emerges as an
equilibrium between semantic diversity and identity discrimination.Extensive evaluations on more
than 100 unseen object categories from multiple domains show that MGOR outperforms existing ReID
approaches without any target-domain adaptation, advancing toward universal identity perception
beyond domain and category boundaries.

