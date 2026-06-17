---
doc_type: short
full_text: sources/1695 - GVIS - Generative Vector Image Steganography.md
---

# 1695. GVIS: Generative Vector Image Steganography

**Source type:** CVPR 2026 accepted paper
**Paper title:** GVIS: Generative Vector Image Steganography
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_GVIS_Generative_Vector_Image_Steganography_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_GVIS_Generative_Vector_Image_Steganography_CVPR_2026_paper.pdf

## Abstract-backed summary

Vector images have attracted increasing attention in the field of information hiding in recent years
due to their scalability and structural properties. However, existing steganographic methods for
vector images often introduce noticeable modifications to the files themselves, resulting in
potential security risks and limited embedding capacity. Motivated by recent advances in diffusion
models and image generative steganography, we propose GVIS, a novel Generative Vector Image
Steganography framework. GVIS deterministically generates raster images using diffusion models,
which are subsequently vectorized into vector images. On the sender side, we design a lightweight
overlap detection algorithm to identify cubic Bezier curve control points suitable for data
embedding, which enables the secret information to be encoded into the coordinate parameters of
these control points. Then, the receiver can use the pre-shared settings to reconstruct the
generation process and accurate message extraction by difference. Extensive theoretical analysis and
experimental results demonstrate that GVIS achieves high-capacity, high-accuracy, secure, and
training-free steganography. To the best of our knowledge, this is the first attempt to apply
generative models to vector image steganography.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-vectorization|Image Vectorization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1695 - GVIS - Generative Vector Image Steganography]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Zihao, Xu, Dawei, Li, Zihan, Zheng, Xixi, Zhang, Chuan

