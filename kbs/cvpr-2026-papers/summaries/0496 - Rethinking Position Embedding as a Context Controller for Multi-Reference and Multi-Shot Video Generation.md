---
doc_type: short
full_text: sources/0496 - Rethinking Position Embedding as a Context Controller for Multi-Reference and Multi-Shot Video Generation.md
---

# 0496. Rethinking Position Embedding as a Context Controller for Multi-Reference and Multi-Shot Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking Position Embedding as a Context Controller for Multi-Reference and Multi-Shot Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Rethinking_Position_Embedding_as_a_Context_Controller_for_Multi-Reference_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Rethinking_Position_Embedding_as_a_Context_Controller_for_Multi-Reference_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent proprietary models such as Sora2 demonstrate promising progress in generating multi-shot
videos conditioned on multiple reference characters. However, academic research on this problem
remains limited. We study this task and identify a core challenge: when reference images exhibit
highly similar appearances, the model often suffers from reference confusion, where semantically
similar tokens degrade the model's ability to retrieve the correct context. To address this, we
introduce PoCo (Position Embedding as a Context Controller), which incorporates position encoding as
additional context control beyond semantic retrieval. By employing side information of tokens, PoCo
enables precise token-level matching while preserving implicit semantic consistency modeling.
Building on PoCo, we develop a multi-reference and multi-shot video generation model capable of
reliably controlling characters with extremely similar visual traits. Extensive experiments
demonstrate that PoCo improves cross-shot consistency and reference fidelity compared with various
baselines.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0496 - Rethinking Position Embedding as a Context Controller for Multi-Reference and Multi-Shot Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Binyuan, Lu, Yuning, Jia, Weinan, Wang, Hualiang, Liu, Mu, Yang, Daiqing

