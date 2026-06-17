---
doc_type: short
full_text: sources/1049 - Ego-InBetween - Generating Object State Transitions in Ego-Centric Videos.md
---

# 1049. Ego-InBetween: Generating Object State Transitions in Ego-Centric Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** Ego-InBetween: Generating Object State Transitions in Ego-Centric Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ge_Ego-InBetween_Generating_Object_State_Transitions_in_Ego-Centric_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ge_Ego-InBetween_Generating_Object_State_Transitions_in_Ego-Centric_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding physical transformation processes is crucial for both human cognition and artificial
intelligence systems, particularly from an egocentric perspective, which serves as a key bridge
between humans and machines in action modeling. We define this modeling process as Egocentric
Instructed Visual State Transition (EIVST), which involves generating intermediate frames that
depict object transformations between initial and target states under a brief action instruction.
EIVST poses two challenges for current generative models: (1) understanding the visual scenes of the
initial and target states and reasoning about transformation steps from an egocentric view, and (2)
generating a consistent intermediate transition that follows the given instruction while preserving
object appearance across the two visual states. To address these challenges, we propose the EgoIn
framework. It first infers the multi-step transition process between two given states using
TransitionVLM, fine-tuned on our curated dataset to better adapt to this task and reduce
hallucinated information. It then generates a sequence of frames based on transition conditions
produced by the proposed Transition Conditioning module. Additionally, we introduce Object-aware
Auxiliary Supervision to preserve consistent object appearance throughout the transition. Extensive
experiments on human-object and robot-object interaction datasets demonstrate EgoIn's superior
performance in generating semantically meaningful and visually coherent transformation sequences.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]

## Source note

- [[sources/1049 - Ego-InBetween - Generating Object State Transitions in Ego-Centric Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ge, Mengmeng, Isobe, Takashi, Jia, Xu, Sun, Yanan, Yang, Zetong, Wang, Weinong, Zhou, Dong, Li, Dong, Lu, Huchuan, Barsoum, Emad

