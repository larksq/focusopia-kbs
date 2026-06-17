---
doc_type: short
full_text: sources/1414 - Blink - Dynamic Visual Token Resolution for Enhanced Multimodal Understanding.md
---

# 1414. Blink: Dynamic Visual Token Resolution for Enhanced Multimodal Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Blink: Dynamic Visual Token Resolution for Enhanced Multimodal Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Feng_Blink_Dynamic_Visual_Token_Resolution_for_Enhanced_Multimodal_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Feng_Blink_Dynamic_Visual_Token_Resolution_for_Enhanced_Multimodal_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large language models (MLLMs) have achieved remarkable progress on various
vision-language tasks, yet their visual perception remains limited. Humans, in comparison, perceive
complex scenes efficiently by dynamically scanning and focusing on salient regions in a sequential
"blink-like" process. Motivated by this strategy, we first investigate whether MLLMs exhibit similar
behavior. Our pilot analysis reveals that MLLMs naturally attend to different visual regions across
layers and that selectively allocating more computation to salient tokens can enhance visual
perception. Building on this insight, we propose Blink, a dynamic visual token resolution framework
that emulates the human-inspired process within a single forward pass. Specifically, Blink includes
two modules: saliency-guided scanning and dynamic token resolution. It first estimates the saliency
of visual tokens in each layer based on the attention map, and extends important tokens through a
plug-and-play token super-resolution (TokenSR) module. In the next layer, it drops the extended
tokens when they lose focus. This dynamic mechanism balances broad exploration and fine-grained
focus, thereby enhancing visual perception adaptively and efficiently. Extensive experiments
validate Blink, demonstrating its effectiveness in enhancing visual perception and multimodal
understanding.

## Key concepts

- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1414 - Blink - Dynamic Visual Token Resolution for Enhanced Multimodal Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Feng, Yuchen, Zhang, Zhenyu, Gu, Naibin, Chen, Yilong, Fu, Peng, Lin, Zheng, Wang, Shuohuan, Sun, Yu, Wu, Hua, Wang, Weiping, Wang, Haifeng

