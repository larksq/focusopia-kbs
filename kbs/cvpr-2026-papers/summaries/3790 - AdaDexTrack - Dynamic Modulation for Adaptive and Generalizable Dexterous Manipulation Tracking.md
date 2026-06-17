---
doc_type: short
full_text: sources/3790 - AdaDexTrack - Dynamic Modulation for Adaptive and Generalizable Dexterous Manipulation Tracking.md
---

# 3790. AdaDexTrack: Dynamic Modulation for Adaptive and Generalizable Dexterous Manipulation Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** AdaDexTrack: Dynamic Modulation for Adaptive and Generalizable Dexterous Manipulation Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Adalibieke_AdaDexTrack_Dynamic_Modulation_for_Adaptive_and_Generalizable_Dexterous_Manipulation_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Adalibieke_AdaDexTrack_Dynamic_Modulation_for_Adaptive_and_Generalizable_Dexterous_Manipulation_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

Language is a natural way to command robots, but converting a single instruction into a
long-horizon, contact-rich hand-object interaction remains challenging: synthesized references are
noisy, human-to-robot retargeting introduces embodiment bias, and fixed-reference tracking lets
small errors snowball. We address this with AdaDexTrack, a modulator-in-the-loop framework for
language-conditioned manipulation tracking. A distilled generalist tracker serves as the skill
carrier, while a tightly aligned modulator performs three feedback corrections: reference modulation
(continual adjustment of what to track), object-latent modulation (online adaptation of the object
representation to recruit suitable skills), and positional-target modulation (small state-dependent
refinements for execution). The tracker is learned via large-scale specialist to generalist
distillation on a corpus of language-conditioned hand-object trajectories; the modulator is trained
with RL under the same task objective, ensuring tight coupling. Across large-scale evaluations,
AdaDexTrack consistently outperforms prior SOTA on unseen-trajectory and unseen-object sets in both
average tracking error and success rate, demonstrating robustness and generalization. We further
show zero-shot sim-to-real transfer on real hardware, where adding the modulator yields substantial
gains over a tracker-only variant. AdaDexTrack reframes language-conditioned dexterous manipulation
as modulated tracking, replacing the open-loop, fixed-reference tracking with in-loop modulation
that adjusts the reference, object latent, and positional target, yielding drift-resistant execution
from noisy text references.

## Key concepts

- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/3790 - AdaDexTrack - Dynamic Modulation for Adaptive and Generalizable Dexterous Manipulation Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Adalibieke, Jianibieke, Han, Qianwei, Liu, Xueyi, Qin, Yuzhe, Yi, Li

