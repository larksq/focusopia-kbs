---
doc_type: short
full_text: sources/3527 - ROSE - Rotate Your Large Language Model to See.md
---

# 3527. ROSE: Rotate Your Large Language Model to See

**Source type:** CVPR 2026 accepted paper
**Paper title:** ROSE: Rotate Your Large Language Model to See
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yue_ROSE_Rotate_Your_Large_Language_Model_to_See_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yue_ROSE_Rotate_Your_Large_Language_Model_to_See_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in multimodal large language models (MLLMs) have shown impressive progress in
integrating visual and linguistic understanding. However, most existing MLLMs inject visual
information into the input space of large language models (LLMs), which substantially increases
context length and computational overhead, while often disrupting pretrained linguistic priors by
forcing the LLM to optimize on vision-dominant multimodal sequences. In this work, we propose a
rotation-based vision injection paradigm that aligns visual information with the parameter space of
LLMs. Visual semantics are encoded as rotation matrices and applied directly to the pretrained
parameters. This parameter-space injection eliminates the need for long input sequences, thus
avoiding the quadratic computational overhead inherent in input-space injection. Besides, it
preserves the linguistic competence of the LLM by maintaining the intrinsic geometric structure of
the pretrained parameters. Building upon this paradigm, we develop ROSE, a 7B MLLM that achieves
fine-grained vision-language alignment with remarkable computational efficiency. Extensive
experiments across 12 multimodal benchmarks show that ROSE delivers superior or competitive
performance compared with leading models.At comparable accuracy, ROSE reduces FLOPs by 80.7% and
inference latency by 56.4% relative to Qwen2.5-VL-7B, demonstrating the effectiveness and
scalability. The code and model weights will be publicly released.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3527 - ROSE - Rotate Your Large Language Model to See]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yue, Tongtian, Gao, Xuange, Guo, Longteng, Zhao, Zijia, Liu, Zikang, Jiang, Jie, Huang, Hua, Liu, Jing

