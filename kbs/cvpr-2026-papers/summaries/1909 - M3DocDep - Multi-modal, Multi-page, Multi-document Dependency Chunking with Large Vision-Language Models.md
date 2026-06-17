---
doc_type: short
full_text: sources/1909 - M3DocDep - Multi-modal, Multi-page, Multi-document Dependency Chunking with Large Vision-Language Models.md
---

# 1909. M3DocDep: Multi-modal, Multi-page, Multi-document Dependency Chunking with Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** M3DocDep: Multi-modal, Multi-page, Multi-document Dependency Chunking with Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shin_M3DocDep_Multi-modal_Multi-page_Multi-document_Dependency_Chunking_with_Large_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shin_M3DocDep_Multi-modal_Multi-page_Multi-document_Dependency_Chunking_with_Large_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

In large-scale industrial documents with scanned images, complex layouts, and multiple pages, the
effectiveness of retrieval-augmented generation (RAG) is highly dependent on chunking quality.
However, existing text-centric chunkers overlook the visual and structural cues present in
real-world documents, leading to redundant or ambiguous chunks that impair retrieval and answer
accuracy. To address this problem, we propose \ours which integrates (i) SharedDet for normalizing
document parsing and OCR outputs into a document-level frame, (ii) Multi-modal block embeddings with
boundary-aware SoftROI, (iii) global document-tree reconstruction via biaffine scoring, and (iv)
structure-aware dependency chunking that preserves boundaries and reduces redundancy. \ours achieves
consistent gains across both Document Hierarchical Parsing (DHP) and corpus-level RAG evaluations,
improving STEDS by +28.5--39.6%, retrieval nDCG by +1.1--15.3%, and QA ANLS by +4.5--15.3%. These
results demonstrate that modeling document-level dependencies with Multi-modal, structure-aware
chunking improves RAG performance on long, multi-page industrial documents.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1909 - M3DocDep - Multi-modal, Multi-page, Multi-document Dependency Chunking with Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shin, Joongmin, Park, Jeongbae, Seo, Jaehyung, Lim, Heuiseok

