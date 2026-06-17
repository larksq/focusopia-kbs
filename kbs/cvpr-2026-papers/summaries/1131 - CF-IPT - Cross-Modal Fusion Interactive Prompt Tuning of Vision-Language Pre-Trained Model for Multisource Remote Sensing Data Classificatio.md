---
doc_type: short
full_text: sources/1131 - CF-IPT - Cross-Modal Fusion Interactive Prompt Tuning of Vision-Language Pre-Trained Model for Multisource Remote Sensing Data Classificatio.md
---

# 1131. CF-IPT: Cross-Modal Fusion Interactive Prompt Tuning of Vision-Language Pre-Trained Model for Multisource Remote Sensing Data Classification

**Source type:** CVPR 2026 accepted paper
**Paper title:** CF-IPT: Cross-Modal Fusion Interactive Prompt Tuning of Vision-Language Pre-Trained Model for Multisource Remote Sensing Data Classification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ji_CF-IPT_Cross-Modal_Fusion_Interactive_Prompt_Tuning_of_Vision-Language_Pre-Trained_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ji_CF-IPT_Cross-Modal_Fusion_Interactive_Prompt_Tuning_of_Vision-Language_Pre-Trained_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Fine-tuning Vision-Language Models (VLMs) trained on large-scale datasets of natural image-text
pairs has demonstrated impressive performance for various downstream tasks. However, their
fine-tuning for remote sensing (RS) tasks faces dual barriers: (1) Data-level barrier caused by the
fundamental modality gap between natural imagery and RS data, and (2) Task-level barrier stemming
from the requirement for multi-source interaction modeling capabilities. This paper proposes a
Cross-modal Fusion Interactive Prompt Tuning (CF-IPT) method to fine-tune CLIP for multi-source RS
image classification tasks. It aims to leverage the prompt learning framework to transfer the
alignment target of the text branch shifts from natural images to multi-source RS images.
Specifically, we design a Multi-source Interactive Fusion-guided Spectral-Spatial Prompt Generation
(MFPG) module, which enables cross-modal feature interaction to generate a prompt matrix that
preserves the original spectral and spatial information while performing adaptive multi-scale fusion
to address the multi-source image adaptation problem. Subsequently, a Spectral-Spatial Prompt-guided
Visual-Text Prompt Interaction (V-TPI) Strategy is proposed, which leverages spectral-spatial prompt
matrices to guide visual-textual prompt interaction and inject RS-specific information into both
branches of CLIP, ultimately enabling multi-source RS image-text representation alignment. The
proposed approach performs the downstream task of multi-source RS image classification with merely
0.76% of CLIP's parameters. It is evaluated on several widely used datasets, demonstrating the
effectiveness of the proposed approach.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1131 - CF-IPT - Cross-Modal Fusion Interactive Prompt Tuning of Vision-Language Pre-Trained Model for Multisource Remote Sensing Data Classificatio]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ji, Jinheng, Qu, Jiahui, Dong, Wenqian, Li, Yunsong

