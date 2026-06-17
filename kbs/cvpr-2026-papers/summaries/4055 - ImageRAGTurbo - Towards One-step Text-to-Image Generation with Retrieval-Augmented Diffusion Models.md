---
doc_type: short
full_text: sources/4055 - ImageRAGTurbo - Towards One-step Text-to-Image Generation with Retrieval-Augmented Diffusion Models.md
---

# 4055. ImageRAGTurbo: Towards One-step Text-to-Image Generation with Retrieval-Augmented Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** ImageRAGTurbo: Towards One-step Text-to-Image Generation with Retrieval-Augmented Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qiu_ImageRAGTurbo_Towards_One-step_Text-to-Image_Generation_with_Retrieval-Augmented_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qiu_ImageRAGTurbo_Towards_One-step_Text-to-Image_Generation_with_Retrieval-Augmented_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models have emerged as the leading approach for text-to-image generation. However, their
iterative sampling process, which gradually morphs random noise into coherent images, introduces
significant latency that limits their applicability. While recent few-step diffusion models reduce
the number of sampling steps to as few as one to four steps, they often compromise image quality and
prompt alignment, especially in one-step generation. Additionally, these models require
computationally expensive training procedures. To address these limitations, we propose
ImageRAGTurbo, a novel approach to efficiently finetune few-step diffusion models via retrieval
augmentation. Given a text prompt, we retrieve relevant text-image pairs from a database and use
them to condition the generation process. We argue that such retrieved examples provide rich
contextual information to the UNet denoiser that helps reduce the number of denoising steps without
compromising image quality. Indeed, our initial investigations show that using the retrieved content
to edit the denoiser's latent space (\mathcal H -space) without additional finetuning already
improves prompt fidelity. To further improve the quality of the generated images, we augment the
UNet denoiser with a trainable adapter in the \mathcal H -space, which efficiently blends the
retrieved content with the target prompt using a cross-attention mechanism. Experimental results on
fast text-to-image generation demonstrate that our approach produces high-fidelity images without
compromising latency compared to existing methods.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/4055 - ImageRAGTurbo - Towards One-step Text-to-Image Generation with Retrieval-Augmented Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qiu, Peijie, Ramshankar, Hariharan, Ramisa, Arnau, C, Amit Kumar K, Vidal, René, Salaka, Vamsi, Bhagat, Rahul

