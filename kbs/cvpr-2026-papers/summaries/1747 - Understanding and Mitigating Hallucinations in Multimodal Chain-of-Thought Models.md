---
doc_type: short
full_text: sources/1747 - Understanding and Mitigating Hallucinations in Multimodal Chain-of-Thought Models.md
---

# 1747. Understanding and Mitigating Hallucinations in Multimodal Chain-of-Thought Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Understanding and Mitigating Hallucinations in Multimodal Chain-of-Thought Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_Understanding_and_Mitigating_Hallucinations_in_Multimodal_Chain-of-Thought_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Understanding_and_Mitigating_Hallucinations_in_Multimodal_Chain-of-Thought_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Chain-of-Thought (MCoT) models have demonstrated impressive capability in complex visual
reasoning tasks. Unfortunately, recent studies reveal that they suffer from severe hallucination
problems due to diminished visual attention during the generation process.However, visual attention
decay is a well-studied problem in Large Vision-Language Models (LVLMs). Considering the fundamental
differences in reasoning processes between MCoT models and traditional LVLMs, we raise a basic
question: Whether MCoT models have unique causes of hallucinations? To answer this question, we
systematically investigate the hallucination patterns of MCoT models and find that fabricated texts
are primarily generated in associative reasoning steps, which we term divergent thinking. Leveraging
these insights, we introduce a simple yet effective strategy that can effectively localize divergent
thinking steps and intervene in the decoding process to mitigate hallucinations. Extensive
experiments show that our method outperforms existing methods by a large margin. More importantly,
our proposed method can be conveniently integrated with other hallucination mitigation methods and
further boost their performance. The code is publicly available at
https://github.com/ASGO-MM/MCoT-hallucination.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-chain-of-thought-reasoning|Multimodal Chain-of-Thought Reasoning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1747 - Understanding and Mitigating Hallucinations in Multimodal Chain-of-Thought Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Ji, Suo, Wei, Wang, Peng, Zhang, Yanning

