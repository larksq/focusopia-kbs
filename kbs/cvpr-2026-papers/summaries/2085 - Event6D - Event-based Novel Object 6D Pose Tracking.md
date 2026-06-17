---
doc_type: short
full_text: sources/2085 - Event6D - Event-based Novel Object 6D Pose Tracking.md
---

# 2085. Event6D: Event-based Novel Object 6D Pose Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** Event6D: Event-based Novel Object 6D Pose Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kang_Event6D_Event-based_Novel_Object_6D_Pose_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kang_Event6D_Event-based_Novel_Object_6D_Pose_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

Event cameras provide microsecond latency, making them suitable for 6D object pose tracking in fast,
dynamic scenes where conventional RGB and depth pipelines suffer from motion blur and large pixel
displacements. We introduce EventTrack6D, an event-depth tracking framework that generalizes to
novel objects without object-specific training by reconstructing both intensity and depth at
arbitrary timestamps between depth frames. Conditioned on the most recent depth measurement, our
dual reconstruction recovers dense photometric and geometric cues from sparse event streams. Our
EventTrack6D operates at over 120 FPS and maintains temporal consistency under rapid motion. To
support training and evaluation, we introduce a comprehensive benchmark suite: a large-scale
synthetic dataset for training and two complementary evaluation sets, including real and simulated
event datasets. Trained exclusively on synthetic data, EventTrack6D generalizes effectively to
real-world scenarios without fine-tuning, maintaining accurate tracking across diverse objects and
motion patterns. Our method and datasets validate the effectiveness of event cameras for event-based
6D pose tracking of novel objects. Code and datasets are publicly available at
https://chohoonhee.github.io/Event6D.

## Key concepts

- [[concepts/6d-pose-estimation|6D Pose Estimation]]
- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/2085 - Event6D - Event-based Novel Object 6D Pose Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kang, Jae-Young, Cho, Hoonhee, Lee, Taeyeop, Kang, Minjun, Wen, Bowen, Kim, Youngho, Yoon, Kuk-Jin

