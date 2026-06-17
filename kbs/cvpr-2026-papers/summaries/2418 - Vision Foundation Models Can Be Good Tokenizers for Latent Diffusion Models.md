---
doc_type: short
full_text: sources/2418 - Vision Foundation Models Can Be Good Tokenizers for Latent Diffusion Models.md
---

# 2418. Vision Foundation Models Can Be Good Tokenizers for Latent Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Vision Foundation Models Can Be Good Tokenizers for Latent Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bi_Vision_Foundation_Models_Can_Be_Good_Tokenizers_for_Latent_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bi_Vision_Foundation_Models_Can_Be_Good_Tokenizers_for_Latent_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

The performance of Latent Diffusion Models (LDMs) is critically dependent on the quality of their
visual tokenizers. While recent works have explored incorporating Vision Foundation Models (VFMs)
into the tokenizers training via distillation, we empirically find this approach inevitably weakens
the robustness of learnt representation from original VFM. In this paper, we bypass the distillation
by proposing a more direct approach by leveraging the frozen VFM for the LDMs tokenizer, named VFM
Variational Autoencoder (VFM-VAE). To fully exploit the potential to leverage frozen VFM for the
LDMs tokenizer, we design a new decoder to reconstruct realistic images from the semantic-rich
representation of VFM. With the proposed VFM-VAE, we conduct a systematic study on how the
representation from different tokenizers impact the representation learning process throughout
diffusion training, enabling synergistic benefits of dual-side alignment on both tokenizers and
diffusion models. Our effort in tokenizer design and training strategy lead to superior performance
and efficiency: our system reaches a **gFID (w/o CFG) of 2.22 in merely 80 epochs** (a 10xspeedup
over prior tokenizers). With continued training to **640 epochs**, it further attains a **gFID (w/o
CFG) of 1.62**. These results offer solid evidence for the substantial potential of VFMs to serve as
visual tokenizers to accelerate the LDM training progress.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2418 - Vision Foundation Models Can Be Good Tokenizers for Latent Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bi, Tianci, Zhang, Xiaoyi, Lu, Yan, Zheng, Nanning

