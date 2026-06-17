---
doc_type: short
full_text: sources/2661 - Towards Decompositional Human Motion Generation with Energy-Based Diffusion Models.md
---

# 2661. Towards Decompositional Human Motion Generation with Energy-Based Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Decompositional Human Motion Generation with Energy-Based Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Towards_Decompositional_Human_Motion_Generation_with_Energy-Based_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Towards_Decompositional_Human_Motion_Generation_with_Energy-Based_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Human motions are compositional: complex behaviors can be described as combinations of simpler
primitives. However, existing approaches primarily focus on forward modeling, e.g., learning
holistic mappings from text to motion or composing a complex motion from a set of motion concepts.
In this paper, we consider the inverse perspective: decomposing a holistic motion into semantically
meaningful sub-components. We propose DeMoGen, a compositional training paradigm for decompositional
learning that employs an energy-based diffusion model. This energy formulation directly captures the
composed distribution of multiple motion concepts, enabling the model to discover them without
relying on ground-truth motions for individual concepts. Within this paradigm, we introduce three
training variants to encourage a decompositional understanding of motion: 1. DeMoGen-Exp explicitly
trains on decomposed text prompts; 2. DeMoGen-OSS performs orthogonal self-supervised decomposition;
3. DeMoGen-SC enforces semantic consistency between original and decomposed text embeddings. These
variants enable our approach to disentangle reusable motion primitives from complex motion
sequences. We also demonstrate that the decomposed motion concepts can be flexibly recombined to
generate diverse and novel motions, generalizing beyond the training distribution. Additionally, we
construct a text-decomposed dataset to support compositional training, serving as an extended
resource to facilitate text-to-motion generation and motion composition.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2661 - Towards Decompositional Human Motion Generation with Energy-Based Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Jianrong, Fan, Hehe, Yang, Yi

