---
doc_type: short
full_text: sources/3216 - OpenDPR - Open-Vocabulary Change Detection via Vision-Centric Diffusion-Guided Prototype Retrieval for Remote Sensing Imagery.md
---

# 3216. OpenDPR: Open-Vocabulary Change Detection via Vision-Centric Diffusion-Guided Prototype Retrieval for Remote Sensing Imagery

**Source type:** CVPR 2026 accepted paper
**Paper title:** OpenDPR: Open-Vocabulary Change Detection via Vision-Centric Diffusion-Guided Prototype Retrieval for Remote Sensing Imagery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_OpenDPR_Open-Vocabulary_Change_Detection_via_Vision-Centric_Diffusion-Guided_Prototype_Retrieval_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_OpenDPR_Open-Vocabulary_Change_Detection_via_Vision-Centric_Diffusion-Guided_Prototype_Retrieval_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-vocabulary change detection (OVCD) seeks to recognize arbitrary changes of interest by enabling
generalization beyond a fixed set of predefined classes. We reformulate OVCD as a two-stage
pipeline: first generate class-agnostic change proposals using visual foundation models (VFMs) such
as SAM and DINOv2, and then perform category identification with vision-language models (VLMs) such
as CLIP. We reveal that category identification errors are the primary bottleneck of OVCD, mainly
due to the limited ability of VLMs based on image-text matching to represent fine-grained land-cover
categories. To address this, we propose OpenDPR, a training-free vision-centric diffusion-guided
prototype retrieval framework. OpenDPR leverages diffusion models to construct diverse prototypes
for target categories offline, and to perform similarity retrieval with change proposals in the
visual space during inference. The secondary bottleneck lies in change localization, due to the
inherent lack of change priors in VFMs. To bridge this gap, we design a spatial-to-change weakly
supervised change detection module named S2C to adapt their strong spatial modeling capabilities for
change localization. Integrating the pretrained S2C into OpenDPR leads to an optional weakly
supervised variant named OpenDPR-W, which further improves OVCD with minimal supervision.
Experimental results on four benchmark datasets demonstrate that the proposed methods achieve
state-of-the-art performance under both supervision modes. Code is available at
https://github.com/guoqi2002/OpenDPR.

## Key concepts

- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3216 - OpenDPR - Open-Vocabulary Change Detection via Vision-Centric Diffusion-Guided Prototype Retrieval for Remote Sensing Imagery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Qi, Wang, Jue, Liu, Yinhe, Zhong, Yanfei

