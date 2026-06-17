---
doc_type: short
full_text: sources/0034 - The Neural Compass - Probabilistic Relative Feature Fields for Robotic Search.md
---

# 0034. The Neural Compass: Probabilistic Relative Feature Fields for Robotic Search

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** The Neural Compass: Probabilistic Relative Feature Fields for Robotic Search
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.08544v1
- PDF: https://arxiv.org/pdf/2603.08544v1

## Abstract-backed summary

Object co-occurrences provide a key cue for finding objects successfully and efficiently in
unfamiliar environments. Typically, one looks for cups in kitchens and views fridges as evidence of
being in a kitchen. Such priors have also been exploited in artificial agents, but they are
typically learned from explicitly labeled data or queried from language models. It is still unclear
whether these relations can be learned implicitly from unlabeled observations alone. In this work,
we address this problem and propose ProReFF, a feature field model trained to predict relative
distributions of features obtained from pre-trained vision language models. In addition, we
introduce a learning-based strategy that enables training from unlabeled and potentially
contradictory data by aligning inconsistent observations into a coherent relative distribution. For
the downstream object search task, we propose an agent that leverages predicted feature
distributions as a semantic prior to guide exploration toward regions with a high likelihood of
containing the object. We present extensive evaluations demonstrating that ProReFF captures
meaningful relative feature distributions in natural scenes and provides insight into the impact of
our proposed alignment step. We further evaluate the performance of our search agent in 100
challenges in the Matterport3D simulator, comparing with feature-based baselines and human
participants. The proposed agent is 20% more efficient than the strongest baseline and achieves up
to 80% of human performance.

## Key concepts

- [[concepts/abstraction-world-enable-search|Abstraction World Enable Search]]
- [[concepts/adapting-robotic-agents|Adapting Robotic Agents]]
- [[concepts/adapting-robotic-agents-through|Adapting Robotic Agents Through]]
- [[concepts/address-this|Address This]]

## Source note

- [[sources/0034 - The Neural Compass - Probabilistic Relative Feature Fields for Robotic Search]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Gabriele Somaschini, Adrian Röfer, Abhinav Valada

