---
doc_type: short
full_text: sources/0376 - Decoupled Generative Modeling for Human-Object Interaction Synthesis.md
---

# 0376. Decoupled Generative Modeling for Human-Object Interaction Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Decoupled Generative Modeling for Human-Object Interaction Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jung_Decoupled_Generative_Modeling_for_Human-Object_Interaction_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jung_Decoupled_Generative_Modeling_for_Human-Object_Interaction_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Synthesizing realistic human-object interaction (HOI) is essential for 3D computer vision and
robotics, underpinning animation and embodied control. Existing approaches often require manually
specified intermediate waypoints and place all optimization objectives on a single network, which
increases complexity, reduces flexibility, and leads to errors such as unsynchronized human and
object motion or penetration. To address these issues, we propose Decoupled Generative Modeling for
Human-Object Interaction Synthesis (DecHOI), which separates path planning and action synthesis. A
trajectory generator first produces human and object trajectories without prescribed waypoints, and
an action generator conditions on these paths to synthesize detailed motions. To further improve
contact realism, we employ adversarial training with a discriminator that focuses on the dynamics of
distal joints. The framework also models a moving counterpart and supports responsive, long-sequence
planning in dynamic scenes, while preserving plan consistency. Across two benchmarks,
FullBodyManipulation and 3D-FUTURE, DecHOI surpasses prior methods on most quantitative metrics and
qualitative evaluations, and perceptual studies likewise prefer our results.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/motion-planning|Motion Planning]]

## Source note

- [[sources/0376 - Decoupled Generative Modeling for Human-Object Interaction Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jung, Hwanhee, Lee, Seunggwan, Yoon, Jeongyoon, Kim, SeungHyeon, Nam, Giljoo, Huang, Qixing, Kim, Sangpil

