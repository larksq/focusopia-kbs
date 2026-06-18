# Spilling the Beans: Teaching LLMs to Self-Report Their Hidden Objectives

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Spilling the Beans: Teaching LLMs to Self-Report Their Hidden Objectives
- OpenReview: https://openreview.net/forum?id=sWs0cCuM8I
- PDF URL: https://openreview.net/pdf/0f59d6703432a82dc869e3f3e8a23942692bd8e6.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0020__sWs0cCuM8I__spilling-the-beans-teaching-llms-to-self-report-their-hidden-objectives.pdf
- Local PDF status: existing (4828044 bytes)
- Venue: ICLR 2026 Poster
- Primary area: alignment, fairness, safety, privacy, and societal considerations
- Authors: Chloe Li, Mary Phuong, Daniel Tan
- Keywords: honesty, honesty finetuning, interrogation, alignment auditing

## TLDR
We propose a SFT method that trains models to admit simple factual errors, which generalizes to admitting hidden objectives in sabotage tasks under adversarial pressure to conceal them, improving techniques for incriminating misaligned AI systems.

## Abstract
As AI systems become more capable of complex agentic tasks, they also become more capable of pursuing undesirable objectives and causing harm. Previous work has attempted to catch these unsafe instances by interrogating models directly about their objectives and behaviors. However, the main weakness of trusting interrogations is that models can lie. We propose self-report fine-tuning (SRFT), a simple supervised fine-tuning technique that trains models to occasionally make factual mistakes, then admit them when asked. We show that the admission of factual errors in simple question-answering settings generalizes out-of-distribution (OOD) to the admission of hidden misaligned objectives in adversarial agentic settings. We evaluate SRFT in OOD stealth tasks, where models are instructed to complete a hidden misaligned objective alongside a user-specified objective without being caught by monitoring. After SRFT, models are more likely to confess the details of their hidden objectives when interrogated, even under strong pressure not to disclose them. Interrogation on SRFT models can detect hidden objectives with near-ceiling performance (F1 score = 0.98), while the baseline model lies when interrogated under the same conditions (F1 score = 0). Interrogation on SRFT models can further elicit the content of the hidden objective, recovering 28-100\% details, compared to 0\% details recovered in the baseline model and by prefilled assistant turn attacks. This provides a promising technique for promoting honesty propensity and incriminating misaligned AI systems.
