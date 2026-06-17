---
doc_type: short
full_text: sources/3086 - AnthroTAP - Learning Point Tracking with Real-World Motion.md
---

# 3086. AnthroTAP: Learning Point Tracking with Real-World Motion

**Source type:** CVPR 2026 accepted paper
**Paper title:** AnthroTAP: Learning Point Tracking with Real-World Motion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_AnthroTAP_Learning_Point_Tracking_with_Real-World_Motion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_AnthroTAP_Learning_Point_Tracking_with_Real-World_Motion_CVPR_2026_paper.pdf

## Abstract-backed summary

Point tracking models often struggle to generalize to real-world videos because large-scale training
data is predominantly synthetic--the only source currently feasible to produce at scale. Collecting
real-world annotations, however, is prohibitively expensive, as it requires tracking hundreds of
points across frames. We introduce AnthroTAP, an automated pipeline that generates large-scale
pseudo-labeled point tracking data from real human motion videos. Leveraging the structured
complexity of human movement--non-rigid deformations, articulated motion, and frequent
occlusions--AnthroTAP fits Skinned Multi-Person Linear (SMPL) models to detected humans, projects
mesh vertices onto image planes, resolves occlusions via ray-casting, and filters unreliable tracks
using optical flow consistency. A model trained on the AnthroTAP dataset achieves state-of-the-art
performance on TAP-Vid, a challenging general-domain benchmark for tracking any point on diverse
rigid and non-rigid objects (e.g., humans, animals, robots, and vehicles). Our approach outperforms
recent self-training methods trained on vastly larger real datasets, while requiring only one day of
training on 4 GPUs. AnthroTAP shows that structured human motion offers a scalable and effective
source of real-world supervision for point tracking.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/point-tracking|Point Tracking]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/3086 - AnthroTAP - Learning Point Tracking with Real-World Motion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Inès Hyeonsu, Cho, Seokju, Koo, Jahyeok, Park, Junghyun, Huang, Jiahui, Lee, Honglak, Lee, Joon-Young, Kim, Seungryong

