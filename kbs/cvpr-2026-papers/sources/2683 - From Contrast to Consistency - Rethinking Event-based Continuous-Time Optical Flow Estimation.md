---
doc_type: source
venue: CVPR 2026
paper_index: 2683
---

# 2683. From Contrast to Consistency: Rethinking Event-based Continuous-Time Optical Flow Estimation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_From_Contrast_to_Consistency_Rethinking_Event-based_Continuous-Time_Optical_Flow_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_From_Contrast_to_Consistency_Rethinking_Event-based_Continuous-Time_Optical_Flow_Estimation_CVPR_2026_paper.pdf
- Authors: Hu, Rui, Wu, Song, Yang, Wen, Wu, Jinjian
- Local PDF: not downloaded

## Linked summary

- [[summaries/2683 - From Contrast to Consistency - Rethinking Event-based Continuous-Time Optical Flow Estimation]]

## Concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/scene-flow-estimation|Scene Flow Estimation]]

## Abstract

Estimating continuous optical flow is a fundamental yet challenging problem in dynamic visual
perception. Event-based cameras, with microsecond latency and high dynamic range, capture brightness
changes asynchronously, offering a unique opportunity to model motion with fine temporal precision.
However, the scarcity of temporally dense ground-truth annotations limits the effectiveness of
supervised learning, while contrast maximization (CM) frameworks, focused on sharpening the Image of
Warped Events (IWE), often neglect temporal continuity and structural coherence, leading to
distorted trajectories under complex motion.To overcome these challenges, we propose a
hybrid-supervised framework for continuous-time optical flow estimation, grounded in the principle
of Spatio-temporal Structural Consistency (STSC). This paradigm jointly enforces local structural
stability and trajectory continuity, ensuring physically coherent motion across time. To further
enhance representation and robustness, we design a bidirectionally complementary multi-scale
architecture and employ a curriculum-guided hybrid training strategy, enabling a smooth transition
from supervised point constraints to self-supervised manifold regularization.Comprehensive
experiments across multiple benchmarks show that our method achieves state-of-the-art performance in
both continuous-time and standard optical flow estimation, demonstrating the effectiveness of the
proposed learning paradigm.

