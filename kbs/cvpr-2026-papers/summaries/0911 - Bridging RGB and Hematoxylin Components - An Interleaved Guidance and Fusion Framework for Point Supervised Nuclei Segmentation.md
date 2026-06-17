---
doc_type: short
full_text: sources/0911 - Bridging RGB and Hematoxylin Components - An Interleaved Guidance and Fusion Framework for Point Supervised Nuclei Segmentation.md
---

# 0911. Bridging RGB and Hematoxylin Components: An Interleaved Guidance and Fusion Framework for Point Supervised Nuclei Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bridging RGB and Hematoxylin Components: An Interleaved Guidance and Fusion Framework for Point Supervised Nuclei Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huan_Bridging_RGB_and_Hematoxylin_Components_An_Interleaved_Guidance_and_Fusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huan_Bridging_RGB_and_Hematoxylin_Components_An_Interleaved_Guidance_and_Fusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Nuclei instance segmentation in histopathology images is essential for diagnostic accuracy and
downstream computational tasks, yet this task relies heavily on expensive pixel level annotations.
Although point level annotations substantially reduce the annotation burden for pathologists, many
existing methods utilize only a single type of image and overlook the complementary information
contained in alternative representations. To address this limitation, we propose DFGNet, a weakly
supervised framework that utilizes dual-representation complementary fusion and interleaved guidance
learning by jointly modeling RGB images and their corresponding Hematoxylin components. From the
complementary fusion perspective, we propose a Reciprocal Cross-scale Dynamic Fusion Module (RCDF)
and an Entropy Confidence Aggregation Unit (ECAU) to integrate multi-scale complementary cues and
adaptively combine the outputs of the dual branches. In terms of interleaved guidance, we also
propose an Interleaved point-Guided Attention (IGA) that enables bidirectional refinement between
the segmentation task and the kernel prediction task. Experiments on three benchmark datasets show
that DFGNet achieves state-of-the-art performance across multiple metrics and significantly
outperforms existing methods. It also demonstrates strong generalization across tissue types and
remains robust to annotation shifts in real-world scenarios.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0911 - Bridging RGB and Hematoxylin Components - An Interleaved Guidance and Fusion Framework for Point Supervised Nuclei Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huan, Zihan, Pan, Xipeng, Zhang, Hualong, Feng, Siyang, Lan, Rushi, Wang, Huadeng, Lu, Haoxiang, Liu, Zhenbing

