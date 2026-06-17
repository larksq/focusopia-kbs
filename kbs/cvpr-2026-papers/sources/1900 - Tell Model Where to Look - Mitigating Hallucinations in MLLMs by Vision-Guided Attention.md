---
doc_type: source
venue: CVPR 2026
paper_index: 1900
---

# 1900. Tell Model Where to Look: Mitigating Hallucinations in MLLMs by Vision-Guided Attention

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Tell_Model_Where_to_Look_Mitigating_Hallucinations_in_MLLMs_by_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Tell_Model_Where_to_Look_Mitigating_Hallucinations_in_MLLMs_by_CVPR_2026_paper.pdf
- Authors: Zhao, Jianfei, Zhang, Feng, Sun, Xin, Feng, Chong, Tan, Zhixing
- Local PDF: not downloaded

## Linked summary

- [[summaries/1900 - Tell Model Where to Look - Mitigating Hallucinations in MLLMs by Vision-Guided Attention]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

Visual attention serves as the primary mechanism through which MLLMs interpret visual information;
however, its limited localization capability often leads to hallucinations. We observe that although
MLLMs can accurately extract visual semantics from visual tokens, they fail to fully leverage this
advantage during subsequent inference. To address this limitation, we propose Vision-Guided
Attention (VGA), a training-free method that first constructs precise visual grounding by exploiting
the semantic content of visual tokens, and then uses this grounding to guide the model's focus
toward relevant visual regions. In image captioning, VGA further refines this guidance dynamically
during generation by suppressing regions that have already been described. In VGA, each token
undergoes only a single forward pass, introducing a negligible latency overhead. In addition, VGA is
fully compatible with efficient attention implementations such as FlashAttention. Extensive
experiments across diverse MLLMs and multiple hallucination benchmarks demonstrate that VGA achieves
state-of-the-art dehallucination performance. Further analysis confirms that explicit visual
guidance plays a crucial role in enhancing the visual understanding capabilities of MLLMs.

