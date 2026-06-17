---
doc_type: short
full_text: sources/0333 - SAMIX - Reinforcing SAM2 with Semantic Adapter and Reference Selecting Policy for Mix-Supervised Segmentation.md
---

# 0333. SAMIX: Reinforcing SAM2 with Semantic Adapter and Reference Selecting Policy for Mix-Supervised Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SAMIX: Reinforcing SAM2 with Semantic Adapter and Reference Selecting Policy for Mix-Supervised Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_SAMIX_Reinforcing_SAM2_with_Semantic_Adapter_and_Reference_Selecting_Policy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_SAMIX_Reinforcing_SAM2_with_Semantic_Adapter_and_Reference_Selecting_Policy_CVPR_2026_paper.pdf

## Abstract-backed summary

Mix-supervised image segmentation aims to effectively leverage heterogeneous annotations. Recent
prompt-based advances utilize foundation models such as Segment Anything Model (SAM) to generate
pseudo-masks by treating weak labels as spatial prompts. However, these methods rely heavily on
sparse spatial priors, leading to suboptimal performance in ambiguous regions and overlooking the
potential of unlabeled data due to the absence of promptable cues. In this paper, we propose SAMIX,
a novel framework that adapts SAM2 into a semantic-aware pseudo-label generator SA-SAM2 by
incorporating a lightweight semantic adapter. Beyond being guided by sparse spatial prompts, SA-SAM2
facilitates dense contextual prompts provided by valuable image-mask reference pairs with shared
semantics. Another core component of SAMIX is the Selecting Policy Network (SPNet), which
auto-regressively retrieves relevant and complementary reference samples for each query image.
Unlike rule-based selections, SPNet is trained via reinforcement learning to actively explore
reference combinations that maximize pseudo-label quality. Guided by customized and verifiable
rewards associated with mask quality, the selection is directed toward semantically informative and
diverse contexts. We conduct extensive experiments on two general datasets (PASCAL VOC 2012 and
Cityscapes) and two specific datasets with ambiguous boundaries (camouflaged object detection and
image polyp segmentation). Across diverse mix-supervision settings, SAMIX consistently achieves
state-of-the-art performance. Codes are available at https://github.com/Huster-Hq/SAMIX.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0333 - SAMIX - Reinforcing SAM2 with Semantic Adapter and Reference Selecting Policy for Mix-Supervised Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Qiang, Wei, Jiajie, Yi, Zhenyu, Yan, Zhifen, Guo, Yingjie, Shi, Hongkuan, Ji, Ge-Peng, Li, Qiang, Wang, Zhiwei

