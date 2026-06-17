---
doc_type: short
full_text: sources/0634 - CAST - Context-Aware Dynamic Latent Space Transformation for Interactive Text-to-Image Retrieval.md
---

# 0634. CAST: Context-Aware Dynamic Latent Space Transformation for Interactive Text-to-Image Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** CAST: Context-Aware Dynamic Latent Space Transformation for Interactive Text-to-Image Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_CAST_Context-Aware_Dynamic_Latent_Space_Transformation_for_Interactive_Text-to-Image_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_CAST_Context-Aware_Dynamic_Latent_Space_Transformation_for_Interactive_Text-to-Image_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

Interactive Text-to-Image Retrieval (I-TIR) aims to refine image retrieval results through natural
language dialogues, which allows users to progressively supplement or correct their search intention
across multiple rounds, enabling a more precise and user-aligned visual search experience.However,
existing methods perform cross-modal retrieval within a fixed multimodal feature space, mapping all
dialogue text and images onto the same static embedding manifold.Such static formulation easily
causes semantic vagueness, making it difficult to capture subtle embedding shifts in the user's
updated intention for fine-grained retrieval.To address this limitation, we propose Context-Aware
Latent Space Transformation (CAST), a lightweight framework that dynamically transforms the common
latent space of both textual and visual representations according to the specific evolving user's
search intention, enabling fine-grained and adaptive semantic alignment.The core of CAST is the
Context-Aware Space Regulator (CASR), a crucial space transformation module composed of two key
components: (1) the Context-Aware Low-Rank Projector (CLP), which learns to predict the projection
direction of embedding space based on the intent's context;and (2) the Context-Guided Modulator
(CGM), which adaptively determines appropriate projection strength. CASR is highly lightweight,
adding negligible parameters and computational overhead, and can be seamlessly integrated into
diverse I-TIR frameworks.Extensive experiments demonstrate the effectiveness of our proposed
framework, indicating that it can serve as a general, plug-and-play solution for efficient and
scalable interactive text-to-image retrieval. Our source code is available at
https://github.com/HuiGuanLab/CAST.

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0634 - CAST - Context-Aware Dynamic Latent Space Transformation for Interactive Text-to-Image Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Xuanzuo, Zhang, Min, Liu, Daizong, Zuo, Zhiwen, Yang, Xun, Lin, Changting, Wang, Xun, Dong, Jianfeng

