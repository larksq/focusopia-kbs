---
doc_type: source
venue: CVPR 2026
paper_index: 2747
---

# 2747. CSF: Black-box Fingerprinting via Compositional Semantics for Text-to-Image Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_CSF_Black-box_Fingerprinting_via_Compositional_Semantics_for_Text-to-Image_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_CSF_Black-box_Fingerprinting_via_Compositional_Semantics_for_Text-to-Image_Models_CVPR_2026_paper.pdf
- Authors: Lee, Junhoo, Koo, Mijin, Kwak, Nojun
- Local PDF: not downloaded

## Linked summary

- [[summaries/2747 - CSF - Black-box Fingerprinting via Compositional Semantics for Text-to-Image Models]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/generative-model-attribution|Generative Model Attribution]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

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

