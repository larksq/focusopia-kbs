---
doc_type: source
venue: CVPR 2026
paper_index: 2620
---

# 2620. LiDAS: Lighting-driven Dynamic Active Sensing for Nighttime Perception

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/de_Moreau_LiDAS_Lighting-driven_Dynamic_Active_Sensing_for_Nighttime_Perception_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/de_Moreau_LiDAS_Lighting-driven_Dynamic_Active_Sensing_for_Nighttime_Perception_CVPR_2026_paper.pdf
- Authors: de Moreau, Simon, Bursuc, Andrei, El Idrissi, Hafid, Moutarde, Fabien
- Local PDF: not downloaded

## Linked summary

- [[summaries/2620 - LiDAS - Lighting-driven Dynamic Active Sensing for Nighttime Perception]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]

## Abstract

Nighttime environments pose significant challenges for camera-based perception, as existing methods
passively rely on the scene lighting. We introduce Lighting-driven Dynamic Active Sensing (LiDAS), a
closed-loop active illumination system that combines off-the-shelf visual perception models with
high-definition headlights. Rather than uniformly brightening the scene, LiDAS dynamically predicts
an optimal illumination field that maximizes downstream perception performance, i.e., decreasing
light on empty areas to reallocate it on object regions. LiDAS enables zero-shot nighttime
generalization of daytime-trained models through adaptive illumination control. Trained on synthetic
data and deployed zero-shot in real-world closed-loop driving scenarios, LiDAS enables +18.7% mAP50
and +5.0% mIoU over standard low-beam at equal power. It maintains performances while reducing
energy use by 40%. LiDAS complements domain-generalization methods, further strengthening robustness
without retraining. By turning readily available headlights into active vision actuators, LiDAS
offers a cost-effective solution to robust nighttime perception. Project page:
https://simondemoreau.github.io/LiDAS/

