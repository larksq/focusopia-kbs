---
doc_type: short
full_text: sources/0267 - D-CLING - Prior-Preserving Depth-Conditioned Fine-Tuning for Navigation Foundation Models.md
---

# 0267. D-CLING: Prior-Preserving Depth-Conditioned Fine-Tuning for Navigation Foundation Models

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** D-CLING: Prior-Preserving Depth-Conditioned Fine-Tuning for Navigation Foundation Models
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.19690v1
- PDF: https://arxiv.org/pdf/2605.19690v1

## Abstract-backed summary

Navigation Foundation Models (NFMs) trained on large cross-embodied datasets have demonstrated
powerful generalizability in various scenarios. Adopting in-domain fine-tuning for an NFM
efficiently calibrates the visuomotor policy, promising further improvement even in a novel
scenario. However, the fine-tuned models still suffer from poor obstacle avoidance or fail to
properly reach the provided goals. Furthermore, model updates using a small subset of data typically
erode the pre-trained prior, compromising the pre-training generalization. Consequently, fine-tuning
deteriorates the capability of the model for robust and accurate navigation. In this work, we
present a novel fine-tuning method that leverages large-scale pre-training while efficiently
learning in novel setups, such as environments or camera configurations. In particular, inspired by
ControlNet, we fine-tune an NFM by attaching a trainable copy of the pre-trained backbone using
zero-initialized residual pathways, thereby learning geometric cues. This design enables the model
to efficiently acquire in-domain geometry while preserving pre-trained knowledge across various
behaviors. Despite its simplicity, our comprehensive evaluation of real-world navigation suggests
that our proposal effectively enables robust long-horizon navigation with minimal collisions and
human intervention. Additionally, our offline analysis shows that the proposed method maintains or
further improves action prediction capabilities beyond the fine-tuned dataset, providing a key
insight into continual learning for general navigation. The project page:
https://toyotafrc.github.io/DCLING-Proj/

## Key concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/have-demonstrated|Have Demonstrated]]
- [[concepts/prior-work|Prior Work]]
- [[concepts/prior-work-has|Prior Work Has]]

## Source note

- [[sources/0267 - D-CLING - Prior-Preserving Depth-Conditioned Fine-Tuning for Navigation Foundation Models]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Shintaro Nakaoka, Takayuki Kanai, Kazuhito Tanaka

