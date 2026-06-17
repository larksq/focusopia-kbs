---
doc_type: short
full_text: sources/1233 - Understanding Temporal Logic Consistency in Video-Language Models through Cross-Modal Attention Discriminability.md
---

# 1233. Understanding Temporal Logic Consistency in Video-Language Models through Cross-Modal Attention Discriminability

**Source type:** CVPR 2026 accepted paper
**Paper title:** Understanding Temporal Logic Consistency in Video-Language Models through Cross-Modal Attention Discriminability
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Understanding_Temporal_Logic_Consistency_in_Video-Language_Models_through_Cross-Modal_Attention_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Understanding_Temporal_Logic_Consistency_in_Video-Language_Models_through_Cross-Modal_Attention_CVPR_2026_paper.pdf

## Abstract-backed summary

Large language models (LLMs) often generate self-contradictory outputs, which severely impacts their
reliability and hinders their adoption in practical applications. In video-language models
(Video-LLMs), this phenomenon recently draws the attention of researchers. Specifically, these
models fail to provide logically consistent responses to rephrased questions based on their
grounding outputs. However, the underlying causes of this phenomenon remain underexplored. In this
work, we adopt an interpretability-driven approach to analyze, statistically summarize, and
intervention the potential factors of the phenomenon. We find that one of the primary reasons for
the inconsistency in responses lies in the inability of cross-modal attention heads to effectively
distinguish video tokens across different timestamps. To address this, we propose an attention
enhancement method called **T**emporally **C**onditioned **A**ttention **S**harpening (**TCAS**),
which constructs an enhancement objective based on attention distinctions to enhance the model's
temporal resolution capability, thereby improving its temporal understanding logic consistency.
Experimental results demonstrate that our method significantly enhances the temporal logic
consistency of Video-LLMs. Further analyses reveal that our method indeed improves the temporal
discriminability of attention heads, validating our conclusions. Additionally, our method even
achieves performance improvements in general video temporal grounding tasks, suggesting that
temporal logic consistency is an important factor in temporal understanding.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1233 - Understanding Temporal Logic Consistency in Video-Language Models through Cross-Modal Attention Discriminability]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Chengzhi, Huang, Heyan, Jian, Ping, Yang, Zhen, Tian, Yaning, Guo, Zhongbin

