---
doc_type: short
full_text: sources/3174 - Circuit Mechanisms for Spatial Relation Generation in Diffusion Transformers.md
---

# 3174. Circuit Mechanisms for Spatial Relation Generation in Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Circuit Mechanisms for Spatial Relation Generation in Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Circuit_Mechanisms_for_Spatial_Relation_Generation_in_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Circuit_Mechanisms_for_Spatial_Relation_Generation_in_Diffusion_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion Transformers (DiTs) have greatly advanced text-to-image generation, but models still
struggle to generate the correct spatial relations between objects as specified in the text prompt.
In this study, we adopt a mechanistic interpretability approach to investigate how a DiT can
generate correct spatial relations between objects. We train, from scratch, DiTs of different sizes
with different text encoders to learn to generate images containing two objects whose attributes and
spatial relations are specified in the text prompt. We find that, although all the models can learn
this task to near-perfect accuracy, the underlying mechanisms differ drastically depending on the
choice of text encoder. When using random text embeddings, we find that the spatial-relation
information is passed to image tokens through a two-stage circuit, involving two cross-attention
heads that separately read the spatial relation and single-object attributes in the text prompt.
When using a pretrained text encoder (T5), we find that the DiT uses a different circuit that
leverages information fusion in the text tokens, reading spatial-relation and single-object
information together from a single text token. We further show that, although the in-domain
performance is similar for the two settings, their robustness to out-of-domain perturbations
differs, potentially suggesting the difficulty of generating correct relations in real-world
scenarios.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3174 - Circuit Mechanisms for Spatial Relation Generation in Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Binxu, Fan, Jingxuan, Pan, Xu

