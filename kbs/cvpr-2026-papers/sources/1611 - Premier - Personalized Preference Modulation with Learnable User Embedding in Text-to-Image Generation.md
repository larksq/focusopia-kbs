---
doc_type: source
venue: CVPR 2026
paper_index: 1611
---

# 1611. Premier: Personalized Preference Modulation with Learnable User Embedding in Text-to-Image Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Premier_Personalized_Preference_Modulation_with_Learnable_User_Embedding_in_Text-to-Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Premier_Personalized_Preference_Modulation_with_Learnable_User_Embedding_in_Text-to-Image_CVPR_2026_paper.pdf
- Authors: Wang, Zihao, Wei, Yuxiang, Zhou, Xinpeng, Zhang, Tianyu, Liang, Tao, Bai, Yalong, Zhang, Hongzhi, Zuo, Wangmeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/1611 - Premier - Personalized Preference Modulation with Learnable User Embedding in Text-to-Image Generation]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/personalized-image-generation|Personalized Image Generation]]
- [[concepts/subject-driven-image-generation|Subject-Driven Image Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Text-to-image generation has advanced rapidly, yet it still struggles to capture the nuanced user
preferences. Existing approaches typically rely on multimodal large language models to infer user
preferences, but the derived prompts or latent codes rarely reflect them faithfully, leading to
suboptimal personalization. We present Premier, a novel preference modulation framework for
personalized image generation. Premier represents each user's preference as a learnable embedding
and introduces a preference adapter that fuses the user embedding with the text prompt. To enable
accurate and fine-grained preference control, the fused preference embedding is further used to
modulate the generative process. To enhance the distinctness of individual preference and improve
alignment between outputs and user-specific styles, we incorporate a dispersion loss that enforces
separation among user embeddings. When user data are scarce, new users are represented as linear
combinations of existing preference embeddings learned during training, enabling effective
generalization. Experiments show that Premier outperforms prior methods under the same history
length, achieving stronger preference alignment and superior performance on text consistency, ViPer
proxy metrics, and expert evaluations.

