---
doc_type: short
full_text: sources/1492 - Monet - Reasoning in Latent Visual Space Beyond Image and Language.md
---

# 1492. Monet: Reasoning in Latent Visual Space Beyond Image and Language

**Source type:** CVPR 2026 accepted paper
**Paper title:** Monet: Reasoning in Latent Visual Space Beyond Image and Language
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Monet_Reasoning_in_Latent_Visual_Space_Beyond_Image_and_Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Monet_Reasoning_in_Latent_Visual_Space_Beyond_Image_and_Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Thinking with images has emerged as an effective paradigm for advancing visual reasoning, extending
beyond text-only chains of thought by injecting visual evidence into intermediate reasoning steps.
However, existing methods fall short of human-like abstract visual thinking, as their flexibility is
fundamentally limited by external tools. In this work, we introduce Monet, a training framework that
enables multimodal large language models (MLLMs) to reason directly within the latent visual space
by generating continuous embeddings that function as intermediate visual thoughts. We identify two
core challenges in training MLLMs for latent visual reasoning--high computational cost in
latent-vision alignment and insufficient supervision over latent embeddings, and address them with a
three-stage distillation-based supervised fine-tuning (SFT) pipeline. We further reveal a limitation
of applying GRPO to latent reasoning: it primarily enhances text-based reasoning rather than latent
reasoning. To overcome this, we propose VLPO (Visual-latent Policy Optimization), a reinforcement
learning method that explicitly incorporates latent embeddings into policy gradient updates.To
support SFT, we construct Monet-SFT-125K, a high-quality text-image interleaved CoT dataset
containing 125K real-world, chart, OCR, and geometry CoTs. Our model, Monet-7B, shows consistent
gains across real-world perception and reasoning benchmarks and exhibits strong out-of-distribution
generalization on challenging abstract visual reasoning tasks. We also empirically analyze the role
of each training component and discuss our early unsuccessful attempts, providing insights for
future developments in visual latent reasoning.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/1492 - Monet - Reasoning in Latent Visual Space Beyond Image and Language]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Qixun, Shi, Yang, Wang, Yifei, Zhang, Yuanxing, Wan, Pengfei, Gai, Kun, Ying, Xianghua, Wang, Yisen

