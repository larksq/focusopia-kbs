---
doc_type: short
full_text: sources/2851 - The Power of Prior - Training-Free Open-Vocabulary Semantic Segmentation with LLaVA.md
---

# 2851. The Power of Prior: Training-Free Open-Vocabulary Semantic Segmentation with LLaVA

**Source type:** CVPR 2026 accepted paper
**Paper title:** The Power of Prior: Training-Free Open-Vocabulary Semantic Segmentation with LLaVA
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_The_Power_of_Prior_Training-Free_Open-Vocabulary_Semantic_Segmentation_with_LLaVA_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_The_Power_of_Prior_Training-Free_Open-Vocabulary_Semantic_Segmentation_with_LLaVA_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Large Language Models (MLLMs) like LLaVA have demonstrated remarkable capabilities in
multi-modal understanding and generation. This success motivates us to investigate whether the
inherent prior knowledge embedded within such MLLMs contains sufficient spatial awareness for dense
prediction tasks, without requiring any task-specific fine-tuning. Thus, in this paper, we explore
the utilization of LLaVA for training-free open-vocabulary semantic segmentation. We discover that
certain layers within the LLM part of LLaVA can generate localized features corresponding to given
object classes. Building on this intrinsic capability, we design three modules: A question-answer
pipeline to identify target classes in the image, a text-visual response module to extract initial
reliable pixel-level activations for the target class, and a visual generation module to produce
reliable refined prompts, which further serve as guidance for SAM to generate the predictions. Our
LLaVA-based approach achieves new state-of-the-art performance on "Thing" category datasets, e.g.,
PASCAL VOC 2012 and COCO-object. Moreover, our method does not require explicit background class
names, demonstrating its exceptional potential for handling open-world scenarios. Code is available
at https://github.com/zbf1991/FSeg-LLaVA.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Source note

- [[sources/2851 - The Power of Prior - Training-Free Open-Vocabulary Semantic Segmentation with LLaVA]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Bingfeng, Yu, Siyue, Li, Hui, Lin, Jiahua, Wang, Wenwu, Xiao, Jimin

