---
doc_type: short
full_text: sources/2225 - Robust Promptable Video Object Segmentation.md
---

# 2225. Robust Promptable Video Object Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Robust Promptable Video Object Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Robust_Promptable_Video_Object_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Robust_Promptable_Video_Object_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

The performance of promptable video object segmentation (PVOS) models substantially degrades under
input corruptions, which prevents PVOS deployment in safety-critical domains. This paper offers the
first comprehensive study on robust PVOS (RobustPVOS). We first construct a new, comprehensive
benchmark with two real-world evaluation datasets of 351 video clips and more than 2,500 object
masks under real-world adverse conditions. At the same time, we generate synthetic training data by
applying diverse and temporally varying corruptions to existing VOS datasets. Moreover, we present a
new RobustPVOS method, dubbed Memory-object-conditioned Gated-rank Adaptation (MoGA). The key to
successfully performing RobustPVOS is two-fold: effectively handling object-specific degradation and
ensuring temporal consistency in predictions. MoGA leverages object-specific representations
maintained in memory across frames to condition the robustification process, which allows the model
to handle each tracked object differently in a temporally consistent way. Extensive experiments on
our benchmark validate MoGA's efficacy, showing consistent and significant improvements across
diverse corruption types on both synthetic and real-world datasets, establishing a strong baseline
for future RobustPVOS research. Our benchmark is publicly available at
https://sohyun-l.github.io/RobustPVOS_project_page/.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/referring-segmentation|Referring Segmentation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2225 - Robust Promptable Video Object Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Sohyun, Gwon, Yeho, Hoyer, Lukas, Schindler, Konrad, Sakaridis, Christos, Kwak, Suha

