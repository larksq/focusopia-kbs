---
doc_type: short
full_text: sources/1974 - Scale Space Diffusion.md
---

# 1974. Scale Space Diffusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scale Space Diffusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mukhopadhyay_Scale_Space_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mukhopadhyay_Scale_Space_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models degrade images through noise, and reversing this process reveals an information
hierarchy across timesteps. Scale-space theory exhibits a similar hierarchy via low-pass filtering.
We formalize this connection and show that highly noisy diffusion states contain no more information
than small, downsampled images - raising the question of why they must be processed at full
resolution. To address this, we fuse scale spaces into the diffusion process by formulating a family
of diffusion models with generalized linear degradations and practical implementations. Using
downsampling as the degradation yields our proposed \ours. To support \ours, we introduce \ourmodel
, a UNet variant that performs resolution-preserving and resolution-increasing denoising using only
the necessary parts of the network. We evaluate our framework on CelebA and ImageNet and analyze its
scaling behavior across resolutions and network depths. Our website is available at
prateksha.github.io/projects/scale-space-diffusion.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1974 - Scale Space Diffusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mukhopadhyay, Soumik, Udhayanan, Prateksha, Shrivastava, Abhinav

