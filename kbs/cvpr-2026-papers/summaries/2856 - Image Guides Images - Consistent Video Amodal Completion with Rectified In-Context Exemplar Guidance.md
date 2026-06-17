---
doc_type: short
full_text: sources/2856 - Image Guides Images - Consistent Video Amodal Completion with Rectified In-Context Exemplar Guidance.md
---

# 2856. Image Guides Images: Consistent Video Amodal Completion with Rectified In-Context Exemplar Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** Image Guides Images: Consistent Video Amodal Completion with Rectified In-Context Exemplar Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kong_Image_Guides_Images_Consistent_Video_Amodal_Completion_with_Rectified_In-Context_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kong_Image_Guides_Images_Consistent_Video_Amodal_Completion_with_Rectified_In-Context_CVPR_2026_paper.pdf

## Abstract-backed summary

Video amodal completion (VAC) aims to mimic the human brain's ability to implicitly perceive the
complete appearance of partially occluded objects, thereby facilitating recognition and
understanding. Existing VAC methods finetune video generation models on custom datasets, yet these
datasets often have unrealistic distributions and small scales due to the challenges of collecting
real amodal data, and thus limit their performance and generalization. To address this, we propose a
training-free framework by utilizing pre-trained image inpainting models for VAC and introducing
in-context (IC) learning to enhance inter-frame consistency. However, despite the satisfactory
performance of DiT-based IC Learning in generation tasks, task-agnostic global attention tends to
utilize irrelevant contextual information, resulting in completion failures when applied to amodal
completion. Additionally, IC Learning faces a cold-start problem with the exemplar construction. To
this end, we propose a consistent video amodal completion with rectified in-context exemplar
guidance. Specifically, we introduce rectified exemplar-guided completion by adjusting the attention
weights of exemplar relative to the target images for consistent completion, and adopt a dual-frame
calibrated exemplar rectification to tackle the cold-start issue. Quantitative and qualitative
experiments demonstrate that our method outperforms SOTAs, especially in terms of generalization and
robustness on uncommon data and under severe occlusion. Codes are available at
https://github.com/xxyCSCV/IC-Amodal.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2856 - Image Guides Images - Consistent Video Amodal Completion with Rectified In-Context Exemplar Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kong, Xiaoyu, Ren, Ketong, She, Dongyu, Dong, Weiming, Wang, Miao

