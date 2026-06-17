---
doc_type: short
full_text: sources/2158 - Recovering Physically Plausible Human-Object Interactions from Monocular Videos.md
---

# 2158. Recovering Physically Plausible Human-Object Interactions from Monocular Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** Recovering Physically Plausible Human-Object Interactions from Monocular Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Recovering_Physically_Plausible_Human-Object_Interactions_from_Monocular_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Recovering_Physically_Plausible_Human-Object_Interactions_from_Monocular_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

In this paper, we present a method to reconstruct physically plausible human-object interactions
(HOI) from monocular videos. While existing kinematic-based approaches produce visually plausible
motion, they often result in physical artifacts such as interpenetration and object floating. To
overcome these issues, we introduce a physics-guided reconstruction framework that begins with a
kinematic estimate and then refines it through a reinforcement learning (RL) policy trained to
reproduce the interaction in a physics simulator. Because kinematic estimates are typically noisy,
naive RL training can fail. Therefore, we propose an adaptive sampling strategy with a dual
self-updating mechanism that automatically identifies the frames with the most informative and
reliable kinematic reconstruction. Our process progressively improves reconstruction quality and
yields physically consistent HOI sequences. We demonstrate our approach on two standard benchmarks
and achieve clear improvements in physical plausibility metrics over state-of-the-art methods.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/2158 - Recovering Physically Plausible Human-Object Interactions from Monocular Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Dingbang, Vouga, Etienne, Huang, Qixing, Pavlakos, Georgios

