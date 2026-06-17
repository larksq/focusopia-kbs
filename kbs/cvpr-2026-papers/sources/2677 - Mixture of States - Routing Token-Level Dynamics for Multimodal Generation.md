---
doc_type: source
venue: CVPR 2026
paper_index: 2677
---

# 2677. Mixture of States: Routing Token-Level Dynamics for Multimodal Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Mixture_of_States_Routing_Token-Level_Dynamics_for_Multimodal_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Mixture_of_States_Routing_Token-Level_Dynamics_for_Multimodal_Generation_CVPR_2026_paper.pdf
- Authors: Liu, Haozhe, Liu, Ding, Zhuge, Mingchen, Zhou, Zijian, Xie, Tian, He, Sen, Yang, Yukang, Liu, Shuming, Cong, Yuren, Guo, Jiadong, Xu, Hongyu, Xu, Ke, Ng, Kam-Woh, Perez, Juan C., Perez-Rua, Juan-Manuel, Xiang, Tao, Liu, Wei, Liu, Shikun, Schmidhuber, Jürgen
- Local PDF: not downloaded

## Linked summary

- [[summaries/2677 - Mixture of States - Routing Token-Level Dynamics for Multimodal Generation]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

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

