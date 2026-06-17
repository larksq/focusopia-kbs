---
doc_type: source
venue: CVPR 2026
paper_index: 1810
---

# 1810. M4-RAG: A Massive-Scale Multilingual Multi-Cultural Multimodal RAG

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Anugraha_M4-RAG_A_Massive-Scale_Multilingual_Multi-Cultural_Multimodal_RAG_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Anugraha_M4-RAG_A_Massive-Scale_Multilingual_Multi-Cultural_Multimodal_RAG_CVPR_2026_paper.pdf
- Authors: Anugraha, David, Irawan, Patrick Amadeus, Singh, Anshul, Lee, En-Shiun Annie, Winata, Genta Indra
- Local PDF: not downloaded

## Linked summary

- [[summaries/1810 - M4-RAG - A Massive-Scale Multilingual Multi-Cultural Multimodal RAG]]

## Concepts

- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/video-language-understanding|Video-Language Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Vision-language models (VLMs) have achieved strong performance in visual question answering (VQA),
yet they remain constrained by static training data. Retrieval-Augmented Generation (RAG) mitigates
this limitation by enabling access to up-to-date, culturally grounded, and multilingual information;
however, multilingual multimodal RAG remains largely underexplored. We introduce M4-RAG, a
massive-scale benchmark spanning 42 languages, 56 regional dialects and registers, and 189
countries, comprising over 80,000 culturally diverse image-question pairs for evaluating
retrieval-augmented VQA across languages and modalities. To balance realism with reproducibility, we
build a controlled retrieval environment containing millions of carefully curated multilingual
documents relevant to the query domains, approximating real-world retrieval conditions while
ensuring consistent experimentation. Our systematic evaluation reveals that although RAG
consistently benefits smaller VLMs, it fails to scale to larger models and often even degrades their
performance, exposing a critical mismatch between model size and current retrieval effectiveness.
Our cross-lingual evaluations also reveal significant performance degradation when prompts or
retrieved context are provided in non-English languages. The code, datasets, and evaluation
protocols for M4-RAG are available as open-source at https://github.com/davidanugraha/M4-RAG.

