---
doc_type: short
full_text: sources/2599 - Action-Sketcher - From Reasoning to Action via Visual Sketches for Robotic Manipulation.md
---

# 2599. Action-Sketcher: From Reasoning to Action via Visual Sketches for Robotic Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Action-Sketcher: From Reasoning to Action via Visual Sketches for Robotic Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_Action-Sketcher_From_Reasoning_to_Action_via_Visual_Sketches_for_Robotic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_Action-Sketcher_From_Reasoning_to_Action_via_Visual_Sketches_for_Robotic_CVPR_2026_paper.pdf

## Abstract-backed summary

Long-horizon robotic manipulation is increasingly important for real-world deployment, requiring
spatial disambiguation in complex layouts and temporal resilience under dynamic interaction.
However, existing end-to-end and hierarchical Vision-Language-Action (VLA) policies often rely on
text-only cues while keeping plan intent latent, which undermines referential grounding in cluttered
or underspecified scenes, impedes effective task decomposition of long-horizon goals with close-loop
interaction, and limits causal explanation by obscuring the rationale behind action choices. To
address these issues, we first introduce Visual Sketch, an implausible visual intermediate that
renders points, boxes, arrows, and typed relations in the robot's current views to externalize
spatial intent, connect language to scene geometry, and provide a human-verifiable bridge between
high-level reasoning and low-level control. Building on Visual Sketch, we present Action-Sketcher, a
VLA framework that operates in a cyclic See -> Think -> Sketch -> Act workflow coordinated by
adaptive token-gated strategy for reasoning triggers, sketch revision, and action issuance, thereby
supporting reactive corrections and human interaction while preserving real-time action prediction.
To enable scalable training and evaluation, we curate diverse corpus with interleaved images, text,
Visual Sketch supervision, and action sequences, and train Action-Sketcher with a multi-stage
curriculum recipe that combines interleaved sequence alignment for modality unification,
language-to-sketch consistency for precise linguistic grounding, and imitation learning augmented
with sketch-to-action reinforcement for robustness. Extensive experiments on cluttered scenes and
multi-object tasks, in simulation and on real-world tasks, show improved long-horizon success,
stronger robustness to dynamic scene changes, and enhanced interpretability via editable sketches
and step-wise plans.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2599 - Action-Sketcher - From Reasoning to Action via Visual Sketches for Robotic Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Huajie, Co, Peterson, Xu, Yijie, Rong, Shanyu, Ji, Yuheng, Chi, Cheng, Chen, Xiansheng, Zhao, Zhongxia, Wang, Pengwei, Wang, Zhongyuan, Zhang, Shanghang

