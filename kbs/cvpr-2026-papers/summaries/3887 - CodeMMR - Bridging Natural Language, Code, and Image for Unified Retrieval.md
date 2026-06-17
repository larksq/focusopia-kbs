---
doc_type: short
full_text: sources/3887 - CodeMMR - Bridging Natural Language, Code, and Image for Unified Retrieval.md
---

# 3887. CodeMMR: Bridging Natural Language, Code, and Image for Unified Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** CodeMMR: Bridging Natural Language, Code, and Image for Unified Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Geng_CodeMMR_Bridging_Natural_Language_Code_and_Image_for_Unified_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Geng_CodeMMR_Bridging_Natural_Language_Code_and_Image_for_Unified_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

Code search, framed as information retrieval (IR), underpins modern software engineering and
increasingly powers retrieval-augmented generation (RAG), improving code discovery, reuse, and the
reliability of LLM-based coding.Yet existing code IR models remain largely text-centric and often
overlook the visual and structural aspects inherent in programming artifacts such as web interfaces,
data visualizations, SVGs, schematic diagrams, and UML.To bridge this gap, we introduce MMCoIR, the
first comprehensive benchmark for evaluating multimodal code IR across five visual domains, and show
through extensive evaluation the task is challenging.Therefore, we then propose CodeMMR, a unified
retrieval model that jointly embeds natural language, code, and images into a shared semantic space
through instruction-based multimodal alignment.CodeMMR achieves strong generalization across
modalities and languages, outperforming competitive baselines (e.g., UniIR, GME, VLM2Vec) by an
average of 10 points on nDCG@10.Moreover, integrating CodeMMR into RAG enhances code generation
fidelity and visual grounding on unseen code generation tasks, underscoring the potential of
multimodal retrieval as a core enabler for next-generation intelligent programming systems.

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/3887 - CodeMMR - Bridging Natural Language, Code, and Image for Unified Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Geng, Jiahui, Li, Qing, Cai, Fengyu, Karray, Fakhri

