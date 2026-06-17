---
doc_type: short
full_text: sources/2677 - Mixture of States - Routing Token-Level Dynamics for Multimodal Generation.md
---

# 2677. Mixture of States: Routing Token-Level Dynamics for Multimodal Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mixture of States: Routing Token-Level Dynamics for Multimodal Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Mixture_of_States_Routing_Token-Level_Dynamics_for_Multimodal_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Mixture_of_States_Routing_Token-Level_Dynamics_for_Multimodal_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce MoS (Mixture of States), a novel fusion paradigm for multimodal diffusion models that
merges modalities using flexible, state-based interactions. The core of MoS is a learnable,
token-wise router that creates denoising timestep- and input-dependent interactions between
modalities' hidden states, precisely aligning token-level features with the diffusion trajectory.
This router sparsely selects the top-k hidden states and is trained with an epsilon-greedy strategy,
efficiently selecting contextual features with minimal learnable parameters and negligible
computational overhead. We validate our design with text-to-image generation (MoS-Image) and editing
(MoS-Editing), which achieve state-of-the-art results. With only 3B to 5B parameters, our models
match or surpass counterparts up to 4xlarger. These findings establish MoS as a flexible and
compute-efficient paradigm for scaling multimodal diffusion models. The project homepage is
available at https://haozheliu-st.github.io/mos-homepage/

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2677 - Mixture of States - Routing Token-Level Dynamics for Multimodal Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Haozhe, Liu, Ding, Zhuge, Mingchen, Zhou, Zijian, Xie, Tian, He, Sen, Yang, Yukang, Liu, Shuming, Cong, Yuren, Guo, Jiadong, Xu, Hongyu, Xu, Ke, Ng, Kam-Woh, Perez, Juan C., Perez-Rua, Juan-Manuel, Xiang, Tao, Liu, Wei, Liu, Shikun, Schmidhuber, Jürgen

