---
doc_type: short
full_text: sources/0088 - DocPrune - Efficient Document Question Answering via Background, Question, and Comprehension-aware Token Pruning.md
---

# 0088. DocPrune: Efficient Document Question Answering via Background, Question, and Comprehension-aware Token Pruning

**Source type:** CVPR 2026 accepted paper
**Paper title:** DocPrune: Efficient Document Question Answering via Background, Question, and Comprehension-aware Token Pruning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_DocPrune_Efficient_Document_Question_Answering_via_Background_Question_and_Comprehension-aware_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_DocPrune_Efficient_Document_Question_Answering_via_Background_Question_and_Comprehension-aware_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in vision-language models have shown strong performance across diverse multimodal
tasks, including document question answering that leverages structured visual cues from text,
tables, and figures. However, unlike natural images, document images contain large backgrounds and
only sparse supporting evidence, leading to the waste of substantial computational resources,
especially for long documents. We observe that existing token reduction methods for natural images
and videos fall short in utilizing the structural sparsity unique to documents. To address this, we
propose DOCPRUNE, a training-free document token pruning framework designed for efficient long
document understanding. The proposed method preserves only the essential tokens for the task while
removing unnecessary ones, such as background or question-irrelevant tokens. Moreover, it
automatically selects the appropriate layers to initiate token pruning based on the model's level of
comprehension. Our experiments on the M3DocRAG benchmark show that DOCPRUNE improves throughput by
3.0x and 3.3x in the encoder and decoder, respectively, while boosting the F1 score by +1.0,
achieving both higher accuracy and efficiency without any additional training.

## Key concepts

- [[concepts/document-understanding|Document Understanding]]
- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/0088 - DocPrune - Efficient Document Question Answering via Background, Question, and Comprehension-aware Token Pruning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choi, Joonmyung, Lee, Sanghyeok, Kim, Jongha, Kim, Sehyung, Ko, Dohwan, Kil, Jihyung, Kim, Hyunwoo J.

