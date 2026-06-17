---
doc_type: short
full_text: sources/4035 - Context-Nav - Context-Driven Exploration and Viewpoint-Aware 3D Spatial Reasoning for Instance Navigation.md
---

# 4035. Context-Nav: Context-Driven Exploration and Viewpoint-Aware 3D Spatial Reasoning for Instance Navigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Context-Nav: Context-Driven Exploration and Viewpoint-Aware 3D Spatial Reasoning for Instance Navigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jang_Context-Nav_Context-Driven_Exploration_and_Viewpoint-Aware_3D_Spatial_Reasoning_for_Instance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jang_Context-Nav_Context-Driven_Exploration_and_Viewpoint-Aware_3D_Spatial_Reasoning_for_Instance_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-goal instance navigation (TGIN) asks an agent to resolve a single, free-form description into
actions that reach the correct object instance among same-category distractors. We present
Context-Nav, which elevates long, contextual captions from a local matching cue to a global
exploration prior and verifies candidates through 3D spatial reasoning. First, we compute dense
text-image alignments for a value map that ranks frontiers---guiding exploration toward regions
consistent with the entire description rather than early detections. Second, upon observing a
candidate, we perform a viewpoint-aware relation check: the agent samples plausible observer poses,
aligns local frames, and accepts a target only if the spatial relations can be satisfied from at
least one viewpoint. The pipeline requires no task-specific training or fine-tuning; we attain
state-of-the-art performance on InstanceNav and CoIN-Bench. Ablations show that (i) encoding full
captions into the value map avoids wasted motion and (ii) explicit, viewpoint-aware 3D verification
prevents semantically plausible but incorrect stops. This suggests that geometry-grounded spatial
reasoning is a scalable alternative to heavy policy training or human-in-the-loop interaction for
fine-grained instance disambiguation in cluttered 3D scenes.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/4035 - Context-Nav - Context-Driven Exploration and Viewpoint-Aware 3D Spatial Reasoning for Instance Navigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jang, Won Shik, Kim, Ue-Hwan

