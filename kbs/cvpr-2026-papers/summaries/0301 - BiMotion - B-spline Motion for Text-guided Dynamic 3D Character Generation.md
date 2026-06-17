---
doc_type: short
full_text: sources/0301 - BiMotion - B-spline Motion for Text-guided Dynamic 3D Character Generation.md
---

# 0301. BiMotion: B-spline Motion for Text-guided Dynamic 3D Character Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** BiMotion: B-spline Motion for Text-guided Dynamic 3D Character Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_BiMotion_B-spline_Motion_for_Text-guided_Dynamic_3D_Character_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_BiMotion_B-spline_Motion_for_Text-guided_Dynamic_3D_Character_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-guided dynamic 3D character generation has advanced rapidly, yet producing high-quality motion
that faithfully reflects rich textual descriptions remains challenging. Existing methods tend to
generate limited sub-actions or incoherent motion due to fixed-length temporal inputs and discrete
frame-wise representations that fail to capture rich motion semantics. We address these limitations
by representing motion with continuous differentiable B-spline curves, enabling more effective
motion generation without modifying the capabilities of the underlying generative model.
Specifically, our closed-form, Laplacian-regularized B-spline solver efficiently compresses
variable-length motion sequences into compact representations with a fixed number of control points.
Further, we introduce a normal-fusion strategy for input shape adherence along with
correspondence-aware and local-rigidity losses for motion-restoration quality. To train our model,
we collate BIMO, a new dataset containing diverse variable-length 3D motion sequences with rich,
high-quality text annotations. Extensive evaluations show that our feed-forward framework BiMotion
generates more expressive, higher-quality, and better prompt-aligned motions than existing
state-of-the-art methods, while also achieving faster generation. Our project page is at:
https://wangmiaowei.github.io/BiMotion.github.io/.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0301 - BiMotion - B-spline Motion for Text-guided Dynamic 3D Character Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Miaowei, Yan, Qingxuan, Cao, Zhi, Li, Yayuan, Mac Aodha, Oisin, Corso, Jason J, Vaxman, Amir

