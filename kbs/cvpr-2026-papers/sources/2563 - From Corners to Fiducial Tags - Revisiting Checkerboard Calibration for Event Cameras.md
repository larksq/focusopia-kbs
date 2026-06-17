---
doc_type: source
venue: CVPR 2026
paper_index: 2563
---

# 2563. From Corners to Fiducial Tags: Revisiting Checkerboard Calibration for Event Cameras

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ryu_From_Corners_to_Fiducial_Tags_Revisiting_Checkerboard_Calibration_for_Event_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ryu_From_Corners_to_Fiducial_Tags_Revisiting_Checkerboard_Calibration_for_Event_CVPR_2026_paper.pdf
- Authors: Ryu, Taehun, Kang, Changwoo, Joo, Kyungdon
- Local PDF: not downloaded

## Linked summary

- [[summaries/2563 - From Corners to Fiducial Tags - Revisiting Checkerboard Calibration for Event Cameras]]

## Concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Abstract

The conventional checkerboard-based calibration for standard cameras faces fundamental limitations
when applied to bio-inspired event cameras. Specifically, this stems from two challenges: (i) Events
are triggered asynchronously at different timestamps along motion trajectories. If we accumulate
them directly on the image plane, it causes temporal misalignment and produces blurred edges. (ii)
Checkerboard corners on event cameras show near-zero event occurrence at the corner itself. This
hinders reliable corner localization and makes calibration difficult. To address these issues, we
present a novel calibration framework that directly detects checkerboard corners from event data
without learning-based grayscale image reconstruction. We first mathematically analyze the absence
of events at corner points. Based on this fact, we then leverage edge-driven event cues to
initialize corner positions. Using the near-zero event occurrence at checkerboard corners, we
gradually refine the estimated corner toward low event-density regions, achieving sub-pixel
accuracy. Furthermore, we extend the corner detection to fiducial markers such as AprilTag,
resulting in reliable detection even under partial visibility or occlusion. Evaluations on
self-collected and public data demonstrate reliable checkerboard corner detection and stable camera
calibration. Additional information is available at the following link:
https://vision3d-lab.github.io/corner2tag/.

