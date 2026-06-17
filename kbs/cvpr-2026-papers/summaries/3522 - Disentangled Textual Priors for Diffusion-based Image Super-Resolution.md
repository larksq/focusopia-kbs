---
doc_type: short
full_text: sources/3522 - Disentangled Textual Priors for Diffusion-based Image Super-Resolution.md
---

# 3522. Disentangled Textual Priors for Diffusion-based Image Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** Disentangled Textual Priors for Diffusion-based Image Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Disentangled_Textual_Priors_for_Diffusion-based_Image_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Disentangled_Textual_Priors_for_Diffusion-based_Image_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

Image Super-Resolution (SR) aims to reconstruct high-resolution images from degraded low-resolution
inputs. While diffusion-based SR methods offer powerful generative capabilities, their performance
heavily depends on how semantic priors are structured and integrated into the generation process.
Existing approaches often rely on entangled or coarse-grained priors that mix global layout with
local details, or conflate structural and textural cues, thereby limiting semantic controllability
and interpretability. In this work, we propose DTPSR, a novel diffusion-based SR framework that
introduces disentangled textual priors along two complementary dimensions: spatial hierarchy (global
vs. local) and frequency semantics (low- vs. high-frequency). By explicitly separating these priors,
DTPSR enables the model to simultaneously capture scene-level structure and object-specific details
with frequency-aware semantic guidance. The corresponding embeddings are injected via specialized
cross-attention modules, forming a progressive generation pipeline that reflects the semantic
granularity of visual content--from global layout to fine-grained textures. To support this
paradigm, we construct DisText-SR, a large-scale dataset containing approximately 95,000 image-text
pairs with carefully disentangled global, low-frequency, and high-frequency descriptions. To further
enhance controllability and consistency, we adopt a multi-branch classifier-free guidance strategy
with frequency-aware negative prompts to suppress hallucinations and semantic drift. Extensive
experiments on synthetic and real-world benchmarks show that DTPSR achieves high perceptual quality,
competitive fidelity, and strong generalization across diverse degradation scenarios.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3522 - Disentangled Textual Priors for Diffusion-based Image Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Lei, Liu, Xin, Tong, Xinze, Li, Zhiliang, Liu, Jie, Tang, Jie, Wu, Gangshan

