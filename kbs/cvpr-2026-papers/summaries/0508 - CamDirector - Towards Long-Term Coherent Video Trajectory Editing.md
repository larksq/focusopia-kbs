---
doc_type: short
full_text: sources/0508 - CamDirector - Towards Long-Term Coherent Video Trajectory Editing.md
---

# 0508. CamDirector: Towards Long-Term Coherent Video Trajectory Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** CamDirector: Towards Long-Term Coherent Video Trajectory Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yin_CamDirector_Towards_Long-Term_Coherent_Video_Trajectory_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yin_CamDirector_Towards_Long-Term_Coherent_Video_Trajectory_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Video (camera) trajectory editing aims to synthesize new videos that follow user-defined camera
paths while preserving scene content and plausibly inpainting previously unseen regions, upgrading
amateur footage into professionally styled videos. Existing VTE methods struggle with precise camera
control and long-range consistency because they either inject target poses through a
limited-capacity embedding or rely on single-frame warping with only implicit cross-frame
aggregation in video diffusion models. To address these issues, we introduce a new VTE framework
that 1) explicitly aggregates information across the entire source video via a hybrid warping
scheme. Specifically, static regions are progressively fused into a world cache then rendered to
target camera poses, while dynamic regions are directly warped; their fusion yields globally
consistent coarse frames that guide refinement.2) processes video segments jointly with their
history via a history-guided autoregressive diffusion model, while the world cache is incrementally
updated to reinforce already inpainted content, enabling long-term temporal coherence. Finally, we
present iPhone-PTZ, a new VTE benchmark with diverse camera motions and large trajectory variations,
and achieve state-of-the-art performance with fewer parameters.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/0508 - CamDirector - Towards Long-Term Coherent Video Trajectory Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yin, Kejia, Shi, Zhihao, Wan, Weilin, Zhou, Yuhongze, Yu, Yuanhao, Zuo, Xinxin, Sun, Qiang, Lu, Juwei

