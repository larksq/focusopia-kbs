---
doc_type: source
venue: CVPR 2026
paper_index: 2020
---

# 2020. SkillSight: Efficient First-Person Skill Assessment with Gaze

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_SkillSight_Efficient_First-Person_Skill_Assessment_with_Gaze_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_SkillSight_Efficient_First-Person_Skill_Assessment_with_Gaze_CVPR_2026_paper.pdf
- Authors: Wu, Chi Hsuan, Kumar, Ashutosh, Grauman, Kristen
- Local PDF: not downloaded

## Linked summary

- [[summaries/2020 - SkillSight - Efficient First-Person Skill Assessment with Gaze]]

## Concepts

- [[concepts/egocentric-vision|Egocentric Vision]]

## Abstract

Egocentric perception on smart glasses could transform how we learn new skills in the physical
world, but automatic skill assessment remains a fundamental technical challenge. We introduce
SkillSight for power-efficient skill assessment from first-person data. Central to our approach is
the hypothesis that skill level is evident not only in how a person performs an activity (video),
but also in how they directtheir attention when doing so (gaze). Our two-stage framework first
learns to jointly model gaze and egocentric video when predicting skill level, then distills a
gaze-only student model. At inference, the student model requires only gaze input, drastically
reducing power consumption by eliminating continuous video processing. Experiments on three datasets
spanning cooking, music, and sports establish, for the first time, the valuable role of gaze in
skill understanding across diverse real-world settings. Our SkillSight teacher model achieves
state-of-the-art performance, while our gaze-only student variant maintains high accuracy using 73x
less power than competing methods. These results pave the way for in-the-wild AI-supported skill
learning.

