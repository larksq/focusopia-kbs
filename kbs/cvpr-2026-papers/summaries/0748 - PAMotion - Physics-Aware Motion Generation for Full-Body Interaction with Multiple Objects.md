---
doc_type: short
full_text: sources/0748 - PAMotion - Physics-Aware Motion Generation for Full-Body Interaction with Multiple Objects.md
---

# 0748. PAMotion: Physics-Aware Motion Generation for Full-Body Interaction with Multiple Objects

**Source type:** CVPR 2026 accepted paper
**Paper title:** PAMotion: Physics-Aware Motion Generation for Full-Body Interaction with Multiple Objects
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Di_PAMotion_Physics-Aware_Motion_Generation_for_Full-Body_Interaction_with_Multiple_Objects_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Di_PAMotion_Physics-Aware_Motion_Generation_for_Full-Body_Interaction_with_Multiple_Objects_CVPR_2026_paper.pdf

## Abstract-backed summary

We present PAMotion, a physics-aware diffusion framework for generating realistic full-body human
interactions with multiple objects.Existing diffusion-based methods that jointly synthesize human
and object motions often struggle to capture the intricate physical interactions--especially those
involving complex hand-object contacts. To address this issue, in this paper, we begin with our key
observation: in everyday, slow-motion scenarios, object accelerations inherently reveal the
underlying physical interactions.If an object's acceleration aligns with gravity, it is likely in
free motion with no physical contact from human or other objects; otherwise, it must be in
contact--directly or indirectly--with the human body. Building on this intuition, PAMotion jointly
models full-body human motion, object motion, and their corresponding accelerations, enforcing
physical plausibility through a physics-aware interaction loss.In this loss, we softly penalizes
violations of consistency between object acceleration and human-object contact states. PAMotion
follows a coarse-to-fine pipline: we first synthesize global torso and object translations, then
conditionally refine hand motions and object rotations, achieving both high-level motion-text
consistency and low-level physical fidelity. Experiments on two challenging datasets HIMO and
ParaHome demonstrate that PAMotion achieves state-of-the-art performance in generating realistic,
physically consistent full-body manipulation sequences involving multiple objects. Our code is
released at https://github.com/liyuheng520/PAMotion.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/0748 - PAMotion - Physics-Aware Motion Generation for Full-Body Interaction with Multiple Objects]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Di, Yan, Li, Yuheng, Wang, Yaoxing, Liu, Mengge, Gao, Shan, Ji, Xiangyang

