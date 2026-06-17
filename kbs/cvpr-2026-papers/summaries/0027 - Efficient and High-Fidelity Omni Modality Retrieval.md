---
doc_type: short
full_text: sources/0027 - Efficient and High-Fidelity Omni Modality Retrieval.md
---

# 0027. Efficient and High-Fidelity Omni Modality Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** Efficient and High-Fidelity Omni Modality Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huynh_Efficient_and_High-Fidelity_Omni_Modality_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huynh_Efficient_and_High-Fidelity_Omni_Modality_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal retrieval is the task of aggregating information from queries across heterogeneous
modalities to retrieve desired targets. State-of-the-art multimodal retrieval models can understand
complex queries, yet they are typically limited to two modalities: text and vision. This limitation
impedes the development of universal retrieval systems capable of comprehending queries that combine
more than two modalities. To advance toward this goal, we present OmniRet, the first retrieval model
capable of handling complex, composed queries spanning three key modalities: text, vision, and
audio. Our OmniRet model addresses two critical challenges for universal retrieval: computational
efficiency and representation fidelity. First, feeding massive token sequences from
modality-specific encoders to Large Language Models (LLMs) is computationally inefficient. We
therefore introduce an attention-based resampling mechanism to generate compact, fixed-size
representations from these sequences. This shared module is designed to maintain representational
diversity and generalization capabilities while remaining sensitive to modality-specific
information. Second, compressing rich omni-modal data into a single embedding vector inevitably
causes information loss and discards fine-grained details. We propose Attention Sliced Wasserstein
Pooling to preserve these fine-grained details, leading to improved omni-modal representations.
OmniRet is trained on an aggregation of approximately 6 million query-target pairs spanning 30
datasets. We benchmark our model on 13 retrieval tasks and a MMEBv2 subset. Our model demonstrates
significant improvements on composed query, audio and video retrieval tasks, while achieving on-par
performance with state-of-the-art models on others. Furthermore, we curate a new Audio-Centric
Multimodal Benchmark (ACM). This new benchmark introduces two critical, previously missing
tasks--composed audio retrieval and audio-visual retrieval--to more comprehensively evaluate a
model's omni-modal embedding capacity. We believe our benchmark will facilitate the development of
universal retrieval systems.

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/video-text-retrieval|Video-Text Retrieval]]

## Source note

- [[sources/0027 - Efficient and High-Fidelity Omni Modality Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huynh, Chuong, Luong, Manh, Shrivastava, Abhinav

