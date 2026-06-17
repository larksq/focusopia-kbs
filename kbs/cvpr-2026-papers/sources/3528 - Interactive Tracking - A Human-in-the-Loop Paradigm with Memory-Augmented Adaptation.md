---
doc_type: source
venue: CVPR 2026
paper_index: 3528
---

# 3528. Interactive Tracking: A Human-in-the-Loop Paradigm with Memory-Augmented Adaptation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Interactive_Tracking_A_Human-in-the-Loop_Paradigm_with_Memory-Augmented_Adaptation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Interactive_Tracking_A_Human-in-the-Loop_Paradigm_with_Memory-Augmented_Adaptation_CVPR_2026_paper.pdf
- Authors: Huang, Yuqing, Zeng, Guotian, Yuan, Zhenqiao, He, Zhenyu, Li, Xin, Wang, Yaowei, Yang, Ming-Hsuan
- Local PDF: not downloaded

## Linked summary

- [[summaries/3528 - Interactive Tracking - A Human-in-the-Loop Paradigm with Memory-Augmented Adaptation]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

Existing visual trackers mainly operate in a non-interactive, fire-and-forget manner, making them
impractical for real-world scenarios that require human-in-the-loop adaptation. To overcome this
limitation, we introduce Interactive Tracking, a new paradigm that allows users to guide the tracker
at any time using natural language commands. To support research in this direction, we make three
main contributions. First, we present InteractTrack, the first large-scale benchmark for interactive
tracking, containing 150 videos with dense bounding box annotations and timestamped language
instructions. Second, we propose a comprehensive evaluation protocol and evaluate 25 representative
trackers, showing that state-of-the-art methods fail in interactive scenarios--strong performance on
conventional benchmarks does not transfer. Third, we introduce Interactive Memory-Augmented Tracking
(IMAT), a new baseline that employs a dynamic memory mechanism to learn from user feedback and
update tracking behavior accordingly. Our benchmark, protocol, and baseline establish a foundation
for developing more intelligent, adaptive, and collaborative tracking systems, bridging the gap
between automated perception and human guidance. The full benchmark, tracking results, and analysis
are available at \href https://github.com/NorahGreen/InteractTrack.git this URL .

