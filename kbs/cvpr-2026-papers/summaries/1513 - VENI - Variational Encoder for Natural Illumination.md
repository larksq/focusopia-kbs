---
doc_type: short
full_text: sources/1513 - VENI - Variational Encoder for Natural Illumination.md
---

# 1513. VENI: Variational Encoder for Natural Illumination

**Source type:** CVPR 2026 accepted paper
**Paper title:** VENI: Variational Encoder for Natural Illumination
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Walker_VENI_Variational_Encoder_for_Natural_Illumination_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Walker_VENI_Variational_Encoder_for_Natural_Illumination_CVPR_2026_paper.pdf

## Abstract-backed summary

Inverse rendering is an ill-posed problem, but priors such as illumination priors can help simplify
it. Existing work either disregards the spherical and rotation-equivariant nature of illumination
environments or does not provide a well-behaved latent space. We propose a rotation-equivariant
variational autoencoder that models natural illumination on the sphere without relying on 2D
projections. To preserve the SO(2)-equivariance of environment maps, we use a novel Vector Neuron
Vision Transformer (VN-ViT) as encoder and a rotation-equivariant conditional neural field as
decoder. In the encoder, we reduce the equivariance from SO(3) to SO(2) using a novel
SO(2)-equivariant fully connected layer, an extension of Vector Neurons. We show that our
SO(2)-equivariant fully connected layer outperforms standard Vector Neurons when used in our
SO(2)-equivariant model. Compared to previous methods, our variational autoencoder enables smoother
interpolation in latent space and offers a more well-behaved latent space.

## Key concepts

- [[concepts/inverse-rendering|Inverse Rendering]]

## Source note

- [[sources/1513 - VENI - Variational Encoder for Natural Illumination]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Walker, Paul, Gardner, James A. D., Ardelean, Andreea, Smith, William A. P., Egger, Bernhard

