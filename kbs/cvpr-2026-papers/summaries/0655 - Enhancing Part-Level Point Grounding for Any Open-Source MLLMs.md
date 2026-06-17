---
doc_type: short
full_text: sources/0655 - Enhancing Part-Level Point Grounding for Any Open-Source MLLMs.md
---

# 0655. Enhancing Part-Level Point Grounding for Any Open-Source MLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Enhancing Part-Level Point Grounding for Any Open-Source MLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jhang_Enhancing_Part-Level_Point_Grounding_for_Any_Open-Source_MLLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jhang_Enhancing_Part-Level_Point_Grounding_for_Any_Open-Source_MLLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual grounding aims to associate free-form textual queries with specific regions in an image.
While recent Multimodal Large Language Models (MLLMs) have demonstrated promising capabilities in
this domain, they primarily excel at object-level grounding and often struggle with part-level
grounding--an essential requirement for fine-grained tasks such as robotic manipulation. In this
work, we introduce a general approach that equips any open-source MLLMs with accurate 2D part-level
point grounding, offering a more direct alternative to conventional grounding representations. Our
method leverages the attention mechanisms inherently present in MLLMs. By synthesizing
text-conditioned, grounding-aware queries within intermediate layers via the proposed Q-Synth
Module, we capture target-relevant attention patterns and refine them with a lightweight
Attention-to-Point Decoder, which converts these patterns into a point-centric heatmap for final
prediction. Notably, all original MLLM parameters are frozen, ensuring full preservation of their
pre-trained capabilities. Experiments show that our design consistently improves part-level
grounding accuracy across datasets and can be seamlessly integrated into any open-source MLLMs.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/0655 - Enhancing Part-Level Point Grounding for Any Open-Source MLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jhang, Jin-Cheng, Wang, Fu-En, Yang, Xin, Qiao, Nan, Xia, Lu, Sun, Min, Kuo, Cheng-Hao

