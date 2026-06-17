---
doc_type: short
full_text: sources/3745 - GrOCE - Graph-Guided Online Concept Erasure for Text-to-Image Diffusion Models.md
---

# 3745. GrOCE : Graph-Guided Online Concept Erasure for Text-to-Image Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** GrOCE : Graph-Guided Online Concept Erasure for Text-to-Image Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_GrOCE__Graph-Guided_Online_Concept_Erasure_for_Text-to-Image_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_GrOCE__Graph-Guided_Online_Concept_Erasure_for_Text-to-Image_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Concept erasure aims to remove harmful, inappropriate, or copyrighted content from text-to-image
diffusion models while preserving non-target semantics. However, existing methods either rely on
costly fine-tuning or apply coarse semantic separation, often degrading unrelated concepts and
lacking adaptability to evolving concept sets. In this paper, we propose Graph-Guided Online Concept
Erasure (GrOCE), a training-free framework that performs precise and context-aware online removal of
target concepts. GrOCE constructs dynamic semantic graphs to identify clusters of target concepts
and selectively suppress their influence within text prompts. It consists of three synergistic
components: (1) dynamic semantic graph construction (Construct) incrementally builds a weighted
graph over vocabulary concepts to capture semantic affinities; (2) adaptive cluster identification
(Identify) extracts a target concept cluster through multi-hop traversal and diffusion-based scoring
to quantify semantic influence; and (3) selective severing (Sever) removes semantic components
associated with the target cluster from the text prompt while retaining non-target semantics and the
global sentence structure. Extensive experiments demonstrate that GrOCE achieves state-of-the-art
performance on the Concept Similarity (CS) and Frechet Inception Distance (FID) metrics, offering
efficient, accurate, and stable concept erasure.

## Key concepts

- [[concepts/concept-erasure|Concept Erasure]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3745 - GrOCE - Graph-Guided Online Concept Erasure for Text-to-Image Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Ning, Ge, Zhenyu, Han, Feng, Sun, Yuhua, Li, Chengqing, Chen, Jingjing

