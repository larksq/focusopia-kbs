---
doc_type: short
full_text: sources/0968 - Ar2Can - An Architect and an Artist Leveraging a Canvas for Multi-Human Generation.md
---

# 0968. Ar2Can: An Architect and an Artist Leveraging a Canvas for Multi-Human Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Ar2Can: An Architect and an Artist Leveraging a Canvas for Multi-Human Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Borse_Ar2Can_An_Architect_and_an_Artist_Leveraging_a_Canvas_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Borse_Ar2Can_An_Architect_and_an_Artist_Leveraging_a_Canvas_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite recent advances in personalized image generation, existing models consistently fail to
produce reliable multi-human scenes, often merging or losing facial identity. We present Ar2Can, a
novel two-stage framework that disentangles spatial planning from identity rendering for multi-human
generation. The Architect predicts structured layouts, specifying where each person should appear.
The Artist then synthesizes photorealistic images, guided by a spatially-grounded face matching
reward that combines Hungarian spatial alignment with identity similarity. This approach ensures
faces are rendered at correct locations and faithfully preserve reference identities. We develop two
Architect variants, seamlessly integrated with our diffusion-based Artist model. This is optimized
via Group Relative Policy Optimization (GRPO) using compositional rewards for count accuracy, image
quality, and identity matching. Evaluated on the MultiHuman-Testbench, Ar2Can achieves substantial
improvements in both count accuracy and identity preservation, while maintaining high perceptual
quality. Notably, our method achieves these results using primarily synthetic data, without
requiring real multi-human images. Project page: https://qualcomm-ai-research.github.io/ar2can/

## Key concepts

- [[concepts/personalized-image-generation|Personalized Image Generation]]
- [[concepts/subject-driven-image-generation|Subject-Driven Image Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0968 - Ar2Can - An Architect and an Artist Leveraging a Canvas for Multi-Human Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Borse, Shubhankar, Pham, Phuc, Farhadzadeh, Farzad, Choi, Seokeon, Nguyen, Phong, Tran, Anh, Yun, Sungrack, Hayat, Munawar, Porikli, Fatih

