---
doc_type: short
full_text: sources/1934 - Simple-ViLMedSAM - Simple Text Prompts Meet Vision-Language Models for Medical Image Segmentation.md
---

# 1934. Simple-ViLMedSAM: Simple Text Prompts Meet Vision-Language Models for Medical Image Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Simple-ViLMedSAM: Simple Text Prompts Meet Vision-Language Models for Medical Image Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qian_Simple-ViLMedSAM_Simple_Text_Prompts_Meet_Vision-Language_Models_for_Medical_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qian_Simple-ViLMedSAM_Simple_Text_Prompts_Meet_Vision-Language_Models_for_Medical_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

Medical image segmentation is challenging due to limited annotated data, high labeling costs, and
substantial image heterogeneity. Although large-scale vision foundation models (e.g., SAM) have
shown great potential in this field, existing SAM-based methods typically rely on expert-defined
geometric prompts or complex clinical text prompts, which limits their generalizability across
diverse medical image segmentation tasks. To overcome these challenges, we propose Simple-ViLMedSAM,
a CLIP-SAM integration framework that enables high-accuracy segmentation in zero-shot and few-shot
settings using only simple text queries, that is, using only basic anatomical or disease-related
text labels. At its core is an Implicit Pos-Prompter (IPP), which generates attribution maps
containing implicit positional cues to replace traditional geometric prompts. IPP incorporates a
multi-modal information bottleneck and an affinity-based refinement strategy to ensure high-quality
guidance from CLIP-SAM interactions. To further enhance segmentation, we introduce a Bidirectional
Interaction Decoder (BID) that employs bidirectional cross-attention to align IPP's positional maps
with SAM's pixel-level features. By jointly modeling global semantics and local details, BID
significantly improves segmentation accuracy. Extensive experiments on four public datasets
demonstrate that Simple-ViLMedSAM consistently outperforms existing methods in both zero-shot and
few-shot medical image segmentation tasks, using only simple text queries. The code will be publicly
available upon acceptance.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1934 - Simple-ViLMedSAM - Simple Text Prompts Meet Vision-Language Models for Medical Image Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qian, Chengcan, Nie, Dong, Chen, Geng, Zhang, Daoqiang, Wen, Xuyun

