---
doc_type: short
full_text: sources/2237 - VGGT-Segmentor - Geometry-Enhanced Cross-View Segmentation.md
---

# 2237. VGGT-Segmentor: Geometry-Enhanced Cross-View Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** VGGT-Segmentor: Geometry-Enhanced Cross-View Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_VGGT-Segmentor_Geometry-Enhanced_Cross-View_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_VGGT-Segmentor_Geometry-Enhanced_Cross-View_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Instance-level object segmentation across disparate egocentric and exocentric views is a fundamental
challenge in visual understanding, critical for applications in embodied AI and remote
collaboration. This task is exceptionally difficult due to severe changes in scale, perspective, and
occlusion, which destabilize direct pixel-level matching. While recent geometry-aware models like
VGGT provide a strong foundation for feature alignment, we find they often fail at dense prediction
tasks due to significant pixel-level projection drift, even when their internal object-level
attention remains consistent. To bridge this gap, we introduce VGGT-Segmentor (VGGT-S), a framework
that unifies robust geometric modeling with pixel-accurate semantic segmentation. VGGT-S leverages
VGGT's powerful cross-view feature representation and introduces a novel Union Segmentation Head.
This head operates in three stages: mask prompt fusion, point-guided prediction, and iterative mask
refinement, effectively translating high-level feature alignment into a precise segmentation mask.
Furthermore, we propose a single-image self-supervised training strategy that eliminates the need
for paired annotations and enables strong generalization. On the Ego-Exo4D benchmark, VGGT-S sets a
new state-of-the-art, achieving 67.7% and 68.0% average IoU for Ego-Exo and Exo-Ego tasks,
respectively, significantly outperforming prior methods. Notably, our correspondence-free pretrained
model surpasses most fully-supervised baselines, demonstrating the effectiveness and scalability of
our approach.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/embodied-ai|Embodied AI]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2237 - VGGT-Segmentor - Geometry-Enhanced Cross-View Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Yulu, Zhang, Bohao, Tang, Zongheng, Liao, Jitong, Wu, Wenjun, Liu, Si

