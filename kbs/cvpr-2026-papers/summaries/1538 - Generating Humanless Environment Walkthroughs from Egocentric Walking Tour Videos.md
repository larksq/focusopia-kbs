---
doc_type: short
full_text: sources/1538 - Generating Humanless Environment Walkthroughs from Egocentric Walking Tour Videos.md
---

# 1538. Generating Humanless Environment Walkthroughs from Egocentric Walking Tour Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** Generating Humanless Environment Walkthroughs from Egocentric Walking Tour Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ham_Generating_Humanless_Environment_Walkthroughs_from_Egocentric_Walking_Tour_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ham_Generating_Humanless_Environment_Walkthroughs_from_Egocentric_Walking_Tour_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

Egocentric walking tour videos provide a rich source of image data to develop rich and diverse
visual models of environments around the world. However, the significant presence of humans in
frames of these videos due to crowds and eye-level camera perspectives mitigates their usefulness in
environment modeling applications. We focus on addressing this challenge by developing a generative
algorithm that can realistically remove (i.e., inpaint) humans and their associated shadow effects
from walking tour videos. Key to our approach is the construction of a rich semi-synthetic dataset
of video clip pairs to train this generative model. Each pair in the dataset consists of an
environment-only background clip, and a composite clip of walking humans with simulated shadows
overlaid on the background. We randomly sourced both foreground and background components from real
egocentric walking tour videos around the world to maintain visual diversity. We then used this
dataset to fine-tune the state-of-the-art Casper video diffusion model for object and effects
inpainting, and demonstrate that the resulting model performs far better than Casper both
qualitatively and quantitatively at removing humans from walking tour clips with significant human
presence and complex backgrounds. Finally, we show that the resulting generated clips can be used to
build successful 3D/4D models of urban locations.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/1538 - Generating Humanless Environment Walkthroughs from Egocentric Walking Tour Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ham, Yujin, Kim, Junho, Boominathan, Vivek, Balakrishnan, Guha

