---
doc_type: short
full_text: sources/2499 - Thinking Beyond Labels - Vocabulary-Free Fine-Grained Recognition using Reasoning-Augmented LMMs.md
---

# 2499. Thinking Beyond Labels: Vocabulary-Free Fine-Grained Recognition using Reasoning-Augmented LMMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Thinking Beyond Labels: Vocabulary-Free Fine-Grained Recognition using Reasoning-Augmented LMMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Demidov_Thinking_Beyond_Labels_Vocabulary-Free_Fine-Grained_Recognition_using_Reasoning-Augmented_LMMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Demidov_Thinking_Beyond_Labels_Vocabulary-Free_Fine-Grained_Recognition_using_Reasoning-Augmented_LMMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Vocabulary-free fine-grained image recognition aims to distinguish visually similar categories
within a meta-class without a fixed, human-defined label set. Existing solutions for this problem
remain limited by either the usage of a large and rigid list of vocabularies or by the dependency on
complex pipelines with fragile heuristics where errors propagate across stages. Meanwhile, the
ability of recent large multi-modal models (LMMs) equipped with explicit or implicit reasoning to
comprehend visual-language data, decompose problems, retrieve latent knowledge, and self-correct
suggests a more principled and effective alternative. Building on these capabilities, we propose
FiNDR (Fine-grained Name Discovery via Reasoning), the first reasoning-augmented LMM-based framework
for vocabulary-free fine-grained recognition. The system oper- ates in three automated steps: (i) a
reasoning-enabled LMM generates descriptive candidate labels for each image; (ii) a vision-language
model filters and ranks these candidates to form a coherent class set; and (iii) the verified names
instantiate a lightweight multi-modal classifier used at inference time. Extensive experiments on
popular fine-grained classification benchmarks demonstrate state-of-the-art per- formance under the
vocabulary-free setting, with a significant relative margin of up to 18.8% over previous ap-
proaches. Remarkably, the proposed method surpasses zero-shot baselines that exploit pre-defined
ground-truth names, challenging the assumption that human-curated vo- cabularies define an upper
bound. Ablations further confirm that advanced prompting techniques and built-in rea- soning
mechanisms significantly enhance naming quality. Additionally, we show that carefully engineered
prompts enable open-source LMMs to match proprietary counter- parts. These findings establish
reasoning-augmented LMMs as an effective foundation for scalable, fully automated, open-world
fine-grained visual recognition. The source code and relevant prompting guidelines will be released.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2499 - Thinking Beyond Labels - Vocabulary-Free Fine-Grained Recognition using Reasoning-Augmented LMMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Demidov, Dmitry, Zaheer, Muhammad Zaigham, Han, Zongyan, Thawakar, Omkar, Anwer, Rao

