---
doc_type: source
venue: CVPR 2026
paper_index: 733
---

# 0733. Same Content, Different Answers: Cross-Modal Inconsistency in MLLMs

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/van_Sprang_Same_Content_Different_Answers_Cross-Modal_Inconsistency_in_MLLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/van_Sprang_Same_Content_Different_Answers_Cross-Modal_Inconsistency_in_MLLMs_CVPR_2026_paper.pdf
- Authors: van Sprang, Angela, Samson, Laurens, Lucic, Ana, Acar, Erman, Ghebreab, Sennay, Asano, Yuki M.
- Local PDF: not downloaded

## Linked summary

- [[summaries/0733 - Same Content, Different Answers - Cross-Modal Inconsistency in MLLMs]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

We introduce two new benchmarks REST and REST+ (Render-Equivalence Stress Tests) to enable
systematic evaluation of cross-modal inconsistency in multimodal large language models (MLLMs).
MLLMs are trained to represent vision and language in the same embedding space, yet they cannot
perform the same tasks in both modalities. Our benchmarks contain samples with the same semantic
information in three modalities (image, text, mixed) and we show that state-of-the-art MLLMs cannot
consistently reason over these different modalities. We evaluate 15 MLLMs and find that the degree
of modality inconsistency varies substantially, even when accounting for problems with text
recognition (OCR). Neither rendering text as image nor rendering an image as text solves the
inconsistency. Even if OCR is correct, we find that visual characteristics (text colour and
resolution, but not font) and the number of vision tokens have an impact on model performance.
Finally, we find that our consistency score correlates with the modality gap between text and
images, highlighting a mechanistic interpretation of cross-modal inconsistent MLLMs.

