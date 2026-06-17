---
doc_type: short
full_text: sources/1035 - EvoGraph-R1 - Self-Evolving Multimodal Knowledge Hypergraphs for Agentic Retrieval.md
---

# 1035. EvoGraph-R1: Self-Evolving Multimodal Knowledge Hypergraphs for Agentic Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** EvoGraph-R1: Self-Evolving Multimodal Knowledge Hypergraphs for Agentic Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_EvoGraph-R1_Self-Evolving_Multimodal_Knowledge_Hypergraphs_for_Agentic_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_EvoGraph-R1_Self-Evolving_Multimodal_Knowledge_Hypergraphs_for_Agentic_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

Retrieval-augmented generation (RAG) has emerged as a critical paradigm for grounding Multimodal
Large Language Models (MLLMs) in external knowledge. Recent GraphRAG methods introduce structured
entity-relation graphs to improve retrieval and reasoning. However, they remain limited by treating
knowledge graphs as static data structures built offline and queried in a single pass. This static
paradigm misaligns with the interactive, iterative nature of knowledge-intensive reasoning, creating
three bottlenecks: (i) text-centric fragmentation that impedes cross-modal reasoning, (ii) frozen
structures unable to incorporate new evidence or correct errors, and (iii) rigid single-pass
retrieval without adaptive refinement. To overcome these limitations, we introduce EvoGraph-R1, a
self-evolving GraphRAG framework that reconceptualizes knowledge graphs as dynamic environments
shaped through agent interactions.We formulate retrieval as a Markov Decision Process (MDP) where
the agent observes the graph state and executes actions to query (GraphRetrieve), expand
(WebSearch), refine (GraphEdit), or terminate (Answer) the reasoning. These actions reshape the
hypergraph structure and generate feedback signals that guide subsequent evolution.Through this
closed loop, the hypergraph evolves by integrating new evidence, correcting errors, and refining
structure to support multi-hop reasoning. Experiments on multimodal VQA and text QA benchmarks
demonstrate substantial improvements over existing RAG baselines in accuracy, coverage, and
traceability, establishing self-evolving knowledge graphs as a fundamental paradigm across
modalities.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/1035 - EvoGraph-R1 - Self-Evolving Multimodal Knowledge Hypergraphs for Agentic Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Jiashi, Jiang, Changhong, Lin, Xiangru, Zhang, Ruifei, Zhu, Xinyi, Liu, Jiyao, Tang, Cheng, Du, Ye, Gao, Shujian, Ning, Junzhi, Liu, Lihao, Huang, Ziyan, Li, Tianbin, Ye, Jin, He, Junjun

