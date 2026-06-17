---
doc_type: short
full_text: sources/2853 - Vanast - Virtual Try-On with Human Image Animation via Synthetic Triplet Supervision.md
---

# 2853. Vanast: Virtual Try-On with Human Image Animation via Synthetic Triplet Supervision

**Source type:** CVPR 2026 accepted paper
**Paper title:** Vanast: Virtual Try-On with Human Image Animation via Synthetic Triplet Supervision
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cha_Vanast_Virtual_Try-On_with_Human_Image_Animation_via_Synthetic_Triplet_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cha_Vanast_Virtual_Try-On_with_Human_Image_Animation_via_Synthetic_Triplet_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Vanast, a unified framework that generates garment-transferred human animation videos
directly from a single human image, garment images, and a pose guidance video. Conventional
two-stage pipelines treat image-based virtual try-on and pose-driven animation as separate
processes, which often results in identity drift, garment distortion, and front-back inconsistency.
Our model addresses these issues by performing the entire process in a single unified step to
achieve coherent synthesis. To enable this setting, we construct large-scale triplet supervision.
Our data generation pipeline includes generating identity-preserving human images in alternative
outfits that differ from garment catalog images, capturing full upper and lower garment triplets to
overcome the single-garment-posed video pair limitation, and assembling diverse in-the-wild triplets
without requiring garment catalog images. We further introduce a Dual Module architecture for video
diffusion transformers to stabilize training, preserve pretrained generative quality, and improve
garment accuracy, pose adherence, and identity preservation while supporting zero-shot garment
interpolation. Together, these contributions allow Vanast to produce high-fidelity,
identity-consistent animation across a wide range of garment types.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/virtual-try-on|Virtual Try-On]]

## Source note

- [[sources/2853 - Vanast - Virtual Try-On with Human Image Animation via Synthetic Triplet Supervision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cha, Hyunsoo, Woo, Wonjung, Kim, Byungjun, Joo, Hanbyul

