---
doc_type: short
full_text: sources/2512 - Unsupervised 3d Motion Estimation Using Event Camera.md
---

# 2512. Unsupervised 3d Motion Estimation Using Event Camera

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unsupervised 3d Motion Estimation Using Event Camera
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_Unsupervised_3d_Motion_Estimation_Using_Event_Camera_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_Unsupervised_3d_Motion_Estimation_Using_Event_Camera_CVPR_2026_paper.pdf

## Abstract-backed summary

Estimating the 3D motion of scene points from 2D observations, typically parameterized by optical
flow and motion in depth, is a fundamental problem in computer vision. Existing learning-based
methods usually rely on supervised regression from densely labeled data, but their dependence on
annotations and limited use of geometric constraints restricts generalization, motivating
unsupervised solutions. Unsupervised 3D motion estimation is challenging because motion along the
viewing direction is unobservable, and optical flow and motion in depth are geometrically coupled,
making their separation ambiguous. Event cameras capture per-pixel brightness changes asynchronously
with microsecond latency, providing high temporal resolution and motion continuity. Projecting event
streams along different axes reveals spatiotemporal expansion and contraction patterns that encode
depth variation and geometric structure, offering rich cues for unsupervised estimation. Leveraging
these properties, we propose an unsupervised event-based 3D motion estimation framework that jointly
models optical flow and motion in depth. We first derive an analytical relationship to infer initial
motion in depth from estimated flow and further refine it using a directional expansion modulation
module that captures horizontal and vertical expansion-contraction patterns in event projections.
Finally, motion in depth is incorporated into optical flow warping under a contrast maximization
objective. Experiments on the CarlaEvent3D dataset show that our method achieves competitive
accuracy and strong generalization, advancing unsupervised 3D motion estimation in the event domain.

## Key concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/scene-flow-estimation|Scene Flow Estimation]]

## Source note

- [[sources/2512 - Unsupervised 3d Motion Estimation Using Event Camera]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Han, Zhai, Wei, Zhao, Tiesong, Li, Bin, Cao, Yang, Zha, Zheng-jun

