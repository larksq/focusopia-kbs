---
doc_type: short
full_text: sources/1498 - When to Think and When to Look - Uncertainty-Guided Lookback.md
---

# 1498. When to Think and When to Look: Uncertainty-Guided Lookback

**Source type:** CVPR 2026 accepted paper
**Paper title:** When to Think and When to Look: Uncertainty-Guided Lookback
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bi_When_to_Think_and_When_to_Look_Uncertainty-Guided_Lookback_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bi_When_to_Think_and_When_to_Look_Uncertainty-Guided_Lookback_CVPR_2026_paper.pdf

## Abstract-backed summary

Test-time "thinking" (i.e., generating explicit intermediate reasoning chains) is known to boost
performance in large language models and has recently shown strong gains for large vision-language
models (LVLMs). However, despite these promising results, there is still no systematic analysis of
how thinking actually affects visual reasoning. We provide the first such analysis with a
large-scale, controlled comparison of thinking for LVLMs, evaluating 10 variants from the
InternVL3.5 and Qwen3-VL families on MMMUval under generous token budgets and multi-pass decoding.
We show that more thinking is not always better: long chains often yield long-wrong trajectories
that ignore the image and underperform the same models run in standard instruct mode. A deeper
analysis reveals that certain short "lookback" phrases, which explicitly refer back to the image,
are strongly enriched in successful trajectories and correlate with better visual grounding.
Building on this insight, we propose uncertainty-guided lookback, a training-free decoding strategy
that combines an uncertainty signal with adaptive lookback prompts and breadth search. Our method
improves overall MMMU performance, delivers the largest gains in categories where standard thinking
is weak, and outperforms several strong decoding baselines, setting a new state of the art under
fixed model families and token budgets. We further show that this decoding strategy generalizes,
yielding consistent improvements on five additional benchmarks, including two broad multimodal
suites and math-focused visual reasoning datasets.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/1498 - When to Think and When to Look - Uncertainty-Guided Lookback]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bi, Jing, Bellos, Filippos, Guo, Junjia, Li, Yayuan, Huang, Chao, Tang, Yunlong, Song, Luchuan, Liang, Susan, Zhang, Zhongfei, Corso, Jason J., Xu, Chenliang

