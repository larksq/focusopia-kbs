---
doc_type: short
full_text: sources/0106 - VITAL - Vision-Encoder-centered Pre-training for LMMs in Visual Quality Assessment.md
---

# 0106. VITAL: Vision-Encoder-centered Pre-training for LMMs in Visual Quality Assessment

**Source type:** CVPR 2026 accepted paper
**Paper title:** VITAL: Vision-Encoder-centered Pre-training for LMMs in Visual Quality Assessment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jia_VITAL_Vision-Encoder-centered_Pre-training_for_LMMs_in_Visual_Quality_Assessment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jia_VITAL_Vision-Encoder-centered_Pre-training_for_LMMs_in_Visual_Quality_Assessment_CVPR_2026_paper.pdf

## Abstract-backed summary

Developing a robust visual quality assessment (VQualA) large multi-modal model (LMM) requires
achieving versatility, powerfulness, and transferability. However, existing VQualA LMMs typically
focus on a single task and rely on full-parameter fine-tuning, which makes them prone to overfitting
on specific modalities or task types, thereby limiting their generalization capacity and
transferability. To address this, we propose a vision-encoder-centered generative pre-training
pipeline and develop the VITAL-Series LMMs. (1) We adopt a machine-executed annotation-scrutiny
paradigm, constructing over 4.5M vision-language (VL) pairs-the largest VQualA training dataset to
date. (2) We employ a multi-task training workflow that simultaneously enhances the model's
quantitative scoring precision and strengthens its capability for quality interpretation across both
image and video modalities. (3) Building upon the vision encoder, we realize an efficient model zoo
extension: the model zoo exhibits strong zero-shot performance, and each paired decoder requires
only a swift warm-up using less than 1/1000 of the pre-training data to achieve performance
comparable to the fully trained counterpart. Overall, our work lays a cornerstone for advancing
toward the foundation LMM for VQualA. The project is at https://github.com/jzhws/VITAL-Series.

## Key concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0106 - VITAL - Vision-Encoder-centered Pre-training for LMMs in Visual Quality Assessment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jia, Ziheng, Cao, Linhan, Han, Jinliang, Zhang, Zicheng, Qian, Jiaying, Wang, Jiarui, Chen, Zijian, Zhai, Guangtao, Min, Xiongkuo

