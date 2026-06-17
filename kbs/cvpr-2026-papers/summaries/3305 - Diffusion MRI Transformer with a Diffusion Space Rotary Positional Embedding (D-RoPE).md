---
doc_type: short
full_text: sources/3305 - Diffusion MRI Transformer with a Diffusion Space Rotary Positional Embedding (D-RoPE).md
---

# 3305. Diffusion MRI Transformer with a Diffusion Space Rotary Positional Embedding (D-RoPE)

**Source type:** CVPR 2026 accepted paper
**Paper title:** Diffusion MRI Transformer with a Diffusion Space Rotary Positional Embedding (D-RoPE)
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kung_Diffusion_MRI_Transformer_with_a_Diffusion_Space_Rotary_Positional_Embedding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kung_Diffusion_MRI_Transformer_with_a_Diffusion_Space_Rotary_Positional_Embedding_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion Magnetic Resonance Imaging (dMRI) plays a critical role in studying microstructural
changes in the brain. It is, therefore, widely used in clinical practice; yet progress in learning
general-purpose representations from dMRI has been limited. A key challenge is that existing deep
learning approaches are not well-suited to capture the unique properties of diffusion signals. Brain
dMRI is normally composed of several brain volumes, each with different attenuation characteristics
dependent on the direction and strength of the diffusion-sensitized gradients. Thus, there is a need
to jointly model spatial, diffusion-weighting, and directional dependencies in dMRI. Furthermore,
varying acquisition protocols (e.g., differing numbers of directions) further limit traditional
models. To address these gaps, we introduce a diffusion space rotatory positional embedding (D-RoPE)
plugged into our dMRI transformer to capture both the spatial structure and directional
characteristics of diffusion data, enabling robust and transferable representations across diverse
acquisition settings and an arbitrary number of diffusion directions. After self-supervised masked
autoencoding pretraining, tests on several downstream tasks show that the learned representations
and the pretrained model can provide competitive or superior performance compared to several
baselines in these downstream tasks (even compared to a fully trained baseline); the finetuned
features from our pretrained encoder resulted in a 6% higher accuracy in classifying mild cognitive
impairment and a 0.05 increase in the correlation coefficient when predicting cognitive scores. Code
is available at: github.com/gustavochau/D-RoPE

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/3305 - Diffusion MRI Transformer with a Diffusion Space Rotary Positional Embedding (D-RoPE)]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kung, Gustavo Chau Loo, Abbasi, Mohammad, Blank, Camila, Zhang, Juze, Wang, Alan Q., Ostmeier, Sophie, Chaudhari, Akshay, Pohl, Kilian, Adeli, Ehsan

