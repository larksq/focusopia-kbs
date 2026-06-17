---
doc_type: short
full_text: sources/0690 - CADC - Content Adaptive Diffusion-Based Generative Image Compression.md
---

# 0690. CADC: Content Adaptive Diffusion-Based Generative Image Compression

**Source type:** CVPR 2026 accepted paper
**Paper title:** CADC: Content Adaptive Diffusion-Based Generative Image Compression
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sheng_CADC_Content_Adaptive_Diffusion-Based_Generative_Image_Compression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sheng_CADC_Content_Adaptive_Diffusion-Based_Generative_Image_Compression_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based generative image compression has demonstrated remarkable potential for achieving
realistic reconstruction at ultra-low bitrates. The key to unlocking this potential lies in making
the entire compression process content-adaptive, ensuring that the encoder's representation and the
decoder's generative prior are dynamically aligned with the semantic and structural characteristics
of the input image. However, existing methods suffer from three critical limitations that prevent
effective content adaptation. First, isotropic quantization applies a uniform quantization step,
failing to adapt to the spatially varying complexity of image content and creating a misalignment
with the diffusion model's noise-dependent prior. Second, the information concentration
bottleneck---arising from the dimensional mismatch between the high-dimensional noisy latent and the
diffusion decoder's fixed input---prevents the model from adaptively preserving essential semantic
information in the primary channels. Third, existing textual conditioning strategies either need
significant textual bitrate overhead or rely on generic, content-agnostic textual prompts, thereby
failing to provide adaptive semantic guidance efficiently. To overcome these limitations, we propose
a content-adaptive diffusion-based image codec (CADC) with three technical innovations: 1) an
Uncertainty-Guided Adaptive Quantization (UGAQ) method that learns spatial uncertainty maps to
adaptively align quantization distortion with content characteristics; 2) an Auxiliary
Decoder-Guided Information Concentration (ADGIC) method that uses a lightweight auxiliary decoder to
enforce content-aware information preservation in the primary latent channels; and 3) a Bitrate-Free
Adaptive Textual Conditioning (BFATC) method that derives content-aware textual descriptions from
the auxiliary reconstructed image, enabling semantic guidance without bitrate cost. Comprehensive
experimental results show that our codec achieves state-of-the-art perceptual quality at ultra-low
bitrates.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-compression|Image Compression]]
- [[concepts/neural-compression|Neural Compression]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0690 - CADC - Content Adaptive Diffusion-Based Generative Image Compression]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sheng, Xihua, Zhu, Lingyu, Zhang, Tianyu, Liu, Dong, Wang, Shiqi, Wang, Jing

