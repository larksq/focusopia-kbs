---
doc_type: short
full_text: sources/2924 - MedFG-VQA - Low-Frequency Memory and Graph Attention for Lightweight Medical VQA.md
---

# 2924. MedFG-VQA: Low-Frequency Memory and Graph Attention for Lightweight Medical VQA

**Source type:** CVPR 2026 accepted paper
**Paper title:** MedFG-VQA: Low-Frequency Memory and Graph Attention for Lightweight Medical VQA
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gu_MedFG-VQA_Low-Frequency_Memory_and_Graph_Attention_for_Lightweight_Medical_VQA_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gu_MedFG-VQA_Low-Frequency_Memory_and_Graph_Attention_for_Lightweight_Medical_VQA_CVPR_2026_paper.pdf

## Abstract-backed summary

Medical Visual Question Answering (Med-VQA) holds significant promise for clinical decision support,
yet faces challenges due to limited annotated data and the high computational demands of existing
large vision-language models. We propose MedFG-VQA, a lightweight framework that leverages a memory
bank to augment DCT-based low-frequency features and employs graph-enhanced cross-attention for
effective visual-textual alignment. Specifically, our approach features two key components:
Frequency-Memory Fusion (FMF), which enhances low-frequency features by retrieving from a learnable
memory bank built on DCT decomposition, and Graph-Aware Cross-Attention (GACA), which aligns
visual-textual features via cross-attention and refines them through graph-convolutional
aggregation. To address data scarcity, we construct SynMed-VQA, a large-scale synthetic dataset
comprising over 2 million question-answer pairs across 9 imaging modalities and 10 major organs,
generated with GPT-4o. Extensive experiments on SynMed-VQA and three other standard biomedical VQA
benchmarks demonstrate that MedFG-VQA achieves competitive or superior performance compared to much
larger models while maintaining significantly lower computational costs, highlighting its efficiency
and potential for clinical deployment.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/medical-vision-language-learning|Medical Vision-Language Learning]]
- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/2924 - MedFG-VQA - Low-Frequency Memory and Graph Attention for Lightweight Medical VQA]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gu, Haowen, Pei, Gensheng, Sun, Zeren, Ren, Mingwu, Shu, Xiangbo, Yao, Yazhou, Shen, Fumin

