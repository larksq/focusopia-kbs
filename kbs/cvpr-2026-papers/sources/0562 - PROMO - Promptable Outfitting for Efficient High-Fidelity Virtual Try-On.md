---
doc_type: source
venue: CVPR 2026
paper_index: 562
---

# 0562. PROMO: Promptable Outfitting for Efficient High-Fidelity Virtual Try-On

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_PROMO_Promptable_Outfitting_for_Efficient_High-Fidelity_Virtual_Try-On_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_PROMO_Promptable_Outfitting_for_Efficient_High-Fidelity_Virtual_Try-On_CVPR_2026_paper.pdf
- Authors: Chen, Haohua, Zhou, Tianze, Zhu, Wei, Wang, Runqi, Guan, Yandong, Song, Dejia, Chen, Yibo, Tang, Xu, Hu, Yao, Sheng, Lu, Wu, Zhiyong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0562 - PROMO - Promptable Outfitting for Efficient High-Fidelity Virtual Try-On]]

## Concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/virtual-try-on|Virtual Try-On]]

## Abstract

Virtual Try-on (VTON) has become a core capability for online retail, where realistic try-on results
provide reliable fit guidance, reduce returns, and benefit both consumers and merchants.
Diffusion-based VTON methods achieve photorealistic synthesis, yet often rely on intricate
architectures such as auxiliary reference networks and suffer from slow sampling, making the
trade-off between fidelity and efficiency a persistent challenge.We approach VTON as a structured
image editing problem that demands strong conditional generation under three key requirements:
subject preservation, faithful texture transfer, and seamless harmonization. We present PROMO, a
promptable virtual try-on framework built upon a Flow Matching DiT backbone with latent multi-modal
conditional concatenation. By leveraging conditioning efficiency and self-reference mechanisms, our
approach substantially reduces inference overhead. On standard benchmarks, PROMO surpasses both
prior VTON methods and general image editing models in visual fidelity while delivering a
competitive balance between quality and speed. These results demonstrate that flow-matching
transformers, coupled with latent multi-modal conditioning and self-reference acceleration, offer an
effective and training-efficient solution for high-quality virtual try-on.

