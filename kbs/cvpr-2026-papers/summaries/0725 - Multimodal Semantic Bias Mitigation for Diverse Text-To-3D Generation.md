---
doc_type: short
full_text: sources/0725 - Multimodal Semantic Bias Mitigation for Diverse Text-To-3D Generation.md
---

# 0725. Multimodal Semantic Bias Mitigation for Diverse Text-To-3D Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multimodal Semantic Bias Mitigation for Diverse Text-To-3D Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Min_Multimodal_Semantic_Bias_Mitigation_for_Diverse_Text-To-3D_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Min_Multimodal_Semantic_Bias_Mitigation_for_Diverse_Text-To-3D_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

The latest progress in text-to-3D generative models makes it possible to generate high-quality 3D
content. Recent text-to-3D large model have achieved remarkable breakthroughs in multi-view
consistency. However, their effectiveness is often affected by inherent biases, resulting in
sensitivity to design settings such as prompt format, leading to difficulty understanding complex
prompts. To help text-to3D generative models understand more diverse prompts, we propose a framework
to localize and mitigate the bias in the current text-to-3D large model. Specifically, we first use
the existing model to generate 3D content and use the quality evaluation model to identify the
cross-modality bias. Then, we use the predicted quality score to quantify the contribution of the
prompt text to the bias. Finally, in order to reduce these biases, we construct diverse pairwise
examples to help the current text-to-3D large model construct unbiased visual-text connections. The
experiment shows that our method has achieved competitive results and can provide higher quality,
more diverse 3D content compared to existing methods.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]

## Source note

- [[sources/0725 - Multimodal Semantic Bias Mitigation for Diverse Text-To-3D Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Min, Yukuan, Yang, Muli, Zhang, Jinhao, Wang, Yuxuan, Zhu, Yihang, Yan, Jiexi, Deng, Cheng

