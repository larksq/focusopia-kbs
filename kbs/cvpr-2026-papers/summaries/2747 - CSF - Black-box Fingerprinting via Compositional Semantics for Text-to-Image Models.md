---
doc_type: short
full_text: sources/2747 - CSF - Black-box Fingerprinting via Compositional Semantics for Text-to-Image Models.md
---

# 2747. CSF: Black-box Fingerprinting via Compositional Semantics for Text-to-Image Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** CSF: Black-box Fingerprinting via Compositional Semantics for Text-to-Image Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_CSF_Black-box_Fingerprinting_via_Compositional_Semantics_for_Text-to-Image_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_CSF_Black-box_Fingerprinting_via_Compositional_Semantics_for_Text-to-Image_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-image models are commercially valuable assets often distributed under restrictive licenses,
but such licenses are enforceable only when violations can be detected. Existing methods require
pre-deployment watermarking or internal model access, which are unavailable in commercial API
deployments. We present Compositional Semantic Fingerprinting (CSF), the first black-box method for
attributing fine-tuned text-to-image models to protected lineages using only query access. CSF
treats models as semantic category generators and probes them with compositional underspecified
prompts that remain rare under fine-tuning. This gives IP owners an asymmetric advantage: new prompt
compositions can be generated after deployment, while attackers must anticipate and suppress a much
broader space of fingerprints. Across 6 model families (FLUX, Kandinsky, SD1.5/2.1/3.0/XL) and 13
fine-tuned variants, our Bayesian attribution framework enables controlled-risk lineage decisions,
with all variants satisfying the dominance criterion.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/generative-model-attribution|Generative Model Attribution]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2747 - CSF - Black-box Fingerprinting via Compositional Semantics for Text-to-Image Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Junhoo, Koo, Mijin, Kwak, Nojun

