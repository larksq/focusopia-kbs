---
doc_type: short
full_text: sources/2862 - ReAG - Reasoning-Augmented Generation for Knowledge-based Visual Question Answering.md
---

# 2862. ReAG: Reasoning-Augmented Generation for Knowledge-based Visual Question Answering

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReAG: Reasoning-Augmented Generation for Knowledge-based Visual Question Answering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Compagnoni_ReAG_Reasoning-Augmented_Generation_for_Knowledge-based_Visual_Question_Answering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Compagnoni_ReAG_Reasoning-Augmented_Generation_for_Knowledge-based_Visual_Question_Answering_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Large Language Models (MLLMs) have shown impressive capabilities in jointly understanding
text, images, and videos, often evaluated via Visual Question Answering (VQA). However, even
state-of-the-art MLLMs struggle with domain-specific or knowledge-intensive queries, where relevant
information is underrepresented in pre-training data. Knowledge-based VQA (KB-VQA) addresses this by
retrieving external documents to condition answer generation, but current retrieval-augmented
approaches suffer from low precision, noisy passages, and limited reasoning. To address this, we
propose ReAG, a novel Reasoning-Augmented Multimodal RAG approach that combines coarse- and
fine-grained retrieval with a critic model that filters irrelevant passages, ensuring high-quality
additional context. The model follows a multi-stage training strategy leveraging reinforcement
learning to enhance reasoning over retrieved content, while supervised fine-tuning serves only as a
cold start. Extensive experiments on Encyclopedic-VQA and InfoSeek demonstrate that ReAG
significantly outperforms prior methods, improving answer accuracy and providing interpretable
reasoning grounded in retrieved evidence.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2862 - ReAG - Reasoning-Augmented Generation for Knowledge-based Visual Question Answering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Compagnoni, Alberto, Morini, Marco, Sarto, Sara, Cocchi, Federico, Caffagni, Davide, Cornia, Marcella, Baraldi, Lorenzo, Cucchiara, Rita

