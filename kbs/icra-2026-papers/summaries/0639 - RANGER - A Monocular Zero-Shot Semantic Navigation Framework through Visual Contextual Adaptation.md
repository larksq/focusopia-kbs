---
doc_type: short
full_text: sources/0639 - RANGER - A Monocular Zero-Shot Semantic Navigation Framework through Visual Contextual Adaptation.md
---

# 0639. RANGER: A Monocular Zero-Shot Semantic Navigation Framework through Visual Contextual Adaptation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** RANGER: A Monocular Zero-Shot Semantic Navigation Framework through Visual Contextual Adaptation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.24212v3
- PDF: https://arxiv.org/pdf/2512.24212v3

## Abstract-backed summary

Efficient target localization and autonomous navigation in complex environments are fundamental to
real-world embodied applications. While recent advances in multimodal foundation models have enabled
zero-shot object goal navigation, allowing robots to search for arbitrary objects without
fine-tuning, existing methods face two key limitations: (1) heavy reliance on ground-truth depth and
pose information, which restricts applicability in real-world scenarios; and (2) lack of visual
in-context learning (VICL) capability to extract geometric and semantic priors from environmental
context, as in a short traversal video. To address these challenges, we propose RANGER, a novel
zero-shot, open-vocabulary semantic navigation framework that operates using only a monocular
camera. Leveraging powerful 3D foundation models, RANGER eliminates the dependency on depth and pose
while exhibiting strong VICL capability. By simply observing a short video of the target
environment, the system can also significantly improve task efficiency without requiring
architectural modifications or task-specific retraining. The framework integrates several key
components: keyframe-based 3D reconstruction, semantic point cloud generation, vision-language model
(VLM)-driven exploration value estimation, high-level adaptive waypoint selection, and low-level
action execution. Experiments on the HM3D benchmark and real-world environments demonstrate that
RANGER achieves competitive performance in terms of navigation success rate and exploration
efficiency, while showing superior VICL adaptability, with no previous 3D mapping of the environment
required.

## Key concepts

- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/navigation-complex|Navigation Complex]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/0639 - RANGER - A Monocular Zero-Shot Semantic Navigation Framework through Visual Contextual Adaptation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ming-Ming Yu, Yi Chen, Börje F. Karlsson, Wenjun Wu

