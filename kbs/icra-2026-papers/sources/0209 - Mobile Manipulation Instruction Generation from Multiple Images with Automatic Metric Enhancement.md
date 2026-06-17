---
doc_type: source
venue: ICRA 2026
paper_index: 209
---

# 0209. Mobile Manipulation Instruction Generation from Multiple Images with Automatic Metric Enhancement

## Provenance

- arXiv: http://arxiv.org/abs/2501.17022v1
- PDF: https://arxiv.org/pdf/2501.17022v1
- Authors: Kei Katsumata, Motonari Kambara, Daichi Yashima, Ryosuke Korekata, Komei Sugiura
- Local PDF: not downloaded

## Linked summary

- [[summaries/0209 - Mobile Manipulation Instruction Generation from Multiple Images with Automatic Metric Enhancement]]

## Concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/language-instructions|Language Instructions]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/manipulation-this|Manipulation This]]

## Abstract

We consider the problem of generating free-form mobile manipulation instructions based on a target
object image and receptacle image. Conventional image captioning models are not able to generate
appropriate instructions because their architectures are typically optimized for single-image. In
this study, we propose a model that handles both the target object and receptacle to generate
free-form instruction sentences for mobile manipulation tasks. Moreover, we introduce a novel
training method that effectively incorporates the scores from both learning-based and n-gram based
automatic evaluation metrics as rewards. This method enables the model to learn the co-occurrence
relationships between words and appropriate paraphrases. Results demonstrate that our proposed
method outperforms baseline methods including representative multimodal large language models on
standard automatic evaluation metrics. Moreover, physical experiments reveal that using our method
to augment data on language instructions improves the performance of an existing multimodal language
understanding model for mobile manipulation.

