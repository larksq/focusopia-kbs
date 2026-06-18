---
doc_type: short
full_text: sources/0003 - Neuron-Aware Data Selection in Instruction Tuning for Large Language Models.md
---

# Neuron-Aware Data Selection in Instruction Tuning for Large Language Models

**Source links:** [OpenReview](https://openreview.net/forum?id=uq6UWRgzMr) · [PDF](https://openreview.net/pdf/94b2fb34c4006a1b1b32b3467ba5194ed9fd9429.pdf)

## Overview
This paper proposes **NAIT** (Neuron-Aware Data Selection), an efficient framework for selecting high-quality instruction-tuning data by measuring **neuron activation pattern similarity** between candidate samples and target capability signals. The core idea is that not all instruction-tuning data is equally useful: carefully chosen subsets can improve model performance, while excessive or noisy instruction data can hurt it.

## Main contribution
NAIT ranks instruction-tuning samples by how closely their neuron activation patterns match reusable activation features extracted from in-domain datasets associated with a target capability. This makes data selection more **interpretable** and more directly tied to model behavior than methods based on external models or uncertainty scores.

## Method summary
1. **Collect activation patterns** from in-domain examples that represent a target capability.
2. **Build activation features** that capture reusable and transferable neuron-level signals.
3. **Score candidate instruction samples** by similarity to the expected activation features.
4. **Select the top subset** for instruction tuning.

This connects to [[concepts/instruction-tuning]], [[concepts/data-selection]], and [[concepts/llm-interpretability]].

## Key findings
- Training on only **10% of Alpaca-GPT4** selected by NAIT can outperform baselines that rely on external advanced models or uncertainty-based features.
- **Neuron activation features transfer across capabilities**, suggesting that some internal activation signatures are broadly useful beyond a single task.
- Data with stronger **logical reasoning** and **programmatic** characteristics appears to have especially high general transferability.
- A relatively **stable core subset** of data can consistently activate fundamental model capabilities and improve performance across diverse tasks.

## Why it matters
The paper suggests that instruction-tuning data quality can be estimated from the model’s own internal dynamics, not only from surface-level heuristics or external scoring models. This offers a promising route toward more efficient training, better generalization, and a deeper mechanistic understanding of what makes instruction data useful.

## Notes
- Venue: **ICLR 2026 Poster**
- Area: **interpretability and explainable AI**
- Authors: Xin Chen, Junchao Wu, Shu Yang, Runzhe Zhan, Zeyu Wu, Min Yang, Shujian Huang, Lidia S. Chao, Derek F. Wong

## Concept links
Potential cross-document topics include:
- [[concepts/neuron-activation-features]]
- [[concepts/mechanistic-data-selection]]
- [[concepts/instruction-data-efficiency]]
- [[concepts/transferability-in-llms]]

## One-sentence takeaway
NAIT uses neuron-level similarity to choose a small, high-value instruction-tuning subset that improves LLM performance and general capability.

## Related Concepts
- [[concepts/interpretability]]
- [[concepts/model-decomposition]]
- [[concepts/neural-symbolic-ai]]
