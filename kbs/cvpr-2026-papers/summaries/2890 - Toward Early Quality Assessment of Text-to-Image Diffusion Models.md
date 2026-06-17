---
doc_type: short
full_text: sources/2890 - Toward Early Quality Assessment of Text-to-Image Diffusion Models.md
---

# 2890. Toward Early Quality Assessment of Text-to-Image Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Toward Early Quality Assessment of Text-to-Image Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_Toward_Early_Quality_Assessment_of_Text-to-Image_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Toward_Early_Quality_Assessment_of_Text-to-Image_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent text-to-image (T2I) diffusion and flow-matching models can produce highly realistic images
from natural language prompts. In practical scenarios, T2I systems are often run in a
"generate--then--select" mode: many seeds are sampled and only a few images are kept for use.
However, this pipeline is highly resource-intensive since each candidate requires tens to hundreds
of denoising steps, and evaluation metrics such as CLIPScore and ImageReward are post-hoc. In this
work, we address this inefficiency by introducing Probe-Select, a plug-in module that enables
efficient evaluation of image quality within the generation process. We observe that certain
intermediate denoiser activations, even at early timesteps, encode a stable coarse structure, object
layout and spatial arrangement--that strongly correlates with final image fidelity. Probe-Select
exploits this property by predicting final quality scores directly from early activations, allowing
unpromising seeds to be terminated early. Across diffusion and flow-matching backbones, our
experiments show that early evaluation at only 20% of the trajectory accurately ranks candidate
seeds and enables selective continuation. This strategy reduces sampling cost by over 60% while
improving the quality of the retained images, demonstrating that early structural signals can
effectively guide selective generation without altering the underlying generative model. Code is
available at https://github.com/Guhuary/ProbeSelect.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2890 - Toward Early Quality Assessment of Text-to-Image Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Huanlei, Wei, Hongxin, Jing, Bingyi

