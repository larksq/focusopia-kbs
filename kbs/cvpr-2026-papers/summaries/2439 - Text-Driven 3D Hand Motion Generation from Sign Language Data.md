---
doc_type: short
full_text: sources/2439 - Text-Driven 3D Hand Motion Generation from Sign Language Data.md
---

# 2439. Text-Driven 3D Hand Motion Generation from Sign Language Data

**Source type:** CVPR 2026 accepted paper
**Paper title:** Text-Driven 3D Hand Motion Generation from Sign Language Data
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bensabath_Text-Driven_3D_Hand_Motion_Generation_from_Sign_Language_Data_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bensabath_Text-Driven_3D_Hand_Motion_Generation_from_Sign_Language_Data_CVPR_2026_paper.pdf

## Abstract-backed summary

Our goal is to train a generative model of 3D hand motions, conditioned on natural language
descriptions specifying motion characteristics such as handshapes, locations, finger/hand/arm
movements. To this end, we automatically build pairs of 3D hand motions and their associated textual
labels with unprecedented scale. Specifically, we leverage a large-scale sign language video
dataset, along with noisy pseudo-annotated sign categories, which we translate into hand motion
descriptions via an LLM that utilizes a dictionary of sign attributes, as well as our complementary
motion-script cues. This data enables training a text-conditioned hand motion diffusion model
(HandMDM), that is robust across domains such as unseen sign categories from the same sign language,
but also signs from another sign language and non-sign hand movements. We contribute extensive
experimental investigation of these scenarios and will make our trained models and data publicly
available to support future research in this relatively new field.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2439 - Text-Driven 3D Hand Motion Generation from Sign Language Data]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bensabath, Léore, Petrovich, Mathis, Varol, Gül

