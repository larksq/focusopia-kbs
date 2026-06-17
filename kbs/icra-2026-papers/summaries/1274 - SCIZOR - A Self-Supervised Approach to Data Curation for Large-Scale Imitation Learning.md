---
doc_type: short
full_text: sources/1274 - SCIZOR - A Self-Supervised Approach to Data Curation for Large-Scale Imitation Learning.md
---

# 1274. SCIZOR: A Self-Supervised Approach to Data Curation for Large-Scale Imitation Learning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SCIZOR: A Self-Supervised Approach to Data Curation for Large-Scale Imitation Learning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.22626v2
- PDF: https://arxiv.org/pdf/2505.22626v2

## Abstract-backed summary

Imitation learning advances robot capabilities by enabling the acquisition of diverse behaviors from
human demonstrations. However, large-scale datasets used for policy training often introduce
substantial variability in quality, which can negatively impact performance. As a result,
automatically curating datasets by filtering low-quality samples to improve quality becomes
essential. Existing robotic curation approaches rely on costly manual annotations and perform
curation at a coarse granularity, such as the dataset or trajectory level, failing to account for
the quality of individual state-action pairs. To address this, we introduce SCIZOR, a
self-supervised data curation framework that filters out low-quality state-action pairs to improve
the performance of imitation learning policies. SCIZOR targets two complementary sources of
low-quality data: suboptimal data, which hinders learning with undesirable actions, and redundant
data, which dilutes training with repetitive patterns. SCIZOR leverages a self-supervised task
progress predictor for suboptimal data to remove samples lacking task progression, and a
deduplication module operating on joint state-action representation for samples with redundant
patterns. Empirically, we show that SCIZOR enables imitation learning policies to achieve higher
performance with less data, yielding an average improvement of 15.4% across multiple benchmarks.
More information is available at: https://ut-austin-rpl.github.io/SCIZOR/

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/promising-approach|Promising Approach]]

## Source note

- [[sources/1274 - SCIZOR - A Self-Supervised Approach to Data Curation for Large-Scale Imitation Learning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yu Zhang, Yuqi Xie, Huihan Liu, Rutav Shah, Michael Wan, Linxi Fan, Yuke Zhu

