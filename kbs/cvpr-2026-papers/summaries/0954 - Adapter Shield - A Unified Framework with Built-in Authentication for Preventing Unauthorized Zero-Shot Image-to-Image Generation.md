---
doc_type: short
full_text: sources/0954 - Adapter Shield - A Unified Framework with Built-in Authentication for Preventing Unauthorized Zero-Shot Image-to-Image Generation.md
---

# 0954. Adapter Shield: A Unified Framework with Built-in Authentication for Preventing Unauthorized Zero-Shot Image-to-Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Adapter Shield: A Unified Framework with Built-in Authentication for Preventing Unauthorized Zero-Shot Image-to-Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jia_Adapter_Shield_A_Unified_Framework_with_Built-in_Authentication_for_Preventing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jia_Adapter_Shield_A_Unified_Framework_with_Built-in_Authentication_for_Preventing_CVPR_2026_paper.pdf

## Abstract-backed summary

With the rapid progress in diffusion models, image synthesis has advanced to the stage of zero-shot
image-to-image generation, where high-fidelity replication of facial identities or artistic styles
can be achieved using just one portrait or artwork, without modifying any model weights. Although
these techniques significantly enhance creative possibilities, they also pose substantial risks
related to intellectual property violations, including unauthorized identity cloning and stylistic
imitation. To counter such threats, this work presents Adapter Shield, the first universal and
authentication-integrated solution aimed at defending personal images from misuse in zero-shot
generation scenarios. We first investigate how current zero-shot methods employ image encoders to
extract embeddings from input images, which are subsequently fed into the UNet of diffusion models
through cross-attention layers. Inspired by this mechanism, we construct a reversible encryption
system that maps original embeddings into distinct encrypted representations according to different
secret keys. The authorized users can restore the authentic embeddings via a decryption module and
the correct key, enabling normal usage for authorized generation tasks. For protection purposes, we
design a multi-target adversarial perturbation method that actively shifts the original embeddings
toward designated encrypted patterns. Consequently, protected images are embedded with a defensive
layer that ensures unauthorized users can only produce distorted or encrypted outputs. Extensive
evaluations demonstrate that our method surpasses existing state-of-the-art defenses in blocking
unauthorized zero-shot image synthesis, while supporting flexible and secure access control for
verified users.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0954 - Adapter Shield - A Unified Framework with Built-in Authentication for Preventing Unauthorized Zero-Shot Image-to-Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jia, Jun, Miao, Hongyi, Zhou, Yingjie, Zhou, Wangqiu, Zhang, Jianbo, Cao, Linhan, Zhu, Dandan, Yang, Hua, Min, Xiongkuo, Sun, Wei, Zhai, Guangtao

