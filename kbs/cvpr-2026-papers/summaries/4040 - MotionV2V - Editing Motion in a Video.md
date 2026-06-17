---
doc_type: short
full_text: sources/4040 - MotionV2V - Editing Motion in a Video.md
---

# 4040. MotionV2V: Editing Motion in a Video

**Source type:** CVPR 2026 accepted paper
**Paper title:** MotionV2V: Editing Motion in a Video
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Burgert_MotionV2V_Editing_Motion_in_a_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Burgert_MotionV2V_Editing_Motion_in_a_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

While generative video models have achieved remarkable fidelity and consistency, applying these
capabilities to video editing remains a complex challenge. Recent research has extensively explored
motion controllability as a means to enhance text-to-video generation or image animation; however,
we identify precise motion control as a promising, yet under-explored, paradigm for editing existing
videos. In this work, we propose modifying video motion by directly editing sparse trajectories
extracted from the input. We term the deviation between input and output trajectories a 'motion
edit' and demonstrate that this representation, when coupled with a generative backbone, enables
many powerful video editing capabilities. To achieve this, we introduce a novel pipeline for
generating `motion counterfactuals' -- video pairs that share identical content but distinct motion
-- and fine-tune a motion-conditioned video diffusion architecture on this dataset. Our approach
allows for edits that start at any timestamp and propagate naturally. In a 4-way head-to-head user
study, our model achieves over 65% preference against prior work.

## Key concepts

- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-editing|Video Editing]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/4040 - MotionV2V - Editing Motion in a Video]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Burgert, Ryan, Herrmann, Charles, Cole, Forrester, Ryoo, Michael S, Wadhwa, Neal, Voynov, Andrey, Ruiz, Nataniel

