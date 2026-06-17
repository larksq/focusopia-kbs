---
doc_type: short
full_text: sources/0006 - On the Generalization Capabilities, Design Choices and Limitations of Keypoint Imitation Learning.md
---

# 0006. On the Generalization Capabilities, Design Choices and Limitations of Keypoint Imitation Learning

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** On the Generalization Capabilities, Design Choices and Limitations of Keypoint Imitation Learning
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.26649v1
- PDF: https://arxiv.org/pdf/2605.26649v1

## Abstract-backed summary

RGB-based imitation learning requires many demonstrations to generalize to unseen objects or scenes,
motivating research into intermediate representations to improve generalization for robotic
manipulation. Visual foundation models enable one-shot extraction of keypoints to provide such
representation. However, it remains unclear how to integrate them into imitation learning optimally
and when they outperform alternative representations. We combine approaches from previous works on
keypoint imitation learning (KIL) and investigate several design choices to provide practical
guidelines. Using over 2000 real-world rollouts, we also assess the generalization capabilities of
KIL to unseen objects and scene variations. KIL achieves a 75% overall success rate across five
tasks, significantly outperforming the RGB baseline (47%) and performing on par with S2-diffusion
(73%). Finally, we explore the limitations of the foundation models used for keypoint extraction and
extend KIL to tasks with multiple object instances. Our results confirm KIL as a data-efficient
approach for robot learning, though it does not outperform alternative representations and inherits
limitations of the foundation models used for keypoint extraction. All rollout videos,
demonstrations, and results are available at https://kil-manipulation.github.io/.

## Key concepts

- [[concepts/abstraction-world-enable|Abstraction World Enable]]
- [[concepts/abstraction-world-enable-search|Abstraction World Enable Search]]
- [[concepts/acquire-how-they|Acquire How They]]

## Source note

- [[sources/0006 - On the Generalization Capabilities, Design Choices and Limitations of Keypoint Imitation Learning]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Thomas Lips, Marco Moletta, Michael C. Welle, Danica Kragic, Francis wyffels

