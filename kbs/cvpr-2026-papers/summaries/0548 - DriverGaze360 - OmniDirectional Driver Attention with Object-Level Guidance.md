---
doc_type: short
full_text: sources/0548 - DriverGaze360 - OmniDirectional Driver Attention with Object-Level Guidance.md
---

# 0548. DriverGaze360: OmniDirectional Driver Attention with Object-Level Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** DriverGaze360: OmniDirectional Driver Attention with Object-Level Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Govil_DriverGaze360_OmniDirectional_Driver_Attention_with_Object-Level_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Govil_DriverGaze360_OmniDirectional_Driver_Attention_with_Object-Level_Guidance_CVPR_2026_paper.pdf

## Abstract-backed summary

Predicting driver attention is a critical problem for developing explainable autonomous driving
systems and understanding driver behavior in mixed human-autonomous vehicle traffic scenarios.
Although significant progress has been made through large-scale driver attention datasets and deep
learning architectures, existing works are constrained by narrow frontal field-of-view and limited
driving diversity. Consequently, they fail to capture the full spatial context of driving
environments, especially during lane changes, turns, and interactions involving peripheral objects
such as pedestrians or cyclists. In this paper, we introduce DriverGaze360, a large-scale 360 field
of view driver attention dataset, containing 1 million gaze-labeled frames collected from 19 human
drivers, enabling comprehensive omnidirectional modeling of driver gaze behavior. Moreover, our
panoramic attention prediction approach, DriverGaze360-Net, jointly learns attention maps and
attended objects by employing an auxiliary semantic segmentation head. This improves spatial
awareness and attention prediction across wide panoramic inputs. Extensive experiments demonstrate
that DriverGaze360-Net achieves state-of-the-art attention prediction performance on multiple
metrics on panoramic driving images. Dataset and method available at
https://dfki-av.github.io/drivergaze360/.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0548 - DriverGaze360 - OmniDirectional Driver Attention with Object-Level Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Govil, Shreedhar, Stricker, Didier, Rambach, Jason

