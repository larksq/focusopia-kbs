---
doc_type: short
full_text: sources/3088 - MMCP-GEN - A Modality-Extensible Diffusion Language Model for Conditional Protein Sequence Generation.md
---

# 3088. MMCP-GEN: A Modality-Extensible Diffusion Language Model for Conditional Protein Sequence Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** MMCP-GEN: A Modality-Extensible Diffusion Language Model for Conditional Protein Sequence Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/An_MMCP-GEN_A_Modality-Extensible_Diffusion_Language_Model_for_Conditional_Protein_Sequence_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/An_MMCP-GEN_A_Modality-Extensible_Diffusion_Language_Model_for_Conditional_Protein_Sequence_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in diffusion-based language models (DLMs) have shown remarkable potential for de
novo protein design. However, enabling controllable protein generation requires integrating diverse
biological conditions, such as structure, functions, and chemical interactions, each represented in
distinct modalities. Existing approaches often either support a single condition or treat multiple
conditions through separate modality-specific encoders. This isolation limits cross-modal
interaction, reduces generation quality, and complicates the incorporation of new conditions without
retraining or redesigning the backbone. To address these limitations, we introduce MMCP-GEN, a DLM
for Multi-Modal, Multi-Condition Protein sequence GENeration. MMCP-GEN establishes a new paradigm
for controllable protein generation under complex multimodal constraints. Its core is a
modality-composable and extensible conditioning mechanism that fuses heterogeneous biological
conditions via learnable queries and modality-indicator heads, enabling disentangled, extensible,
and cross-modal condition integration without retraining the backbone. A joint
generation-and-scoring objective further aligns sequence recovery with structural fidelity.
Empirically, MMCP-GEN achieves state-of-the-art performance across structure-, function-, and
ligand-conditioned tasks, improving sequence recovery by up to 5% and outperforming attentive
baselines in diverse functional annotation tasks. These results establish MMCP-GEN as a general and
high-fidelity framework for controllable protein generation. The source code is publicly available
at https://github.com/WanyuGroup.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3088 - MMCP-GEN - A Modality-Extensible Diffusion Language Model for Conditional Protein Sequence Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: An, Zeyu, Lin, Wanyu, Tan, Feng, Wang, Shujun

