---
doc_type: short
full_text: sources/1014 - Rainbow-DemoRL - Combining Improvements in Demonstration-Augmented Reinforcement Learning.md
---

# 1014. Rainbow-DemoRL: Combining Improvements in Demonstration-Augmented Reinforcement Learning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Rainbow-DemoRL: Combining Improvements in Demonstration-Augmented Reinforcement Learning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.27400v1
- PDF: https://arxiv.org/pdf/2603.27400v1

## Abstract-backed summary

Several approaches have been proposed to improve the sample efficiency of online reinforcement
learning (RL) by leveraging demonstrations collected offline. The offline data can be used directly
as transitions to optimize RL objectives, or offline policy and value functions can first be learned
from the data and then used for online finetuning or to provide reference actions. While each of
these strategies has shown compelling results, it is unclear which method has the most impact on
sample efficiency, whether these approaches can be combined, and if there are cumulative benefits.
We classify existing demonstration-augmented RL approaches into three categories and perform an
extensive empirical study of their strengths, weaknesses, and combinations to isolate the
contribution of each strategy and determine effective hybrid combinations for sample-efficient
online RL. Our analysis reveals that directly reusing offline data and initializing with behavior
cloning consistently outperform more complex offline RL pretraining methods for improving online
sample efficiency.

## Key concepts

- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/has-shown|Has Shown]]
- [[concepts/have-been|Have Been]]

## Source note

- [[sources/1014 - Rainbow-DemoRL - Combining Improvements in Demonstration-Augmented Reinforcement Learning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Dwait Bhatt, Shih-Chieh Chou, Nikolay Atanasov

