---
doc_type: short
full_text: sources/3837 - Semantic Alignment for Pose-Invariant Identity Preserving Diffusion.md
---

# 3837. Semantic Alignment for Pose-Invariant Identity Preserving Diffusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Semantic Alignment for Pose-Invariant Identity Preserving Diffusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Semantic_Alignment_for_Pose-Invariant_Identity_Preserving_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Semantic_Alignment_for_Pose-Invariant_Identity_Preserving_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent T2I diffusion models have evolved to control multiple conditions, including structure,
appearance, and text prompt. Despite this progress, training-based methods demand heavy computation,
whereas training-free methods often 're-imagine' the subject to satisfy given structure, thereby
compromising identity preservation and attenuating fine textures.We propose SeAl (Semantic Alignment
for Pose-Invariant Identity Preserving Diffusion), a novel training-free framework that addresses
the 're-imagining' problem from the perspective of 'infusion'. SeAl integrates structure,
appearance, and text prompt with three modules: AnchorAlign pre-aligns spatial discrepancies,
Reference-guided Appearance Infusion injects identity via semantic matching, and Delta-Bridge
leverages the guidance delta to mediate text-appearance conflicts. We demonstrate that our method
faithfully reflects all three control factors and dramatically reduces the identity leakage endemic
to prior methods. Notably, SeAl excels on challenging datasets where identity preservation typically
fails (e.g., distinctive animal features or complex human attire), establishing a novel paradigm for
training-free identity preservation in diffusion models.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-text-retrieval|Video-Text Retrieval]]

## Source note

- [[sources/3837 - Semantic Alignment for Pose-Invariant Identity Preserving Diffusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Jiwon, Kim, SeonHwa, Park, Soobin, Cha, Eunju, Jin, Kyong Hwan

