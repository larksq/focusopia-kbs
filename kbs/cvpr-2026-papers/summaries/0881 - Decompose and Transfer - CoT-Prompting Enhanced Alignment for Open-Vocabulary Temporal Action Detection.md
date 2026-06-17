---
doc_type: short
full_text: sources/0881 - Decompose and Transfer - CoT-Prompting Enhanced Alignment for Open-Vocabulary Temporal Action Detection.md
---

# 0881. Decompose and Transfer: CoT-Prompting Enhanced Alignment for Open-Vocabulary Temporal Action Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Decompose and Transfer: CoT-Prompting Enhanced Alignment for Open-Vocabulary Temporal Action Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Decompose_and_Transfer_CoT-Prompting_Enhanced_Alignment_for_Open-Vocabulary_Temporal_Action_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Decompose_and_Transfer_CoT-Prompting_Enhanced_Alignment_for_Open-Vocabulary_Temporal_Action_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-Vocabulary Temporal Action Detection (OV-TAD) aims to classify and localize action segments in
untrimmed videos for unseen categories. Previous methods rely solely on global alignment between
label-level semantics and visual features, which is insufficient to transfer temporal consistent
visual knowledge from seen to unseen classes. To address this, we propose a Phase-wise Decomposition
and Alignment (PDA) framework, which enables fine-grained action pattern learning for effective
prior knowledge transfer. Specifically, we first introduce the CoT-Prompting Semantic Decomposition
(CSD) module, which leverages the chain-of-thought (CoT) reasoning ability of large language models
to automatically decompose action labels into coherent phase-level descriptions, emulating human
cognitive processes. Then, Text-infused Foreground Filtering (TIF) module is introduced to
adaptively filter action-relevant segments for each phase leveraging phase-wise semantic cues,
producing semantically aligned visual representations. Furthermore, we propose the Adaptive
Phase-wise Alignment (APA) module to perform phase-level visual-textual matching, and adaptively
aggregates alignment results across phases for final prediction. This adaptive phase-wise alignment
facilitates the capture of transferable action patterns and significantly enhances generalization to
unseen actions. Extensive experiments on two OV-TAD benchmarks demonstrated the superiority of the
proposed method.

## Key concepts

- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/temporal-action-detection|Temporal Action Detection]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0881 - Decompose and Transfer - CoT-Prompting Enhanced Alignment for Open-Vocabulary Temporal Action Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Sa, Zhang, Wanqian, Wang, Lin, Chen, Xiaohua, Cui, Chenxu, Zhang, Jinchao, Li, Bo

