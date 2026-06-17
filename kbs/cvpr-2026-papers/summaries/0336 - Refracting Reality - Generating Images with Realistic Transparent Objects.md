---
doc_type: short
full_text: sources/0336 - Refracting Reality - Generating Images with Realistic Transparent Objects.md
---

# 0336. Refracting Reality: Generating Images with Realistic Transparent Objects

**Source type:** CVPR 2026 accepted paper
**Paper title:** Refracting Reality: Generating Images with Realistic Transparent Objects
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yin_Refracting_Reality_Generating_Images_with_Realistic_Transparent_Objects_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yin_Refracting_Reality_Generating_Images_with_Realistic_Transparent_Objects_CVPR_2026_paper.pdf

## Abstract-backed summary

Generative image models can produce convincingly real images, with plausible shapes, textures,
layouts and lighting. However, one domain in which they perform notably poorly is in the synthesis
of transparent objects, which exhibit refraction, reflection, absorption and scattering. Refraction
is a particular challenge, because refracted pixel rays often intersect with surfaces observed in
other parts of the image, providing a constraint on the color. It is clear from inspection that
generative models have not distilled the laws of optics sufficiently well to accurately render
refractive objects. In this work, we consider the problem of generating images with accurate
refraction, given a text prompt. We synchronize the pixels within the object's boundary with those
outside by warping and merging the pixels using Snell's Law of Refraction, at each step of the
generation trajectory. For those surfaces that are not directly observed in the image, but are
visible via refraction or reflection, we recover their appearance by synchronizing the image with a
second generated image---a panorama centered at the object---using the same warping and merging
procedure. We demonstrate that our approach generates much more optically-plausible images that
respect the physical constraints.

## Key concepts

- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0336 - Refracting Reality - Generating Images with Realistic Transparent Objects]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yin, Yue, Tao, Enze, Campbell, Dylan

