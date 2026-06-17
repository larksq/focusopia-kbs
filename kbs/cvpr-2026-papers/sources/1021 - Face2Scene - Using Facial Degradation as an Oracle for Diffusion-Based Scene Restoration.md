---
doc_type: source
venue: CVPR 2026
paper_index: 1021
---

# 1021. Face2Scene: Using Facial Degradation as an Oracle for Diffusion-Based Scene Restoration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kazerouni_Face2Scene_Using_Facial_Degradation_as_an_Oracle_for_Diffusion-Based_Scene_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kazerouni_Face2Scene_Using_Facial_Degradation_as_an_Oracle_for_Diffusion-Based_Scene_CVPR_2026_paper.pdf
- Authors: Kazerouni, Amirhossein, Suin, Maitreya, Aumentado-Armstrong, Tristan, Honari, Sina, Walia, Amanpreet, Mohomed, Iqbal, Derpanis, Konstantinos G., Taati, Babak, Levinshtein, Alex
- Local PDF: not downloaded

## Linked summary

- [[summaries/1021 - Face2Scene - Using Facial Degradation as an Oracle for Diffusion-Based Scene Restoration]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Recent advances in image restoration have enabled high-fidelity recovery of faces from degraded
inputs using reference-based face restoration models (Ref-FR). However, such methods focus solely on
facial regions, neglecting degradation across the full scene, including body and background, which
limits practical usability. Meanwhile, full-scene restorers often ignore degradation cues entirely,
leading to underdetermined predictions and visual artifacts. In this work, we propose
**Face2Scene**, a two-stage restoration framework that leverages the face as a perceptual oracle to
estimate degradation and guide the restoration of the entire image. Given a degraded image and one
or more identity references, we first apply a Ref-FR model to reconstruct high-quality facial
details. From the restored-degraded face pair, we extract a face-derived degradation code that
captures degradation attributes (e.g., noise, blur, compression), which is then transformed into
multi-scale degradation-aware tokens. These tokens condition a diffusion model to restore the full
scene in a single step, including the body and background. Extensive experiments demonstrate the
superior effectiveness of the proposed method compared to state-of-the-art methods.

