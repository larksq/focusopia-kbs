---
doc_type: short
full_text: sources/2046 - FG-Portrait - 3D Flow Guided Editable Portrait Animation.md
---

# 2046. FG-Portrait: 3D Flow Guided Editable Portrait Animation

**Source type:** CVPR 2026 accepted paper
**Paper title:** FG-Portrait: 3D Flow Guided Editable Portrait Animation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_FG-Portrait_3D_Flow_Guided_Editable_Portrait_Animation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_FG-Portrait_3D_Flow_Guided_Editable_Portrait_Animation_CVPR_2026_paper.pdf

## Abstract-backed summary

Motion transfer from the driving to the source portrait remains a key challenge in the portrait
animation. Current diffusion-based approaches condition only on the driving motion, which fails to
capture source-to-driving correspondences and consequently yields suboptimal motion transfer.
Although flow estimation provides an alternative, predicting dense correspondences from 2D input is
ill-posed and often yields inaccurate animation. We address this problem by introducing 3D flows, a
learning-free and geometry-driven motion correspondence directly computed from parametric 3D head
models. To integrate this 3D prior into diffusion model, we introduce 3D flow encoding to query
potential 3D flows for each target pixel to indicate its displacement back to the source location.
To obtain 3D flows aligned with 2D motion changes, we further propose depth-guided sampling to
accurately locate the corresponding 3D points for each pixel. Beyond high-fidelity portrait
animation, our model further supports user-specified editing of facial expression and head pose.
Extensive experiments demonstrate the superiority of our method on consistent driving motion
transfer as well as faithful source identity preservation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/talking-head-generation|Talking Head Generation]]

## Source note

- [[sources/2046 - FG-Portrait - 3D Flow Guided Editable Portrait Animation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Yating, Miao, Yunqi, Ververas, Evangelos, Deng, Jiankang, Song, Jifei

