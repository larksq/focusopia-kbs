---
doc_type: short
full_text: sources/1104 - Fast ECoT - Efficient Embodied Chain-Of-Thought Via Thoughts Reuse.md
---

# 1104. Fast ECoT: Efficient Embodied Chain-Of-Thought Via Thoughts Reuse

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Fast ECoT: Efficient Embodied Chain-Of-Thought Via Thoughts Reuse
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.07639v2
- PDF: https://arxiv.org/pdf/2506.07639v2

## Abstract-backed summary

Embodied Chain-of-Thought (ECoT) reasoning enhances vision-language-action (VLA) models by improving
performance and interpretability through intermediate reasoning steps. However, its sequential
autoregressive token generation introduces significant inference latency, limiting real-time
deployment. We propose Fast ECoT, an inference-time acceleration method that exploits the structured
and repetitive nature of ECoT to (1) cache and reuse high-level reasoning across timesteps and (2)
parallelise the generation of modular reasoning steps. Additionally, we introduce an asynchronous
scheduler that decouples reasoning from action decoding, further boosting responsiveness. Fast ECoT
requires no model changes or additional training and integrates easily into existing VLA pipelines.
Experiments in both simulation (LIBERO) and real-world robot tasks show up to a 7.5% reduction in
latency with comparable or improved task success rate and reasoning faithfulness, bringing ECoT
policies closer to practical real-time deployment.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/high-level|High Level]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]

## Source note

- [[sources/1104 - Fast ECoT - Efficient Embodied Chain-Of-Thought Via Thoughts Reuse]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhekai Duan, Yuan Zhang, Shikai Geng, Gaowen Liu, Joschka Boedecker, Chris Xiaoxuan Lu

