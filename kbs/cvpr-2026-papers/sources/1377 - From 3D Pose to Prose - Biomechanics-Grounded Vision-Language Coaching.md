---
doc_type: source
venue: CVPR 2026
paper_index: 1377
---

# 1377. From 3D Pose to Prose: Biomechanics-Grounded Vision-Language Coaching

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ji_From_3D_Pose_to_Prose_Biomechanics-Grounded_Vision-Language_Coaching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ji_From_3D_Pose_to_Prose_Biomechanics-Grounded_Vision-Language_Coaching_CVPR_2026_paper.pdf
- Authors: Ji, Yuyang, Shen, Yixuan, Zhu, Shengjie, Kong, Yu, Liu, Feng
- Local PDF: not downloaded

## Linked summary

- [[summaries/1377 - From 3D Pose to Prose - Biomechanics-Grounded Vision-Language Coaching]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

We present BioCoach, a biomechanics-grounded vision-language framework for fitness coaching from
streaming video. BioCoach fuses two signals, visual appearance and 3D skeletal kinematics, through a
novel three-stage pipeline: an exercise-specific degree-of-freedom selector that focuses analysis on
salient joints; a structured biomechanical context that pairs individualized morphometrics with
cycle and constraint analysis; and a vision-biomechanics conditioned feedback module that applies
cross-attention to generate precise, actionable text. Using parameter-efficient training that
freezes the vision and language backbones, BioCoach yields transparent, personalized reasoning
rather than pattern matching. To enable learning and fair evaluation, we augment QEVD-fit-coach with
biomechanics-oriented feedback to create QEVD-bio-fit-coach, and we introduce a biomechanics-aware
LLM judge metric. BioCoach delivers clear gains on QEVD-bio-fit-coach across lexical and judgment
metrics while maintaining temporal triggering; on the original QEVD-fit-coach, it improves text
quality and correctness with near-parity timing, demonstrating that explicit kinematics and
constraints are key to accurate, phase-aware coaching.

