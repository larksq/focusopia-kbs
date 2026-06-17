---
doc_type: short
full_text: sources/1557 - Missing No More - Dictionary-Guided Cross-Modal Image Fusion under Missing Infrared.md
---

# 1557. Missing No More: Dictionary-Guided Cross-Modal Image Fusion under Missing Infrared

**Source type:** CVPR 2026 accepted paper
**Paper title:** Missing No More: Dictionary-Guided Cross-Modal Image Fusion under Missing Infrared
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Missing_No_More_Dictionary-Guided_Cross-Modal_Image_Fusion_under_Missing_Infrared_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Missing_No_More_Dictionary-Guided_Cross-Modal_Image_Fusion_under_Missing_Infrared_CVPR_2026_paper.pdf

## Abstract-backed summary

Infrared-visible (IR-VIS) image fusion is vital for perception and security, yet most methods rely
on the availability of both modalities during training and inference. When the infrared modality is
absent, pixel-space generative substitutes become hard to control and inherently lack
interpretability. We address missing-IR fusion by proposing a dictionary-guided, coefficient-domain
framework built upon a shared convolutional dictionary. The pipeline comprises three key components:
(1) Joint Shared-dictionary Representation Learning (JSRL) learns a unified and interpretable atom
space shared by both IR and VIS modalities; (2) VIS-Guided IR Inference (VGII) transfers VIS
coefficients to pseudo-IR coefficients in the coefficient domain and performs a one-step closed-loop
refinement guided by a frozen large language model as a weak semantic prior; and (3) Adaptive Fusion
via Representation Inference (AFRI) merges VIS structures and inferred IR cues at the atom level
through window attention and convolutional mixing, followed by reconstruction with the shared
dictionary. This encode-transfer-fuse-reconstruct pipeline avoids uncontrolled pixel-space
generation while ensuring prior preservation within interpretable dictionary-coefficient
representation. Experiments under missing-IR settings demonstrate consistent improvements in
perceptual quality and downstream detection performance. To our knowledge, this represents the first
framework that jointly learns a shared dictionary and performs coefficient-domain inference-fusion
to tackle missing-IR fusion. The source code is publicly available at
https://github.com/harukiv/DCMIF.

## Key concepts

- [[concepts/image-fusion|Image Fusion]]
- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1557 - Missing No More - Dictionary-Guided Cross-Modal Image Fusion under Missing Infrared]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yafei, Ma, Meng, Li, Huafeng, Liu, Yu

