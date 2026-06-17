---
doc_type: source
venue: CVPR 2026
paper_index: 3861
---

# 3861. Focus on Background: Exploring SAM's Potential in Few-shot Medical Image Segmentation with Background-centric Prompting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bo_Focus_on_Background_Exploring_SAMs_Potential_in_Few-shot_Medical_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bo_Focus_on_Background_Exploring_SAMs_Potential_in_Few-shot_Medical_Image_CVPR_2026_paper.pdf
- Authors: Bo, Yuntian, Zhu, Yazhou, Koniusz, Piotr, Zhang, Haofeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/3861 - Focus on Background - Exploring SAM's Potential in Few-shot Medical Image Segmentation with Background-centric Prompting]]

## Concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Abstract

Conventional few-shot medical image segmentation (FSMIS) approaches face performance bottlenecks
that hinder broader clinical applicability. Although the Segment Anything Model (SAM) exhibits
strong category-agnostic segmentation capabilities, its direct application to medical images often
leads to over-segmentation due to ambiguous anatomical boundaries. In this paper, we reformulate
SAM-based FSMIS as a prompt localization task and propose FoB (Focus on Background), a
background-centric prompt generator that provides accurate background prompts to constrain SAM's
over-segmentation. Specifically, FoB bridges the gap between segmentation and prompt localization by
category-agnostic generation of support background prompts and localizing them directly in the query
image. To address the challenge of prompt localization for novel categories, FoB models rich
contextual information to capture foreground-background spatial dependencies. Moreover, inspired by
the inherent structural patterns of background prompts in medical images, FoB models this structure
as a constraint to progressively refine background prompt predictions. Experiments on three diverse
medical image datasets demonstrate that FoB outperforms other baselines by large margins, achieving
state-of-the-art performance on FSMIS, and exhibiting strong cross-domain generalization.

