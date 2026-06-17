---
doc_type: short
full_text: sources/2955 - Beyond Multiple Choice - Verifiable OpenQA for Robust Vision-Language RFT.md
---

# 2955. Beyond Multiple Choice: Verifiable OpenQA for Robust Vision-Language RFT

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Multiple Choice: Verifiable OpenQA for Robust Vision-Language RFT
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Beyond_Multiple_Choice_Verifiable_OpenQA_for_Robust_Vision-Language_RFT_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Beyond_Multiple_Choice_Verifiable_OpenQA_for_Robust_Vision-Language_RFT_CVPR_2026_paper.pdf

## Abstract-backed summary

Multiple-choice question answering (MCQA) has been a popular format for evaluating and reinforcement
fine-tuning (RFT) of modern multimodal language models. Its constrained output format allows for
simplified, deterministic automatic verification.However, we find that the options may leak
exploitable signals, which makes the accuracy metrics unreliable for indicating real capabilities
and encourages explicit or implicit answer guessing behaviors during RFT. We propose ReVeL (Rewrite
and Verify by LLM), a framework that rewrites multiple-choice questions into open-form questions
while keeping answers verifiable whenever possible. The framework categorizes questions according to
different answer types, apply different rewriting and verification schemes, respectively. When
applied for RFT, we converted 20k MCQA examples and use GRPO to finetune Qwen2.5-VL models. Models
trained on ReVeL-OpenQA match MCQA accuracy on multiple-choice benchmarks and improve OpenQA
accuracy by about six percentage points, indicating better data efficiency and more robust reward
signals than MCQA-based training. When used for evaluation, ReVeL also reveals up to 20 percentage
points of score inflation in MCQA benchmarks (relative to OpenQA), improves judging accuracy, and
reduces both cost and latency. We will release code and data publicly.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2955 - Beyond Multiple Choice - Verifiable OpenQA for Robust Vision-Language RFT]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yesheng, Li, Hao, Xu, Haiyu, Pei, Baoqi, Wang, Jiahao, Zhao, Mingxuan, Zheng, Jing-Shu, He, Zheqi, Yao, JG, Yang, Xi, Qin, Bowen, Zhang, Jiajun

