---
doc_type: short
full_text: sources/3191 - UARE - A Unified Vision-Language Model for Image Quality Assessment, Restoration, and Enhancement.md
---

# 3191. UARE: A Unified Vision-Language Model for Image Quality Assessment, Restoration, and Enhancement

**Source type:** CVPR 2026 accepted paper
**Paper title:** UARE: A Unified Vision-Language Model for Image Quality Assessment, Restoration, and Enhancement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_UARE_A_Unified_Vision-Language_Model_for_Image_Quality_Assessment_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_UARE_A_Unified_Vision-Language_Model_for_Image_Quality_Assessment_Restoration_CVPR_2026_paper.pdf

## Abstract-backed summary

Image quality assessment (IQA) and image restoration are fundamental problems in low-level vision.
Although IQA and restoration are closely connected conceptually, most existing work treats them in
isolation. Recent advances in unified multimodal understanding-generation models demonstrate
promising results and indicate that stronger understanding can improve generative performance. This
motivates a single model that unifies IQA and restoration and explicitly studies how IQA can guide
restoration, a setting that remains largely underexplored yet highly valuable. In this paper, we
propose UARE, to our knowledge the first Unified vision-language model for image quality Assessment,
Restoration, and Enhancement. Built on pretrained unified understanding and generation models, we
introduce a two-stage training framework. First, a progressive, easy-to-hard schedule expands from
single-type distortions to higher-order mixed degradations, enabling UARE to handle multiple
degradations. Second, we perform unified fine-tuning of quality understanding and restoration with
interleaved text-image data, aligning IQA signals with restoration objectives. Through multi-task
co-training, UARE leverages IQA to boost restoration and enhancement performance. Extensive
experiments across IQA, restoration, and enhancement tasks demonstrate the effectiveness of UARE.
The code and models will be made available.

## Key concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3191 - UARE - A Unified Vision-Language Model for Image Quality Assessment, Restoration, and Enhancement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Weiqi, Zhang, Xuanyu, Chen, Bin, Xie, Jingfen, Wang, Yan, Zhang, Kexin, Li, Junlin, zhang, Li, Zhang, Jian, Zhao, Shijie

