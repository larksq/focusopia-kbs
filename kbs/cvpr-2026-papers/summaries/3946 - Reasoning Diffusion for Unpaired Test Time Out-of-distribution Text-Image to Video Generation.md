---
doc_type: short
full_text: sources/3946 - Reasoning Diffusion for Unpaired Test Time Out-of-distribution Text-Image to Video Generation.md
---

# 3946. Reasoning Diffusion for Unpaired Test Time Out-of-distribution Text-Image to Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reasoning Diffusion for Unpaired Test Time Out-of-distribution Text-Image to Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pan_Reasoning_Diffusion_for_Unpaired_Test_Time_Out-of-distribution_Text-Image_to_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pan_Reasoning_Diffusion_for_Unpaired_Test_Time_Out-of-distribution_Text-Image_to_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-image to video generation aims to synthesize a video conditioned on the given text-image
inputs. Nevertheless, existing methods generally assume that the semantic information carried in the
input text and image tends to be perfectly paired and temporally aligned, occurring simultaneously
in the generated video. As such, existing literature struggles with out-of-distribution (OOD)
"unpaired" text-image inputs in the more universal and realistic scenario where i) the semantic
information carried by the text and image may occur at different timestamps and ii) the condition
image can appear at an arbitrary position rather than the first frame of the synthesized video.
Video generation under this OOD setting poses an urgent need to conduct reasoning over the intrinsic
connections between the given textual description and referred image, which is challenging and
remains unexplored. To address the challenge, in this paper we study the problem of unpaired
text-image to video generation for the first time, proposing ReasonDiff, a novel model for accurate
video generation from unpaired text-image inputs. Specifically, ReasonDiff designs a VisionNarrator
module to harness the powerful reasoning abilities of a multi-modal LLM to analyze the unpaired
text-image inputs, producing coherent per-frame narratives that temporally align them. Building upon
this VisionNarrator module, ReasonDiff further introduces a novel AlignFormer module, which employs
a Multi-stage Temporal Anchor Attention mechanism to predict frame-wise latent representations.
These reasoning-enhanced latents are subsequently fused with the condition frame, providing
structured guidance throughout the video generation process. Extensive experiments and ablation
studies demonstrate that ReasonDiff beats state-of-the-art baselines in terms of video generation
quality with unpaired text-image inputs.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3946 - Reasoning Diffusion for Unpaired Test Time Out-of-distribution Text-Image to Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pan, Zirui, Wang, Xin, Zhang, Yipeng, Chen, Hong, Zheng, Kecheng, Zhu, Wenwu

