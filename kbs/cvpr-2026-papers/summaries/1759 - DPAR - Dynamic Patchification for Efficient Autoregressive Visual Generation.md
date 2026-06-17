---
doc_type: short
full_text: sources/1759 - DPAR - Dynamic Patchification for Efficient Autoregressive Visual Generation.md
---

# 1759. DPAR: Dynamic Patchification for Efficient Autoregressive Visual Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** DPAR: Dynamic Patchification for Efficient Autoregressive Visual Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Srivastava_DPAR_Dynamic_Patchification_for_Efficient_Autoregressive_Visual_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Srivastava_DPAR_Dynamic_Patchification_for_Efficient_Autoregressive_Visual_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Decoder-only autoregressive image generation typically relies on fixed-length tokenization schemes
whose token counts grow quadratically with resolution, substantially increasing the computational
and memory demands of attention. We present DPAR, a novel decoder-only autoregressive model that
dynamically aggregates image tokens into a variable number of patches for efficient image
generation. Our work is the first to demonstrate that next-token prediction entropy from a
lightweight and unsupervised autoregressive model provides a reliable criterion for merging tokens
into larger patches based on information content. DPAR makes minimal modifications to the standard
decoder architecture, ensuring compatibility with multimodal generation frameworks and allocating
more compute to the generation of high-information image regions. Further, we demonstrate that
training with dynamically sized patches yields representations that are robust to patch boundaries,
allowing DPAR to scale to larger patch sizes at inference. DPAR reduces token count by 1.81x and
2.06x on ImageNet 256 and 384 generation resolution, respectively, leading to a reduction of up to
40.4% FLOPs in training costs. Further, our method exhibits faster convergence and improves FID by
up to 29.6% relative to baseline models.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-autoregressive-models|Visual Autoregressive Models]]

## Source note

- [[sources/1759 - DPAR - Dynamic Patchification for Efficient Autoregressive Visual Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Srivastava, Divyansh, Mehra, Akshay, Maneriker, Pranav, Sanyal, Debopam, Raj, Vishnu, Kamarshi, Vijay, Du, Fan, Kimball, Joshua

