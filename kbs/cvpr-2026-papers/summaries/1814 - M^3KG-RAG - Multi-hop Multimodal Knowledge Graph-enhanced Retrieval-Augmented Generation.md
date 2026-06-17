---
doc_type: short
full_text: sources/1814 - M^3KG-RAG - Multi-hop Multimodal Knowledge Graph-enhanced Retrieval-Augmented Generation.md
---

# 1814. M^3KG-RAG: Multi-hop Multimodal Knowledge Graph-enhanced Retrieval-Augmented Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** M^3KG-RAG: Multi-hop Multimodal Knowledge Graph-enhanced Retrieval-Augmented Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_M3KG-RAG_Multi-hop_Multimodal_Knowledge_Graph-enhanced_Retrieval-Augmented_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_M3KG-RAG_Multi-hop_Multimodal_Knowledge_Graph-enhanced_Retrieval-Augmented_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Retrieval-Augmented Generation (RAG) has recently been extended to multimodal settings, connecting
multimodal large language models (MLLMs) with vast corpora of external knowledge such as multimodal
knowledge graphs (MMKGs). Despite their recent success, multimodal RAG in the audio-visual domain
remains challenging due to 1) limited modality coverage and multi-hop connectivity of existing
MMKGs, and 2) retrieval based solely on similarity in a shared multimodal embedding space, which
fails to filter out off-topic or redundant knowledge. To address these limitations, we propose
M^3KG-RAG, a Multi-hop Multimodal Knowledge Graph-enhanced RAG that retrieves query-aligned
audio-visual knowledge from MMKGs, improving reasoning depth and answer faithfulness in MLLMs.
Specifically, we devise a lightweight multi-agent pipeline to construct multi-hop MMKG (M^3KG),
which contains context-enriched triplets of multimodal entities, enabling modality-wise retrieval
based on input queries. Furthermore, we introduce GRASP (Grounded Retrieval And Selective Pruning),
which ensures precise entity grounding to the query, evaluates answer-supporting relevance, and
prunes redundant context to retain only knowledge essential for response generation. Extensive
experiments across diverse multimodal benchmarks demonstrate that M^3KG-RAG significantly enhances
MLLMs' multimodal reasoning and grounding over existing approaches.

## Key concepts

- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/1814 - M^3KG-RAG - Multi-hop Multimodal Knowledge Graph-enhanced Retrieval-Augmented Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Hyeongcheol, Seo, Jiyoung, Mun, Jaewon, Park, Hogun, Byeon, Wonmin, Kim, Sung June, Im, Hyeonsoo, Lee, JeungSub, Kim, Sangpil

