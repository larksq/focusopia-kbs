---
doc_type: short
full_text: sources/2205 - CC-VQA - Conflict- and Correlation-Aware Method for Mitigating Knowledge Conflict in Knowledge-Based Visual Question Answering.md
---

# 2205. CC-VQA: Conflict- and Correlation-Aware Method for Mitigating Knowledge Conflict in Knowledge-Based Visual Question Answering

**Source type:** CVPR 2026 accepted paper
**Paper title:** CC-VQA: Conflict- and Correlation-Aware Method for Mitigating Knowledge Conflict in Knowledge-Based Visual Question Answering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hong_CC-VQA_Conflict-_and_Correlation-Aware_Method_for_Mitigating_Knowledge_Conflict_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hong_CC-VQA_Conflict-_and_Correlation-Aware_Method_for_Mitigating_Knowledge_Conflict_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Knowledge-based visual question answering (KB-VQA) demonstrates significant potential for handling
knowledge-intensive tasks. However, conflicts arise between static parametric knowledge in vision
language models (VLMs) and dynamically retrieved information due to the static model knowledge from
pre-training. The outputs either ignore retrieved contexts or exhibit inconsistent integration with
parametric knowledge, posing substantial challenges for KB-VQA. Current knowledge conflict
mitigation methods primarily adapted from language-based approaches, focusing on context-level
conflicts through engineered prompting strategies or context-aware decoding mechanisms. However,
these methods neglect the critical role of visual information in conflicts and suffer from redundant
retrieved contexts, which impair accurate conflict identification and effective mitigation. To
address these limitations, we propose CC-VQA: a novel training-free, conflict- and correlation-aware
method for KB-VQA. Our method comprises two core components: (1) Vision-Centric Contextual Conflict
Reasoning, which performs visual-semantic conflict analysis across internal and external knowledge
contexts; and (2) Correlation-Guided Encoding and Decoding, featuring positional encoding
compression for low-correlation statements and adaptive decoding using correlation-weighted conflict
scoring. Extensive evaluations on E-VQA, InfoSeek, and OK-VQA benchmarks demonstrate that CC-VQA
achieves state-of-the-art performance, yielding absolute accuracy improvements of 3.3% to 6.4%
compared to existing methods. Code will be released upon acceptance.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2205 - CC-VQA - Conflict- and Correlation-Aware Method for Mitigating Knowledge Conflict in Knowledge-Based Visual Question Answering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hong, Yuyang, Gu, Jiaqi, Lou, Yujing, Fan, Lubin, Yang, Qi, Wang, Ying, Ding, Kun, Wu, Yue, Xiang, Shiming, Ye, Jieping

